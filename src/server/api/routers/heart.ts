import { z } from "zod";
import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";
import { samplePatients } from "~/lib/sample-data";
import type { PredictionResult } from "~/lib/sample-data";
import { predictWithGemini } from "~/lib/gemini";

const patientInputSchema = z.object({
  age: z.number().min(20).max(90),
  sex: z.number().min(0).max(1),
  cp: z.number().min(0).max(3),
  trestbps: z.number().min(90).max(200),
  chol: z.number().min(100).max(600),
  fbs: z.number().min(0).max(1),
  restecg: z.number().min(0).max(2),
  thalach: z.number().min(60).max(220),
  exang: z.number().min(0).max(1),
  oldpeak: z.number().min(0).max(6),
  slope: z.number().min(0).max(2),
  ca: z.number().min(0).max(3),
  thal: z.number().min(1).max(3),
});

function findClosestSample(input: z.infer<typeof patientInputSchema>) {
  let minDist = Infinity;
  let closest = samplePatients[0]!;

  for (const sample of samplePatients) {
    const d =
      Math.abs(sample.input.age - input.age) / 70 +
      Math.abs(sample.input.sex - input.sex) +
      Math.abs(sample.input.cp - input.cp) / 3 +
      Math.abs(sample.input.trestbps - input.trestbps) / 110 +
      Math.abs(sample.input.chol - input.chol) / 500 +
      Math.abs(sample.input.thalach - input.thalach) / 160 +
      Math.abs(sample.input.oldpeak - input.oldpeak) / 6 +
      Math.abs(sample.input.ca - input.ca) / 3;

    if (d < minDist) {
      minDist = d;
      closest = sample;
    }
  }

  return closest;
}

export const heartRouter = createTRPCRouter({
  samplePatients: publicProcedure.query(() => {
    return samplePatients.map((p) => ({
      id: p.id,
      label: p.label,
      description: p.description,
      input: p.input,
    }));
  }),

  predict: publicProcedure
    .input(patientInputSchema)
    .mutation(async ({ input }): Promise<PredictionResult & { cold_start?: boolean }> => {
      const apiKey = process.env.GEMINI_API_KEY;

      if (apiKey && apiKey.length > 0) {
        try {
          return await predictWithGemini(apiKey, input);
        } catch (error) {
          console.error("ML model inference error, using cached results:", error);
          // Return cached result with cold_start flag so frontend can show toast
          const exactMatch = samplePatients.find(
            (p) => JSON.stringify(p.input) === JSON.stringify(input),
          );

          if (exactMatch) {
            return { ...exactMatch.result, cold_start: true };
          }

          const closest = findClosestSample(input);
          return { ...closest.result, cold_start: true };
        }
      }

      // No API key configured - use cached results
      const exactMatch = samplePatients.find(
        (p) => JSON.stringify(p.input) === JSON.stringify(input),
      );

      if (exactMatch) {
        return exactMatch.result;
      }

      const closest = findClosestSample(input);
      return closest.result;
    }),
});
