"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Eraser, Hand, Activity, Calculator } from "lucide-react";

export function AirWriteMiniCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawingRef = useRef(false);
  const lastPosRef = useRef<{ x: number; y: number } | null>(null);
  const [coords, setCoords] = useState({ x: 142, y: 84 });
  const [strokes, setStrokes] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Subtle starter demo wave
    ctx.strokeStyle = "rgba(34, 211, 238, 0.45)";
    ctx.lineWidth = 2.5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(28, 72);
    ctx.bezierCurveTo(75, 22, 130, 118, 195, 58);
    ctx.stroke();
  }, []);

  const getPoint = (
    e: React.PointerEvent<HTMLCanvasElement>,
    canvas: HTMLCanvasElement
  ) => {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.setPointerCapture(e.pointerId);
    drawingRef.current = true;
    const pt = getPoint(e, canvas);
    lastPosRef.current = pt;
    setCoords({ x: Math.round(pt.x), y: Math.round(pt.y) });
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const pt = getPoint(e, canvas);
    setCoords({ x: Math.round(pt.x), y: Math.round(pt.y) });

    if (!drawingRef.current || !lastPosRef.current) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.strokeStyle = strokes % 2 === 0 ? "#22d3ee" : "#f59e0b";
    ctx.shadowColor = strokes % 2 === 0 ? "#22d3ee" : "#f59e0b";
    ctx.shadowBlur = 8;
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(lastPosRef.current.x, lastPosRef.current.y);
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
    lastPosRef.current = pt;
  };

  const handlePointerUp = () => {
    if (drawingRef.current) {
      setStrokes((s) => s + 1);
    }
    drawingRef.current = false;
    lastPosRef.current = null;
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    ctx?.clearRect(0, 0, canvas.width, canvas.height);
    setStrokes(0);
  };

  return (
    <div className="mt-4 rounded-2xl border border-cyan-400/20 bg-[#070a10] p-3">
      <div className="mb-2 flex items-center justify-between font-mono text-[11px]">
        <span className="flex items-center gap-1.5 text-cyan-300">
          <Hand className="h-3.5 w-3.5" />
          DRAW HERE (LANDMARK #8: {coords.x}, {coords.y})
        </span>
        <button
          type="button"
          onClick={clearCanvas}
          className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[10px] text-zinc-300 hover:border-cyan-400/40 hover:text-white"
        >
          <Eraser className="h-3 w-3" />
          Clear
        </button>
      </div>
      <canvas
        ref={canvasRef}
        width={340}
        height={118}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        className="h-[118px] w-full cursor-crosshair touch-none rounded-xl border border-white/10 bg-[#05070b]"
      />
    </div>
  );
}

export function TradingTelemetryWidget() {
  const [optimized, setOptimized] = useState(true);

  return (
    <div className="mt-4 rounded-2xl border border-amber-400/20 bg-[#070a10] p-3.5">
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="flex items-center gap-1.5 font-mono text-[11px] text-amber-300">
          <Activity className="h-3.5 w-3.5" />
          BENCHMARK SIMULATOR
        </span>
        <div className="flex rounded-lg border border-white/10 bg-black/50 p-0.5 font-mono text-[10px]">
          <button
            type="button"
            onClick={() => setOptimized(false)}
            className={`rounded-md px-2 py-1 transition ${
              !optimized ? "bg-zinc-700 text-white" : "text-zinc-400"
            }`}
          >
            3 Legacy Apps
          </button>
          <button
            type="button"
            onClick={() => setOptimized(true)}
            className={`rounded-md px-2 py-1 transition ${
              optimized ? "bg-amber-400 text-zinc-950 font-semibold" : "text-zinc-400"
            }`}
          >
            Unified FastAPI
          </button>
        </div>
      </div>

      <div className="space-y-2.5 font-mono text-[11px]">
        <div>
          <div className="mb-1 flex justify-between text-zinc-400">
            <span>Memory Footprint</span>
            <span className={optimized ? "text-emerald-300" : "text-rose-300"}>
              {optimized ? "165 MB (-66%)" : "490 MB"}
            </span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-white/10">
            <motion.div
              animate={{ width: optimized ? "34%" : "100%" }}
              transition={{ type: "spring", stiffness: 220, damping: 24 }}
              className={`h-full rounded-full ${
                optimized ? "bg-emerald-400" : "bg-rose-400"
              }`}
            />
          </div>
        </div>

        <div>
          <div className="mb-1 flex justify-between text-zinc-400">
            <span>Response Latency</span>
            <span className={optimized ? "text-cyan-300" : "text-rose-300"}>
              {optimized ? "-38% Faster • 25 RPS Capped" : "Baseline Unthrottled"}
            </span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-white/10">
            <motion.div
              animate={{ width: optimized ? "62%" : "100%" }}
              transition={{ type: "spring", stiffness: 220, damping: 24 }}
              className={`h-full rounded-full ${
                optimized ? "bg-cyan-400" : "bg-zinc-500"
              }`}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export function KisanSetuMiniCalculator() {
  const [lang, setLang] = useState<"en" | "mr">("en");
  const [amount, setAmount] = useState(25000);

  const fee = Math.round(amount * 0.0105);
  const net = amount - fee;

  return (
    <div className="mt-4 rounded-2xl border border-emerald-400/20 bg-[#070a10] p-3.5">
      <div className="mb-2.5 flex items-center justify-between">
        <span className="flex items-center gap-1.5 font-mono text-[11px] text-emerald-300">
          <Calculator className="h-3.5 w-3.5" />
          {lang === "en" ? "1.05% MANDI FEE CALC" : "१.०५% बाजार शुल्क गणक"}
        </span>
        <button
          type="button"
          onClick={() => setLang((l) => (l === "en" ? "mr" : "en"))}
          className="rounded-md border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 font-mono text-[10px] text-emerald-200 hover:bg-emerald-400/20"
        >
          {lang === "en" ? "मराठीत पहा" : "Switch EN"}
        </button>
      </div>

      <input
        type="range"
        min={5000}
        max={100000}
        step={1000}
        value={amount}
        onChange={(e) => setAmount(Number(e.target.value))}
        className="w-full accent-emerald-400"
        aria-label="Auction amount slider"
      />

      <div className="mt-2 grid grid-cols-3 gap-2 font-mono text-[11px]">
        <div className="rounded-lg bg-white/[0.04] p-2">
          <span className="block text-[10px] text-zinc-500">
            {lang === "en" ? "GROSS" : "एकूण रक्कम"}
          </span>
          <span className="text-zinc-100">₹{amount.toLocaleString("en-IN")}</span>
        </div>
        <div className="rounded-lg bg-white/[0.04] p-2">
          <span className="block text-[10px] text-zinc-500">
            {lang === "en" ? "FEE (1.05%)" : "शुल्क (१.०५%)"}
          </span>
          <span className="text-amber-300">₹{fee.toLocaleString("en-IN")}</span>
        </div>
        <div className="rounded-lg bg-white/[0.04] p-2">
          <span className="block text-[10px] text-zinc-500">
            {lang === "en" ? "FARMER NET" : "शेतकरी निव्वळ"}
          </span>
          <span className="text-emerald-300">₹{net.toLocaleString("en-IN")}</span>
        </div>
      </div>
    </div>
  );
}
