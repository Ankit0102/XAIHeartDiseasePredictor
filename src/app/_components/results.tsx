"use client";

import type { PredictionResult } from "~/lib/sample-data";

interface ResultsProps {
  result: PredictionResult;
}

const riskConfig = {
  high_risk: {
    label: "High Risk",
    color: "bg-red-500",
    textColor: "text-red-400",
    borderColor: "border-red-500/30",
    bgColor: "bg-red-500/10",
    ringColor: "ring-red-500",
  },
  moderate_risk: {
    label: "Moderate Risk",
    color: "bg-yellow-500",
    textColor: "text-yellow-400",
    borderColor: "border-yellow-500/30",
    bgColor: "bg-yellow-500/10",
    ringColor: "ring-yellow-500",
  },
  low_risk: {
    label: "Low Risk",
    color: "bg-green-500",
    textColor: "text-green-400",
    borderColor: "border-green-500/30",
    bgColor: "bg-green-500/10",
    ringColor: "ring-green-500",
  },
};

function RiskGauge({ score, prediction }: { score: number; prediction: string }) {
  const config = riskConfig[prediction as keyof typeof riskConfig] ?? riskConfig.moderate_risk;
  const rotation = (score / 100) * 180 - 90; // -90 to 90 degrees

  return (
    <div className="flex flex-col items-center">
      {/* Semicircle gauge */}
      <div className="relative h-20 w-40 overflow-hidden">
        <div className="absolute inset-0 rounded-t-full border-8 border-slate-700" />
        <div
          className="absolute bottom-0 left-1/2 h-16 w-1 origin-bottom rounded-full bg-white"
          style={{ transform: `translateX(-50%) rotate(${rotation}deg)` }}
        />
        {/* Color segments */}
        <div className="absolute inset-1 rounded-t-full bg-gradient-to-r from-green-500 via-yellow-500 to-red-500 opacity-20" />
      </div>
      <div className="mt-1 text-center">
        <span className={`text-3xl font-bold ${config.textColor}`}>
          {score}
        </span>
        <span className="text-sm text-slate-400">/100</span>
      </div>
    </div>
  );
}

function FeatureBar({
  name,
  value,
  impact,
  magnitude,
  explanation,
}: {
  name: string;
  value: number | string;
  impact: "positive" | "negative";
  magnitude: number;
  explanation: string;
}) {
  const isRisk = impact === "positive";
  const barColor = isRisk ? "bg-red-500" : "bg-green-500";
  const textColor = isRisk ? "text-red-400" : "text-green-400";
  const width = Math.max(magnitude * 100, 8);

  return (
    <div className="group relative">
      <div className="mb-1 flex items-center justify-between text-xs">
        <span className="font-medium text-slate-300">{name}</span>
        <span className={`font-mono ${textColor}`}>
          {isRisk ? "+" : "-"}{(magnitude * 100).toFixed(0)}%
        </span>
      </div>
      <div className="flex items-center gap-2">
        <div className="h-3 flex-1 overflow-hidden rounded-full bg-slate-700">
          <div
            className={`h-full rounded-full ${barColor} transition-all duration-700 ease-out`}
            style={{ width: `${width}%` }}
          />
        </div>
        <span className="w-16 text-right text-xs text-slate-500">
          {String(value)}
        </span>
      </div>
      {/* Tooltip */}
      <div className="pointer-events-none absolute -top-12 left-0 z-10 w-64 rounded-lg bg-slate-900 p-2 text-xs text-slate-300 opacity-0 shadow-xl transition-opacity group-hover:opacity-100">
        {explanation}
      </div>
    </div>
  );
}

export function Results({ result }: ResultsProps) {
  const config = riskConfig[result.prediction] ?? riskConfig.moderate_risk;

  const riskFactors = result.features.filter((f) => f.impact === "positive");
  const protectiveFactors = result.features.filter((f) => f.impact === "negative");

  return (
    <div className="space-y-5">
      {/* Risk Badge + Gauge */}
      <div className={`rounded-xl border ${config.borderColor} ${config.bgColor} p-5`}>
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span
                className={`inline-flex rounded-full ${config.color} px-3 py-1 text-sm font-bold text-white`}
              >
                {config.label}
              </span>
              <span className="text-sm text-slate-400">
                {(result.confidence * 100).toFixed(0)}% confidence
              </span>
            </div>
            <div className="mt-2 flex items-center gap-2">
              <span className="text-xs text-slate-500">Powered by:</span>
              <span
                className={`rounded-md px-2 py-0.5 text-xs font-medium ${
                  result.source === "gemini"
                    ? "bg-blue-500/20 text-blue-400"
                    : "bg-slate-600 text-slate-300"
                }`}
              >
                {result.source === "gemini" ? "Gemini AI" : "Sample Data"}
              </span>
            </div>
          </div>
          <RiskGauge score={result.risk_score} prediction={result.prediction} />
        </div>
      </div>

      {/* SHAP-style Feature Contributions */}
      <div className="rounded-xl border border-slate-700 bg-slate-800/50 p-5">
        <h3 className="mb-1 text-sm font-semibold text-white">
          Feature Contributions (XAI Analysis)
        </h3>
        <p className="mb-4 text-xs text-slate-500">
          How each feature impacts the prediction — hover for details
        </p>

        {riskFactors.length > 0 && (
          <div className="mb-4">
            <div className="mb-2 flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-red-500" />
              <span className="text-xs font-medium text-red-400">
                Risk Factors (increases risk)
              </span>
            </div>
            <div className="space-y-3">
              {riskFactors.map((f) => (
                <FeatureBar key={f.name} {...f} />
              ))}
            </div>
          </div>
        )}

        {protectiveFactors.length > 0 && (
          <div>
            <div className="mb-2 flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-green-500" />
              <span className="text-xs font-medium text-green-400">
                Protective Factors (decreases risk)
              </span>
            </div>
            <div className="space-y-3">
              {protectiveFactors.map((f) => (
                <FeatureBar key={f.name} {...f} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Summary */}
      <div className="rounded-xl border border-slate-700 bg-slate-800/50 p-5">
        <h3 className="mb-2 text-sm font-semibold text-white">
          Clinical Summary
        </h3>
        <p className="whitespace-pre-line text-sm leading-relaxed text-slate-300">
          {result.summary}
        </p>
      </div>

      {/* Recommendations */}
      <div className="rounded-xl border border-slate-700 bg-slate-800/50 p-5">
        <h3 className="mb-3 text-sm font-semibold text-white">
          Recommendations
        </h3>
        <ul className="space-y-2">
          {result.recommendations.map((rec, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-500/20 text-xs text-blue-400">
                {i + 1}
              </span>
              {rec}
            </li>
          ))}
        </ul>
      </div>

      {/* Disclaimer */}
      <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 p-3">
        <p className="text-xs text-amber-400/80">
          This is an educational demo for XAI in heart disease prediction (Master
          Thesis by Ankit Kumar Singh, VIT Bhopal). Not a substitute for
          professional medical advice, diagnosis, or treatment.
        </p>
      </div>
    </div>
  );
}
