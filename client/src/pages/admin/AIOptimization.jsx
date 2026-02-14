import React, { useState } from "react";
import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import Loader from "../../components/ui/Loader";
import useAuth from "../../hooks/useAuth";

function AIOptimization() {
  const { session } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  const runAIOptimization = async () => {
    try {
      setLoading(true);
      setError("");
      setResult(null);

      const response = await fetch(`${import.meta.env.VITE_API_URL}/ai/predict-demand`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${session?.access_token}`
        },
        body: JSON.stringify({ days: 30 })
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.statusText}`);
      }

      const data = await response.json();

      if (!data.success) {
        throw new Error(data.message || "Failed to get AI predictions");
      }

      setResult(data.data);
    } catch (err) {
      setError(err.message || "AI optimization failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-50 to-indigo-100 p-12 shadow-lg animate-pulse-glow">
        <div className="text-center">
          <Loader label="Running AI Optimization..." size="lg" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 bg-gray-50">
      {error && (
        <div className="rounded-2xl bg-red-50 p-4 text-sm text-red-700 shadow-md">
          <p className="font-medium">Error: {error}</p>
        </div>
      )}

      {!result && (
        <div className="rounded-2xl bg-gradient-to-br from-indigo-50 to-white p-8 shadow-lg border border-indigo-100 hover:shadow-xl transition-all duration-300 animate-slide-in-up">
          <div className="flex items-start gap-4">
            <div className="text-4xl">🤖</div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-gray-900">AI Optimization Engine</h2>
              <p className="mt-2 text-gray-700 leading-relaxed">
                Run AI predictions to optimize demand forecasting and reduce food waste. Our Gemini-powered algorithm analyzes historical data and patterns to provide actionable insights for the next 30 days.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-indigo-100 text-indigo-700">📊 Demand Forecasting</span>
                <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-700">♻️ Waste Reduction</span>
                <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-700">💡 Smart Suggestions</span>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <Button onClick={runAIOptimization} disabled={loading || !session} className="py-3 text-base font-semibold">
              {loading ? "⏳ Running..." : !session ? "⏳ Session Loading..." : "🚀 Run AI Optimization"}
            </Button>
          </div>
        </div>
      )}

      {result && (
        <div className="space-y-6">
          {/* Demand Forecast Card */}
          <Card
            title="📊 Demand Forecast"
            description="Predicted meal and item demand for the next 30 days"
            className="border-l-4 border-indigo-500"
          >
            <div className="grid grid-cols-2 gap-6">
              <div className="rounded-xl bg-gradient-to-br from-indigo-50 to-indigo-100 p-4">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">🍲</span>
                  <p className="text-sm font-medium text-indigo-700">Lunch</p>
                </div>
                <p className="mt-2 text-3xl font-bold text-indigo-600">{result.demandForecast?.lunch || 0}</p>
                <p className="text-xs text-indigo-600 opacity-75">meals predicted</p>
              </div>
              <div className="rounded-xl bg-gradient-to-br from-amber-50 to-amber-100 p-4">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">🍿</span>
                  <p className="text-sm font-medium text-amber-700">Snacks</p>
                </div>
                <p className="mt-2 text-3xl font-bold text-amber-600">{result.demandForecast?.snacks || 0}</p>
                <p className="text-xs text-amber-600 opacity-75">items predicted</p>
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <Button onClick={runAIOptimization} disabled={loading} className="font-semibold">
                {loading ? "⏳ Running..." : "🔄 Refresh Predictions"}
              </Button>
            </div>
          </Card>

          {/* Waste Reduction Suggestions Card */}
          {result.wasteSuggestions && result.wasteSuggestions.length > 0 && (
            <Card
              title="♻️ Waste Reduction Suggestions"
              description="Actionable recommendations to minimize food waste"
              className="border-l-4 border-emerald-500"
            >
              <ul className="space-y-3">
                {result.wasteSuggestions.map((suggestion, index) => (
                  <li key={index} className="flex items-start gap-3 p-3 rounded-xl hover:bg-emerald-50 transition-colors duration-200">
                    <span className="mt-0.5 inline-flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-emerald-100 text-sm font-bold text-emerald-600">
                      ✓
                    </span>
                    <span className="text-sm text-gray-700 font-medium">{suggestion}</span>
                  </li>
                ))}
              </ul>
            </Card>
          )}

          {/* Expected Waste Reduction Card */}
          {result.expectedWasteReduction && (
            <Card
              title="🎯 Expected Waste Reduction"
              description="Potential improvement with these suggestions"
              className="border-l-4 border-amber-500"
            >
              <div className="text-center py-6">
                <div className="inline-flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-amber-100 to-amber-50 border-4 border-amber-200">
                  <p className="text-4xl font-bold text-amber-600">{result.expectedWasteReduction}</p>
                </div>
                <p className="mt-4 text-lg text-gray-700 font-semibold">waste reduction potential</p>
                <p className="mt-1 text-sm text-gray-500">Based on AI analysis of current operations</p>
              </div>
            </Card>
          )}
        </div>
      )}
    </div>
  );
}

export default AIOptimization;
