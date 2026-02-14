import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function StatCounter({ target, suffix = "", label }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 40));
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      setValue(current);
    }, 30);

    return () => clearInterval(timer);
  }, [target]);

  return (
    <div className="rounded-2xl bg-white p-6 shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:bg-gradient-to-br hover:from-indigo-50 to-indigo-100 animate-slide-in-up">
      <p className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-indigo-500 bg-clip-text text-transparent">
        {value}{suffix}
      </p>
      <p className="mt-1 text-sm text-gray-600 font-medium">{label}</p>
    </div>
  );
}

function Landing() {
  return (
    <div className="bg-gray-50 text-gray-900 scroll-smooth">
      <nav className="sticky top-0 z-40 border-b border-gray-200 bg-white/95 backdrop-blur-md animate-slide-in-down shadow-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 lg:px-6">
          <a href="#hero" className="text-lg font-bold bg-gradient-to-r from-indigo-600 to-indigo-500 bg-clip-text text-transparent hover:opacity-80 transition-opacity duration-300">
            🍱 Smart Canteen AI
          </a>
          <div className="hidden items-center gap-6 text-sm text-gray-700 md:flex">
            <a href="#features" className="transition-all duration-300 hover:text-indigo-600 hover:translate-y-1">Features</a>
            <a href="#how-it-works" className="transition-all duration-300 hover:text-indigo-600 hover:translate-y-1">How It Works</a>
            <a href="#ai-optimization" className="transition-all duration-300 hover:text-indigo-600 hover:translate-y-1">AI Optimization</a>
            <a href="#pricing" className="transition-all duration-300 hover:text-indigo-600 hover:translate-y-1">Pricing</a>
            <a href="#contact" className="transition-all duration-300 hover:text-indigo-600 hover:translate-y-1">Contact</a>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/login" className="rounded-xl border-2 border-indigo-600 px-4 py-2.5 text-sm font-semibold text-indigo-600 transition-all duration-200 hover:bg-indigo-50 active:scale-95 hover:shadow-lg">
              📝 Login
            </Link>
            <Link to="/register" className="rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 px-4 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:shadow-xl hover:shadow-indigo-500/40 active:scale-95">
              🚀 Get Started
            </Link>
          </div>
        </div>
      </nav>

      <section id="hero" className="min-h-screen bg-gradient-to-br from-indigo-100 via-white to-purple-100 flex items-center justify-center">
        <div className="mx-auto grid min-h-screen max-w-7xl items-center gap-8 px-4 py-16 lg:grid-cols-2 lg:px-6">
          <div>
            <h1 className="text-4xl font-semibold leading-tight text-gray-900 lg:text-5xl">
              AI-Powered Smart Canteen Management System
            </h1>
            <p className="mt-4 text-lg text-gray-600">
              Reduce food waste. Optimize demand. Increase efficiency.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/register" className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-medium text-white shadow-md">Get Started</Link>
              <Link to="/login" className="rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-medium text-gray-700 shadow-md">Login</Link>
            </div>
          </div>
          <div className="rounded-2xl border border-dashed border-indigo-300 bg-white/70 p-8 text-center shadow-md">
            <div className="flex h-80 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-50 to-purple-50 text-sm text-gray-500">
              Illustration Placeholder
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-7xl px-4 py-20 lg:px-6">
        <h2 className="text-3xl font-semibold text-gray-900">Features</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {[
            "Real-time Order Tracking",
            "AI Demand Prediction",
            "Inventory Optimization",
            "Waste Reduction Insights",
            "Analytics Dashboard",
            "Role-Based Access"
          ].map((feature) => (
            <div key={feature} className="rounded-2xl bg-white p-6 shadow-md">
              <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700">*</div>
              <h3 className="text-base font-semibold text-gray-900">{feature}</h3>
              <p className="mt-1 text-sm text-gray-500">Built for modern campus canteen operations.</p>
            </div>
          ))}
        </div>
      </section>

      <section id="how-it-works" className="mx-auto max-w-7xl px-4 py-20 lg:px-6">
        <h2 className="text-3xl font-semibold text-gray-900">How It Works</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-4">
          {["Students Order", "Kitchen Prepares", "AI Analyzes Data", "Admin Optimizes Inventory"].map((step, index) => (
            <div key={step} className="rounded-2xl bg-white p-6 shadow-md">
              <p className="text-xs font-semibold uppercase tracking-wide text-indigo-600">Step {index + 1}</p>
              <p className="mt-2 text-sm font-medium text-gray-800">{step}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="ai-optimization" className="mx-auto max-w-7xl px-4 py-20 lg:px-6">
        <div className="rounded-2xl bg-white p-6 shadow-md">
          <h2 className="text-3xl font-semibold text-gray-900">Gemini AI Optimization</h2>
          <p className="mt-2 text-sm text-gray-500">Demand forecasting and waste analysis powered by Gemini.</p>
          <p className="mt-4 text-sm text-gray-600">
            Our AI-powered system analyzes historical data to predict demand, reduce waste, and optimize inventory for your canteen operations.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/login" className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-medium text-white">Login to Access AI</Link>
            <Link to="/register" className="rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700">Get Started</Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 lg:px-6">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCounter target={30} suffix="%" label="Waste Reduction" />
          <StatCounter target={20} suffix="%" label="Revenue Increase" />
          <StatCounter target={1000} suffix="+" label="Orders Processed" />
          <StatCounter target={99} suffix="%" label="Order Accuracy" />
        </div>
      </section>

      <section id="pricing" className="mx-auto max-w-7xl px-4 py-20 lg:px-6">
        <div className="rounded-2xl bg-indigo-600 p-8 text-center text-white shadow-md">
          <h2 className="text-3xl font-semibold">Transform Your Canteen with AI</h2>
          <p className="mt-2 text-indigo-100">Deploy in minutes and optimize operations daily.</p>
          <Link to="/register" className="mt-5 inline-block rounded-xl bg-white px-5 py-3 text-sm font-medium text-indigo-700">Start Free</Link>
        </div>
      </section>

      <footer id="contact" className="border-t border-gray-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-10 text-sm text-gray-600 md:grid-cols-3 lg:px-6">
          <div>
            <p className="font-semibold text-gray-900">Smart Canteen AI</p>
            <p className="mt-2">AI-powered canteen and inventory optimization.</p>
          </div>
          <div>
            <p className="font-semibold text-gray-900">Links</p>
            <p className="mt-2">Features</p>
            <p>Pricing</p>
            <p>Contact</p>
          </div>
          <div>
            <p className="font-semibold text-gray-900">Contact</p>
            <p className="mt-2">support@smartcanteen.ai</p>
            <p className="mt-2">Social: LinkedIn | X | GitHub</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Landing;
