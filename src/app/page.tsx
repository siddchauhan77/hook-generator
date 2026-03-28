"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  generateHooks,
  TRIGGER_META,
  AWARENESS_STAGES,
  PRESETS,
  type GeneratedHook,
  type Trigger,
  type AwarenessStage,
} from "@/lib/hook-engine";

// ── Trigger color map for Tailwind classes ──
const TRIGGER_COLORS: Record<Trigger, { bg: string; border: string; text: string; glow: string }> = {
  "Pattern Interrupt":  { bg: "bg-purple-500/10", border: "border-purple-500/30", text: "text-purple-400", glow: "shadow-purple-500/20" },
  "Identity Call-Out":  { bg: "bg-blue-500/10",   border: "border-blue-500/30",   text: "text-blue-400",   glow: "shadow-blue-500/20" },
  "Pain Agitation":     { bg: "bg-red-500/10",    border: "border-red-500/30",    text: "text-red-400",    glow: "shadow-red-500/20" },
  "Curiosity Gap":      { bg: "bg-cyan-500/10",   border: "border-cyan-500/30",   text: "text-cyan-400",   glow: "shadow-cyan-500/20" },
  "Social Proof":       { bg: "bg-green-500/10",  border: "border-green-500/30",  text: "text-green-400",  glow: "shadow-green-500/20" },
  "Contrarian":         { bg: "bg-orange-500/10", border: "border-orange-500/30", text: "text-orange-400", glow: "shadow-orange-500/20" },
  "Aspiration":         { bg: "bg-pink-500/10",   border: "border-pink-500/30",   text: "text-pink-400",   glow: "shadow-pink-500/20" },
  "Urgency":            { bg: "bg-yellow-500/10", border: "border-yellow-500/30", text: "text-yellow-400", glow: "shadow-yellow-500/20" },
};

const STAGE_COLORS: Record<AwarenessStage, string> = {
  "Unaware": "bg-zinc-700 text-zinc-300",
  "Problem-Aware": "bg-red-900/50 text-red-300",
  "Solution-Aware": "bg-blue-900/50 text-blue-300",
  "Product-Aware": "bg-purple-900/50 text-purple-300",
  "Most-Aware": "bg-green-900/50 text-green-300",
};

export default function Home() {
  const [product, setProduct] = useState("");
  const [persona, setPersona] = useState("");
  const [pain, setPain] = useState("");
  const [stage, setStage] = useState<AwarenessStage>("Problem-Aware");
  const [hooks, setHooks] = useState<GeneratedHook[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeFilter, setActiveFilter] = useState<Trigger | "all">("all");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleGenerate = useCallback(() => {
    if (!product.trim() || !persona.trim() || !pain.trim()) return;
    setIsGenerating(true);
    setHooks([]);
    setActiveFilter("all");

    // Simulate staggered generation
    setTimeout(() => {
      const generated = generateHooks({ product, persona, pain, awarenessStage: stage, count: 16 });
      setHooks(generated);
      setIsGenerating(false);
    }, 800);
  }, [product, persona, pain, stage]);

  const handlePreset = useCallback((idx: number) => {
    const p = PRESETS[idx];
    setProduct(p.product);
    setPersona(p.persona);
    setPain(p.pain);
  }, []);

  const handleCopy = useCallback((hook: GeneratedHook) => {
    navigator.clipboard.writeText(hook.text);
    setCopiedId(hook.id);
    setTimeout(() => setCopiedId(null), 1500);
  }, []);

  const filteredHooks = activeFilter === "all" ? hooks : hooks.filter(h => h.trigger === activeFilter);

  // Count hooks per trigger
  const triggerCounts = hooks.reduce<Partial<Record<Trigger, number>>>((acc, h) => {
    acc[h.trigger] = (acc[h.trigger] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-[#09090b] text-white">
      {/* Header */}
      <header className="border-b border-zinc-800 px-6 py-4">
        <div className="mx-auto max-w-7xl flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-sm font-bold">
              H
            </div>
            <div>
              <h1 className="text-lg font-semibold tracking-tight font-[family-name:var(--font-geist-sans)]">Hook Generator</h1>
              <p className="text-xs text-zinc-500">8 Triggers &middot; 35 Tactics &middot; 5 Awareness Stages</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs text-zinc-500 font-[family-name:var(--font-geist-mono)]">
            <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
            Engine Ready
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-8">

          {/* ── Left Panel: Input Form ── */}
          <div className="space-y-6">
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 space-y-5">
              <h2 className="text-sm font-medium text-zinc-400 uppercase tracking-wider">Configure</h2>

              {/* Product */}
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-zinc-500">Product</label>
                <input
                  type="text"
                  value={product}
                  onChange={(e) => setProduct(e.target.value)}
                  placeholder="e.g. skincare serum"
                  className="w-full rounded-lg border border-zinc-700 bg-zinc-800/50 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-purple-500/50 focus:outline-none focus:ring-1 focus:ring-purple-500/20 transition-colors"
                />
              </div>

              {/* Persona */}
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-zinc-500">Persona</label>
                <input
                  type="text"
                  value={persona}
                  onChange={(e) => setPersona(e.target.value)}
                  placeholder="e.g. woman in her 30s"
                  className="w-full rounded-lg border border-zinc-700 bg-zinc-800/50 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-purple-500/50 focus:outline-none focus:ring-1 focus:ring-purple-500/20 transition-colors"
                />
              </div>

              {/* Pain Point */}
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-zinc-500">Pain Point</label>
                <input
                  type="text"
                  value={pain}
                  onChange={(e) => setPain(e.target.value)}
                  placeholder="e.g. adult acne"
                  className="w-full rounded-lg border border-zinc-700 bg-zinc-800/50 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-purple-500/50 focus:outline-none focus:ring-1 focus:ring-purple-500/20 transition-colors"
                />
              </div>

              {/* Awareness Stage */}
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-zinc-500">Awareness Stage</label>
                <div className="flex flex-wrap gap-1.5">
                  {AWARENESS_STAGES.map((s) => (
                    <button
                      key={s}
                      onClick={() => setStage(s)}
                      className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-all ${
                        stage === s
                          ? STAGE_COLORS[s] + " ring-1 ring-white/20"
                          : "bg-zinc-800 text-zinc-500 hover:bg-zinc-700 hover:text-zinc-300"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Generate Button */}
              <button
                onClick={handleGenerate}
                disabled={!product.trim() || !persona.trim() || !pain.trim() || isGenerating}
                className="w-full rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-500/20 transition-all hover:shadow-purple-500/40 hover:brightness-110 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:shadow-purple-500/20 disabled:hover:brightness-100"
              >
                {isGenerating ? (
                  <span className="flex items-center justify-center gap-2">
                    <motion.span
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="inline-block h-4 w-4 border-2 border-white/30 border-t-white rounded-full"
                    />
                    Generating Hooks...
                  </span>
                ) : (
                  "Generate Hooks"
                )}
              </button>
            </div>

            {/* Quick Presets */}
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-5 space-y-3">
              <h3 className="text-xs font-medium text-zinc-500 uppercase tracking-wider">Quick Presets</h3>
              <div className="space-y-2">
                {PRESETS.map((p, i) => (
                  <button
                    key={i}
                    onClick={() => handlePreset(i)}
                    className="w-full text-left rounded-lg border border-zinc-800 bg-zinc-800/30 px-3.5 py-2.5 text-xs transition-all hover:border-zinc-600 hover:bg-zinc-800/60 group"
                  >
                    <span className="text-zinc-300 group-hover:text-white font-medium">{p.product}</span>
                    <span className="text-zinc-600 ml-1.5">&middot; {p.persona} &middot; {p.pain}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Trigger Legend */}
            {hooks.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-5 space-y-3"
              >
                <h3 className="text-xs font-medium text-zinc-500 uppercase tracking-wider">Trigger Legend</h3>
                <div className="space-y-1.5">
                  {(Object.entries(TRIGGER_META) as [Trigger, typeof TRIGGER_META[Trigger]][]).map(([trigger, meta]) => {
                    const count = triggerCounts[trigger] || 0;
                    const colors = TRIGGER_COLORS[trigger];
                    return (
                      <button
                        key={trigger}
                        onClick={() => setActiveFilter(activeFilter === trigger ? "all" : trigger)}
                        className={`w-full flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs transition-all ${
                          activeFilter === trigger
                            ? `${colors.bg} ${colors.border} border`
                            : "hover:bg-zinc-800/50"
                        }`}
                      >
                        <span className="text-base leading-none">{meta.emoji}</span>
                        <span className={`font-medium ${activeFilter === trigger ? colors.text : "text-zinc-400"}`}>
                          {trigger}
                        </span>
                        <span className="ml-auto font-[family-name:var(--font-geist-mono)] text-zinc-600">
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </div>

          {/* ── Right Panel: Hook Cards ── */}
          <div className="space-y-4">
            {hooks.length === 0 && !isGenerating && (
              <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-zinc-800 py-32 text-center">
                <div className="text-4xl mb-4">&#x1F3A3;</div>
                <h3 className="text-lg font-medium text-zinc-400 mb-2">No hooks yet</h3>
                <p className="text-sm text-zinc-600 max-w-sm">
                  Fill in your product, persona, and pain point, then hit Generate to create scroll-stopping hooks.
                </p>
              </div>
            )}

            {isGenerating && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-5 space-y-3">
                    <div className="h-3 w-24 rounded bg-zinc-800 shimmer" />
                    <div className="space-y-2">
                      <div className="h-4 w-full rounded bg-zinc-800 shimmer" />
                      <div className="h-4 w-3/4 rounded bg-zinc-800 shimmer" />
                    </div>
                    <div className="flex gap-2">
                      <div className="h-5 w-20 rounded-full bg-zinc-800 shimmer" />
                      <div className="h-5 w-16 rounded-full bg-zinc-800 shimmer" />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Filter pills */}
            {hooks.length > 0 && (
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs text-zinc-600 font-medium mr-1">Filter:</span>
                <button
                  onClick={() => setActiveFilter("all")}
                  className={`rounded-full px-3 py-1 text-xs font-medium transition-all ${
                    activeFilter === "all"
                      ? "bg-white text-black"
                      : "bg-zinc-800 text-zinc-400 hover:bg-zinc-700"
                  }`}
                >
                  All ({hooks.length})
                </button>
                {(Object.keys(TRIGGER_META) as Trigger[]).filter(t => triggerCounts[t]).map(trigger => {
                  const colors = TRIGGER_COLORS[trigger];
                  const meta = TRIGGER_META[trigger];
                  return (
                    <button
                      key={trigger}
                      onClick={() => setActiveFilter(activeFilter === trigger ? "all" : trigger)}
                      className={`rounded-full px-3 py-1 text-xs font-medium transition-all ${
                        activeFilter === trigger
                          ? `${colors.bg} ${colors.text} ${colors.border} border`
                          : "bg-zinc-800 text-zinc-500 hover:bg-zinc-700"
                      }`}
                    >
                      {meta.emoji} {triggerCounts[trigger]}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Hook Cards Grid */}
            <AnimatePresence mode="popLayout">
              <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {filteredHooks.map((hook, i) => {
                  const colors = TRIGGER_COLORS[hook.trigger];
                  const meta = TRIGGER_META[hook.trigger];
                  return (
                    <motion.div
                      key={hook.id}
                      layout
                      initial={{ opacity: 0, scale: 0.9, y: 20 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.9, y: -10 }}
                      transition={{ delay: i * 0.05, type: "spring", stiffness: 300, damping: 25 }}
                      onClick={() => handleCopy(hook)}
                      className={`group relative cursor-pointer rounded-xl border ${colors.border} ${colors.bg} p-5 transition-all hover:shadow-lg ${colors.glow} hover:border-opacity-60`}
                    >
                      {/* Copy indicator */}
                      <AnimatePresence>
                        {copiedId === hook.id && (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            className="absolute inset-0 flex items-center justify-center rounded-xl bg-green-500/20 backdrop-blur-sm z-10"
                          >
                            <span className="text-green-400 font-semibold text-sm">Copied!</span>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Trigger badge */}
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-sm">{meta.emoji}</span>
                        <span className={`text-xs font-medium ${colors.text}`}>{hook.trigger}</span>
                        <span className="text-zinc-700 text-xs">&middot;</span>
                        <span className="text-xs text-zinc-600">{hook.tactic}</span>
                      </div>

                      {/* Hook text */}
                      <p className="text-sm leading-relaxed text-zinc-200 group-hover:text-white transition-colors">
                        &ldquo;{hook.text}&rdquo;
                      </p>

                      {/* Footer */}
                      <div className="mt-3 flex items-center justify-between">
                        <span className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-medium ${STAGE_COLORS[hook.awarenessStage]}`}>
                          {hook.awarenessStage}
                        </span>
                        <span className="text-[10px] text-zinc-700 group-hover:text-zinc-500 transition-colors font-[family-name:var(--font-geist-mono)]">
                          click to copy
                        </span>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
