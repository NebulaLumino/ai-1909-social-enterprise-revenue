"use client";
import { useState } from "react";

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const [form, setForm] = useState({ enterpriseType: "", missionAlignment: "", marketSize: "", costStructure: "", revenueStreams: "", scaleGoal: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (!form.enterpriseType || !form.missionAlignment) { setError("Please fill in required fields."); return; }
    setError(""); setLoading(true); setResult("");
    try {
      const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ type: "social-enterprise-revenue", ...form }) });
      const data = await res.json();
      setResult(data.result || "No response generated.");
    } catch { setError("Failed to generate. Please try again."); }
    finally { setLoading(false); }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-black text-white p-6 flex flex-col items-center justify-center">
      <div className="w-full max-w-2xl space-y-6">
        <div style={{ borderLeft: "4px solid hsl(240deg, 70%, 60%)" }} className="pl-4">
          <h1 className="text-3xl font-bold">AI Social Enterprise Revenue Model Generator</h1>
          <p className="text-gray-400 mt-1">Build sustainable revenue models for social enterprises</p>
        </div>
        <div className="bg-gray-900/80 border border-gray-800 rounded-xl p-6 space-y-4">
          <div>
            <label className="text-sm text-gray-400 mb-1 block">Enterprise Type *</label>
            <select name="enterpriseType" value={form.enterpriseType} onChange={handleChange} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-violet-500 transition">
              <option value="">Select type...</option>
              <option>Benefit Corporation (B-Corp)</option>
              <option>Social Purpose Business</option>
              <option>Cooperatives / Worker-Owned</option>
              <option>Nonprofit with Earned Revenue</option>
              <option>Impact-First Business</option>
              <option>Hybrid Organization</option>
            </select>
          </div>
          <div>
            <label className="text-sm text-gray-400 mb-1 block">Mission Alignment *</label>
            <textarea name="missionAlignment" value={form.missionAlignment} onChange={handleChange} rows={2} placeholder="Describe your social/environmental mission and how revenue supports it..." className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-violet-500 transition resize-none" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-400 mb-1 block">Market Size</label>
              <input name="marketSize" value={form.marketSize} onChange={handleChange} placeholder="e.g. $2B TAM, local/regional" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-violet-500 transition" />
            </div>
            <div>
              <label className="text-sm text-gray-400 mb-1 block">Scale Goal</label>
              <select name="scaleGoal" value={form.scaleGoal} onChange={handleChange} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-violet-500 transition">
                <option value="">Select goal...</option>
                <option>Local / Community</option>
                <option>Regional</option>
                <option>National</option>
                <option>International</option>
              </select>
            </div>
          </div>
          <div>
            <label className="text-sm text-gray-400 mb-1 block">Cost Structure</label>
            <textarea name="costStructure" value={form.costStructure} onChange={handleChange} rows={2} placeholder="Major cost categories: staffing, production, operations, marketing..." className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-violet-500 transition resize-none" />
          </div>
          <div>
            <label className="text-sm text-gray-400 mb-1 block">Revenue Streams</label>
            <textarea name="revenueStreams" value={form.revenueStreams} onChange={handleChange} rows={2} placeholder="e.g. Product sales, service fees, licensing, grants, donations..." className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-violet-500 transition resize-none" />
          </div>
          {error && <p className="text-red-400 text-sm">{error}</p>}
          <button onClick={handleSubmit} disabled={loading} style={{ background: "hsl(240deg, 70%, 60%)" }} className="w-full py-3 rounded-lg font-semibold text-white hover:opacity-90 transition disabled:opacity-50">
            {loading ? "Generating Revenue Model..." : "Generate Revenue Model"}
          </button>
        </div>
        {result && (
          <div className="bg-gray-900/80 border border-gray-800 rounded-xl p-6">
            <h2 className="text-lg font-semibold mb-3" style={{ color: "hsl(240deg, 70%, 60%)" }}>Revenue Model</h2>
            <div className="text-gray-300 whitespace-pre-wrap text-sm leading-relaxed">{result}</div>
          </div>
        )}
      </div>
    </main>
  );
}
