import React, { useState, useEffect, useRef } from "react";
import { 
  Sliders, 
  Sparkles, 
  Download, 
  Copy, 
  Check, 
  Upload, 
  Play, 
  RefreshCw, 
  Layers, 
  Code, 
  Eye, 
  Terminal, 
  Info,
  Maximize2,
  Minimize2,
  Trash2,
  Palette
} from "lucide-react";
import { NeonBrainGamepadSVG } from "./components/NeonBrainGamepadSVG";

const PRESET_COLORS = [
  { name: "Cyan Ice", inner: "#ffffff", outer: "#06b6d4" },
  { name: "Neon Emerald", inner: "#a7f3d0", outer: "#10b981" },
  { name: "Acid Purple", inner: "#f3e8ff", outer: "#c084fc" },
  { name: "Electric Blue", inner: "#bae6fd", outer: "#3b82f6" },
  { name: "Cyber Crimson", inner: "#fee2e2", outer: "#ef4444" },
  { name: "Liquid Gold", inner: "#fef3c7", outer: "#f59e0b" },
];

// Base64-encoded thumbnail representation of high-fidelity lines
const DEFAULT_SYSTEM_PROMPT = 
  "Trace this emblem into a pristine, high-fidelity SVG icon. Use thick neon glowing strokes with standard neon filters. The background must be transparent. Apply #ffffff to the core lines with #4bf3ff outer neon glow to match the original glow color.";

export default function App() {
  // App mode selection
  const [activeTab, setActiveTab] = useState<"preset" | "ai">("preset");

  // Preset Customization states
  const [innerColor, setInnerColor] = useState("#a7f3d0");
  const [outerColor, setOuterColor] = useState("#06b6d4");
  const [strokeWidth, setStrokeWidth] = useState(4.5);
  const [glowIntensity, setGlowIntensity] = useState(4);
  const [pulseEnabled, setPulseEnabled] = useState(true);
  const [pulseDuration, setPulseDuration] = useState(2.5);
  const [showBrainDetails, setShowBrainDetails] = useState(true);

  // AI Vectorizer states
  const [uploadImageBase64, setUploadImageBase64] = useState<string | null>(null);
  const [promptText, setPromptText] = useState(DEFAULT_SYSTEM_PROMPT);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedSvg, setGeneratedSvg] = useState<string>("");
  const [currentViewMode, setCurrentViewMode] = useState<"render" | "code">("render");
  
  // Console logs simulation for AI process tracking
  const [logs, setLogs] = useState<string[]>([]);
  const [copySuccess, setCopySuccess] = useState(false);
  const [editedSvgCode, setEditedSvgCode] = useState<string>("");

  // Grid setting
  const [canvasBg, setCanvasBg] = useState<"grid" | "dark" | "transparent">("grid");

  // Load preset SVG on load inside edit code panel
  useEffect(() => {
    // Generate standalone high-fidelity SVG string representing the full gloriously detailed Neon Gamepad
    const sampleCode = `<!-- Standalone High-Precision Neon Brain Gamepad Vector -->
<svg viewBox="0 0 512 512" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" style="background-color: #030611; border-radius: 16px;">
  <defs>
    <!-- Gaussian Blur filters for realistic Multi-tier Neon glow -->
    <filter id="neon-glow-filter" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur in="SourceGraphic" stdDeviation="${glowIntensity * 1.6}" result="blur1" />
      <feGaussianBlur in="SourceGraphic" stdDeviation="${glowIntensity * 0.8}" result="blur2" />
      <feGaussianBlur in="SourceGraphic" stdDeviation="${glowIntensity * 0.2}" result="blur3" />
      <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 2 -0.1" result="boost" />
      <feMerge>
        <feMergeNode in="blur1" />
        <feMergeNode in="blur2" />
        <feMergeNode in="blur3" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>

    <!-- Linear Gradient for stroke transitions -->
    <linearGradient id="neon-grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${innerColor}" />
      <stop offset="50%" stop-color="${outerColor}" />
      <stop offset="100%" stop-color="${innerColor}" />
    </linearGradient>

    ${pulseEnabled ? `
    <style>
      @keyframes neonPulse {
        0% {
          opacity: 0.75;
          filter: drop-shadow(0 0 ${glowIntensity * 0.4}px ${outerColor});
        }
        100% {
          opacity: 1;
          filter: drop-shadow(0 0 ${glowIntensity * 1.5}px ${outerColor});
        }
      }
      .neon-pulse-node {
        animation: neonPulse ${pulseDuration}s ease-in-out infinite alternate;
      }
    </style>
    ` : ""}
  </defs>

  <!-- Dark ambient backdrop layer -->
  <g opacity="0.35" filter="blur(16px)">
    <path
      d="M 256,120 C 190,120 180,100 130,130 C 80,160 70,220 80,280 C 70,320 70,380 80,410 C 90,430 130,440 160,410 C 190,340 322,340 352,410 C 382,440 422,430 432,410 C 442,380 442,320 432,280 C 442,220 432,160 382,130 C 332,100 322,120 256,120 Z"
      fill="${outerColor}"
    />
  </g>

  <!-- Main glowing chassis contours -->
  <g
    stroke="url(#neon-grad)"
    stroke-width="${strokeWidth}"
    stroke-linecap="round"
    stroke-linejoin="round"
    fill="none"
    filter="url(#neon-glow-filter)"
    class="${pulseEnabled ? "neon-pulse-node" : ""}"
  >
    <!-- Triggers -->
    <path d="M 130,126 Q 160,111 200,116" stroke-width="${strokeWidth * 1.25}" />
    <path d="M 382,126 Q 352,111 312,116" stroke-width="${strokeWidth * 1.25}" />

    <!-- Chassis Base and Handles -->
    <path d="M 100,240 C 90,265 82,300 81,340 C 80,380 75,410 88,422 C 103,435 125,432 145,415 C 163,398 178,368 185,328 C 190,325 210,318 256,318 C 302,318 322,325 327,328 C 334,368 349,398 367,415 C 387,432 409,435 424,422 C 437,410 432,380 431,340 C 430,300 422,265 412,240" />

    <!-- Left Brain Hemisphere Outer Profile -->
    <path d="M 256,120 C 242,95 210,90 195,105 C 180,95 155,100 145,115 C 130,105 110,120 110,140 C 95,145 90,165 95,185 C 80,195 82,220 95,235 C 100,240 102,245 102,250" />

    <!-- Right Brain Hemisphere Outer Profile -->
    <path d="M 256,120 C 270,95 302,90 317,105 C 332,95 357,100 367,115 C 382,105 402,120 402,140 C 417,145 422,165 417,185 C 432,195 430,220 417,235 C 412,240 410,245 410,250" />

    <!-- Central Fissure Partition -->
    <path d="M 256,120 C 251,145 261,165 256,185 C 251,205 261,225 256,245 C 251,265 261,285 256,315" />

    ${showBrainDetails ? `
    <!-- Folds & Sulci Lines -->
    <g opacity="0.85" stroke-width="${strokeWidth * 0.75}">
      <!-- Left Hemisphere Folds -->
      <path d="M 230,125 C 215,130 205,115 180,125 C 165,130 160,145 170,155" />
      <path d="M 195,140 C 180,145 175,165 190,175 C 205,180 215,160 220,175" />
      <path d="M 210,185 C 190,190 185,210 195,225 C 205,230 225,220 235,235" />
      <path d="M 240,150 C 235,165 238,180 230,195" />
      <path d="M 175,170 C 150,170 145,190 155,205 C 165,210 170,195 185,195" />
      <path d="M 150,215 C 130,220 125,240 140,255 C 150,260 165,245 175,255" />
      <path d="M 120,165 C 110,175 115,195 125,200" />
      <path d="M 125,230 C 115,240 118,260 135,265" stroke-width="${strokeWidth * 0.7}" />

      <!-- Right Hemisphere Folds -->
      <path d="M 282,125 C 297,130 307,115 332,125 C 347,130 352,145 342,155" />
      <path d="M 317,140 C 332,145 337,165 322,175 C 307,180 297,160 292,175" />
      <path d="M 302,185 C 322,190 327,210 317,225 C 307,230 287,220 277,235" />
      <path d="M 272,150 C 277,165 274,180 282,195" />
      <path d="M 337,170 C 362,170 367,190 357,205 C 347,210 342,195 327,195" />
      <path d="M 362,215 C 382,220 387,240 372,255 C 362,260 347,245 337,255" />
      <path d="M 392,165 C 402,175 397,195 387,200" />
      <path d="M 387,230 C 397,240 394,260 377,265" stroke-width="${strokeWidth * 0.7}" />
    </g>
    ` : ""}

    <!-- Action D-Pad Layout -->
    <path
      d="M 152,170 H 168 V 186 H 184 V 202 H 168 V 218 H 152 V 202 H 136 V 186 H 152 Z"
      stroke-width="${strokeWidth * 1.1}"
      fill="${innerColor}"
      fill-opacity="0.15"
    />

    <!-- Diamond Buttons -->
    <circle cx="360" cy="175" r="9" stroke-width="${strokeWidth}" fill="${innerColor}" fill-opacity="0.3" />
    <circle cx="385" cy="200" r="9" stroke-width="${strokeWidth}" fill="${innerColor}" fill-opacity="0.3" />
    <circle cx="335" cy="200" r="9" stroke-width="${strokeWidth}" fill="${innerColor}" fill-opacity="0.3" />
    <circle cx="360" cy="225" r="9" stroke-width="${strokeWidth}" fill="${innerColor}" fill-opacity="0.3" />

    <!-- Joysticks -->
    <circle cx="200" cy="275" r="16" stroke-width="${strokeWidth * 1.1}" fill="${outerColor}" fill-opacity="0.05" />
    <circle cx="312" cy="275" r="16" stroke-width="${strokeWidth * 1.1}" fill="${outerColor}" fill-opacity="0.05" />

    <!-- Start / Select buttons -->
    <path d="M 230,235 L 242,231" stroke-width="${strokeWidth * 1.25}" />
    <path d="M 282,235 L 270,231" stroke-width="${strokeWidth * 1.25}" />

    <!-- Handle Accent Gradients -->
    <path d="M 115,310 C 105,330 102,365 114,385" opacity="0.75" />
    <path d="M 397,310 C 407,330 410,365 398,385" opacity="0.75" stroke-width="${strokeWidth * 0.9}" />
  </g>
</svg>`;
    if (!generatedSvg) {
      setEditedSvgCode(sampleCode);
    }
  }, [innerColor, outerColor, strokeWidth, glowIntensity, pulseEnabled, pulseDuration, showBrainDetails]);

  // Logging utility
  const addLog = (message: string) => {
    const timestamp = new Date().toLocaleTimeString();
    setLogs((prev) => [`[${timestamp}] ${message}`, ...prev.slice(0, 8)]);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadImageBase64(reader.result as string);
        addLog(`Image "${file.name}" uploaded. Format detected: ${file.type}.`);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerVectorizer = async () => {
    setIsGenerating(true);
    addLog("Initializing server connection...");
    addLog("Preparing image payload for vector analysis...");

    try {
      const payload = {
        prompt: promptText,
        image: uploadImageBase64,
        mimeType: uploadImageBase64 ? uploadImageBase64.split(";")[0].split(":")[1] : undefined
      };

      addLog("Transmitting data to server-side Gemini API...");
      
      const res = await fetch("/api/vectorize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (data.success && data.svgCode) {
        setGeneratedSvg(data.svgCode);
        setEditedSvgCode(data.svgCode);
        setCurrentViewMode("render");
        addLog("SVG compiled and parsed successfully! Ready for download.");
      } else {
        throw new Error(data.error || "Server could not compile vector structure.");
      }
    } catch (err: any) {
      addLog(`Error during vectorization: ${err.message}`);
    } finally {
      setIsGenerating(false);
    }
  };

  const copyToClipboard = async (textToCopy: string) => {
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopySuccess(true);
      addLog("SVG code copied to clip board!");
      setTimeout(() => setCopySuccess(false), 2000);
    } catch (err) {
      addLog("Could not copy automatically. Please select all and Copy manually.");
    }
  };

  const downloadSvgFile = (content: string, filename: string) => {
    const blob = new Blob([content], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    addLog(`Downloaded "${filename}" asset successfully.`);
  };

  // Preset quick applier
  const applyPresetColor = (preset: typeof PRESET_COLORS[0]) => {
    setInnerColor(preset.inner);
    setOuterColor(preset.outer);
    addLog(`Theme color set to: ${preset.name}`);
  };

  // Quick preset references that we inject
  const loadReferenceLogoImage = async () => {
    addLog("Simulating reference image selection...");
    // Let's draw an awesome reference preset of the user's specific Brain Gamepad logo
    setUploadImageBase64("preset_game_pad_active");
    addLog("Preset neon gamepad loaded as target mockup!");
  };

  return (
    <div id="gamepad-root" className="min-h-screen bg-[#070b14] text-slate-100 font-sans antialiased selection:bg-cyan-500 selection:text-white flex flex-col justify-between">
      {/* Dynamic ambient backdrops */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-900/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-emerald-900/10 rounded-full blur-3xl pointer-events-none" />

      {/* --- HEADER --- */}
      <header id="app-header" className="border-b border-slate-800 bg-[#090f1d]/90 backdrop-blur-md sticky top-0 z-50 px-4 py-3 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="relative p-2.5 bg-gradient-to-tr from-cyan-950 to-indigo-950 rounded-xl border border-cyan-500/35 overflow-hidden shadow-md shadow-cyan-950/40">
              <Sparkles className="w-6 h-6 text-cyan-400 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold tracking-tight bg-gradient-to-r from-white via-slate-100 to-cyan-300 bg-clip-text text-transparent">
                  Neon SVG Studio
                </h1>
                <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-full border border-cyan-800 bg-cyan-950/50 text-cyan-400 tracking-wider font-semibold">
                  v1.2 vector
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Interactive stroke customizer & server-side AI image trace pipeline
              </p>
            </div>
          </div>

          {/* Module Mode Selection */}
          <div className="flex bg-slate-900/95 p-1 rounded-lg border border-slate-800">
            <button
              onClick={() => {
                setActiveTab("preset");
                addLog("Switched into Live Customizer module.");
              }}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs font-medium transition-all ${
                activeTab === "preset"
                  ? "bg-slate-800 text-cyan-400 shadow-sm"
                  : "text-slate-400 hover:text-slate-100"
              }`}
            >
              <Sliders className="w-3.5 h-3.5" />
              Dynamic Sandbox
            </button>
            <button
              onClick={() => {
                setActiveTab("ai");
                addLog("Switched into AI Tracing Vectorizer module.");
              }}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs font-medium transition-all ${
                activeTab === "ai"
                  ? "bg-slate-800 text-cyan-400 shadow-sm"
                  : "text-slate-400 hover:text-slate-100"
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              AI Image Tracing
            </button>
          </div>
        </div>
      </header>

      {/* --- MAIN CORE INTERACTION --- */}
      <main id="app-main-content" className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* --- LEFT HAND CONTROL COLUMN (5 Cols width) --- */}
        <section id="sidebar-control-panel" className="lg:col-span-5 space-y-6">
          
          {activeTab === "preset" ? (
            /* --- MODIFIED PRESET VECTOR CUSTOMIZER WIDGET --- */
            <div className="bg-slate-900/60 backdrop-blur-md rounded-2xl border border-slate-800/80 p-5 space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <Palette className="w-4 h-4 text-cyan-400" />
                  <h3 className="font-semibold text-slate-200 text-sm">Neon Render Settings</h3>
                </div>
                <button
                  onClick={() => {
                    setStrokeWidth(4.5);
                    setGlowIntensity(4);
                    setPulseDuration(2.5);
                    setPulseEnabled(true);
                    setInnerColor("#a7f3d0");
                    setOuterColor("#04d9ff");
                    setShowBrainDetails(true);
                    addLog("Values reset to original template design specifications.");
                  }}
                  className="text-[11px] font-mono text-slate-400 hover:text-cyan-400 transition-colors"
                >
                  Reset Defaults
                </button>
              </div>

              {/* Stroke and Linework */}
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs font-mono mb-1.5 text-slate-400">
                    <span>Core Line Width</span>
                    <span className="text-cyan-400 font-bold">{strokeWidth.toFixed(1)}px</span>
                  </div>
                  <input
                    type="range"
                    min="1.5"
                    max="10"
                    step="0.5"
                    value={strokeWidth}
                    onChange={(e) => setStrokeWidth(parseFloat(e.target.value))}
                    className="w-full accent-cyan-500 bg-slate-950 h-1.5 rounded-lg appearance-none cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-mono mb-1.5 text-slate-400">
                    <span>Glow Blur Intensity</span>
                    <span className="text-cyan-400 font-bold">{glowIntensity}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="10"
                    step="1"
                    value={glowIntensity}
                    onChange={(e) => setGlowIntensity(parseInt(e.target.value))}
                    className="w-full accent-cyan-500 bg-slate-950 h-1.5 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
              </div>

              {/* Quick Themes */}
              <div className="space-y-2">
                <label className="text-xs font-mono text-slate-400">Chroma Color Palettes</label>
                <div className="grid grid-cols-3 gap-2">
                  {PRESET_COLORS.map((preset) => (
                    <button
                      key={preset.name}
                      onClick={() => applyPresetColor(preset)}
                      className="px-2 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-left hover:border-slate-700 transition"
                    >
                      <div className="flex items-center gap-1.5 mb-1">
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: preset.outer }} />
                        <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: preset.inner }} />
                      </div>
                      <span className="text-[10px] font-medium text-slate-300 truncate block">{preset.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Fine Grained RGB Color Selection */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div>
                  <label className="text-[11px] font-mono text-slate-400 block mb-1">Outer Glow</label>
                  <div className="flex items-center gap-2 bg-slate-950 p-2 rounded-lg border border-slate-800">
                    <input
                      type="color"
                      value={outerColor}
                      onChange={(e) => setOuterColor(e.target.value)}
                      className="w-7 h-7 bg-transparent border-0 cursor-pointer rounded-md outline-none"
                    />
                    <span className="text-xs font-mono uppercase text-slate-300">{outerColor}</span>
                  </div>
                </div>
                <div>
                  <label className="text-[11px] font-mono text-slate-400 block mb-1">Inner Core Accent</label>
                  <div className="flex items-center gap-2 bg-slate-950 p-2 rounded-lg border border-slate-800">
                    <input
                      type="color"
                      value={innerColor}
                      onChange={(e) => setInnerColor(e.target.value)}
                      className="w-7 h-7 bg-transparent border-0 cursor-pointer rounded-md outline-none"
                    />
                    <span className="text-xs font-mono uppercase text-slate-300">{innerColor}</span>
                  </div>
                </div>
              </div>

              {/* Animation Speeds & Detailing */}
              <div className="border-t border-slate-800/80 pt-4 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <label className="text-xs font-semibold text-slate-300">Pulsing Glow Animation</label>
                    <span className="text-[10px] text-slate-400">Modulates soft shadow radius dynamically</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={pulseEnabled}
                    onChange={(e) => setPulseEnabled(e.target.checked)}
                    className="w-4 h-4 rounded text-cyan-600 bg-slate-950 border-slate-800 focus:ring-cyan-500"
                  />
                </div>

                {pulseEnabled && (
                  <div>
                    <div className="flex justify-between text-xs font-mono mb-1 text-slate-400">
                      <span>Pulse Cycle Duration</span>
                      <span className="text-cyan-400 font-semibold">{pulseDuration}s</span>
                    </div>
                    <input
                      type="range"
                      min="1.0"
                      max="6.0"
                      step="0.5"
                      value={pulseDuration}
                      onChange={(e) => setPulseDuration(parseFloat(e.target.value))}
                      className="w-full accent-cyan-500 bg-slate-950 h-1 rounded-lg appearance-none cursor-pointer"
                    />
                  </div>
                )}

                <div className="flex items-center justify-between border-t border-slate-800/60 pt-3">
                  <div className="flex flex-col">
                    <label className="text-xs font-semibold text-slate-300">Draw Internal Sulci Folds</label>
                    <span className="text-[10px] text-slate-400">Includes cerebral anatomy lines</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={showBrainDetails}
                    onChange={(e) => setShowBrainDetails(e.target.checked)}
                    className="w-4 h-4 rounded text-cyan-600 bg-slate-950 border-slate-800 focus:ring-cyan-500"
                  />
                </div>
              </div>

              {/* Guide Note */}
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-3 flex gap-2">
                <Info className="w-4 h-4 text-cyan-500 shrink-0 mt-0.5" />
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Toggle into <strong className="text-slate-300">AI Image Tracing</strong> mode above if you want to upload any hand-drawn sketch or reference screenshot to let Gemini digitize it into clean XML code.
                </p>
              </div>

            </div>
          ) : (
            /* --- AI IMAGE VECTORIZATION PORT PORTAL --- */
            <div className="bg-slate-900/60 backdrop-blur-md rounded-2xl border border-slate-800/80 p-5 space-y-6">
              
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-cyan-400" />
                  <h3 className="font-semibold text-slate-200 text-sm">AI Trace Input</h3>
                </div>
                {uploadImageBase64 && (
                  <button
                    onClick={() => {
                      setUploadImageBase64(null);
                      addLog("Cleared loaded target image.");
                    }}
                    className="text-[10px] hover:text-red-400 font-mono text-slate-400 flex items-center gap-1"
                  >
                    <Trash2 className="w-3 h-3" /> Clear Source
                  </button>
                )}
              </div>

              {/* Image Upload Area */}
              <div className="space-y-3">
                <label className="text-xs font-semibold text-slate-300">Source Raster Image</label>
                
                {!uploadImageBase64 ? (
                  <div className="border-2 border-dashed border-slate-800 hover:border-cyan-500/50 rounded-xl p-6 text-center transition bg-slate-950/40 relative cursor-pointer group">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                    <Upload className="w-8 h-8 text-slate-600 group-hover:text-cyan-400 mx-auto mb-2 transition-colors" />
                    <span className="text-xs font-medium block text-slate-300">
                      Drag & drop image or browse files
                    </span>
                    <span className="text-[10px] text-slate-500 block mt-1">
                      PNG, JPG, WEBP, or SVG
                    </span>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        loadReferenceLogoImage();
                      }}
                      className="mt-4 text-[11px] bg-slate-900 text-cyan-300 hover:text-cyan-200 hover:bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-800 transition block mx-auto"
                    >
                      Use original Gamepad emblem design
                    </button>
                  </div>
                ) : (
                  <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                    <div className="relative aspect-square max-h-48 mx-auto rounded-lg overflow-hidden bg-slate-950 flex items-center justify-center">
                      {uploadImageBase64 === "preset_game_pad_active" ? (
                        <div className="p-4 w-full h-full bg-[#03060c] flex items-center justify-center">
                          {/* Emulated preview of target image */}
                          <div className="relative w-28 h-28 opacity-80 filter blur-[1px]">
                            <NeonBrainGamepadSVG
                              innerGlowColor="#a7f3d0"
                              outerGlowColor="#06b6d4"
                              strokeWidth={5}
                              glowIntensity={3}
                              pulseEnabled={false}
                              pulseDuration={0}
                              showDetails={true}
                            />
                          </div>
                        </div>
                      ) : (
                        <img 
                          src={uploadImageBase64} 
                          alt="Uploaded source" 
                          className="w-full h-full object-contain"
                        />
                      )}
                    </div>
                    <div className="mt-2 text-center text-[11px] text-slate-400">
                      Loaded target: <span className="text-slate-300 font-mono font-bold">
                        {uploadImageBase64 === "preset_game_pad_active" ? "Template Emblem" : "Custom Upload Image"}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Optimization Prompt Setting */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-semibold text-slate-300">SVG Design Prompt Instructions</label>
                  <button
                    onClick={() => setPromptText(DEFAULT_SYSTEM_PROMPT)}
                    className="text-[10px] text-slate-400 hover:text-cyan-400 font-mono"
                  >
                    Reset Prompt
                  </button>
                </div>
                <textarea
                  value={promptText}
                  onChange={(e) => setPromptText(e.target.value)}
                  placeholder="Detail preferred vector outputs, colors, outlines, linear gradients..."
                  className="w-full h-24 p-2.5 text-xs bg-slate-950 text-slate-300 border border-slate-800 rounded-lg focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 font-mono leading-relaxed"
                />
              </div>

              {/* Trace action with glowing ring */}
              <button
                onClick={triggerVectorizer}
                disabled={isGenerating}
                className={`w-full py-3 rounded-xl font-medium text-xs flex items-center justify-center gap-2 cursor-pointer transition-all border ${
                  isGenerating 
                    ? "bg-slate-800 text-slate-500 border-slate-700 cursor-not-allowed" 
                    : "bg-gradient-to-r from-cyan-600 to-indigo-600 text-white hover:from-cyan-500 hover:to-indigo-500 border-cyan-400/20 shadow-lg shadow-cyan-950/50"
                }`}
              >
                {isGenerating ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin text-cyan-400" />
                    Generating Vectors...
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    Convert to Pure SVG Code
                  </>
                )}
              </button>

            </div>
          )}

          {/* --- TERMINAL TRACE logs FOR VISUAL FIDELITY --- */}
          <div className="bg-slate-950/95 rounded-2xl border border-slate-800 px-4 py-3 space-y-1.5 shadow-inner">
            <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 uppercase tracking-widest pb-1 border-b border-slate-900">
              <span className="flex items-center gap-1">
                <Terminal className="w-3.5 h-3.5 text-cyan-500" /> Output Terminal Stack
              </span>
              <span className="text-slate-600">Active</span>
            </div>
            <div className="h-28 overflow-y-auto space-y-1 text-[11px] font-mono leading-normal scrollbar-thin">
              {logs.length === 0 ? (
                <div className="text-slate-600 italic">No actions recorded. Studio is running.</div>
              ) : (
                logs.map((log, idx) => (
                  <div key={idx} className={log.includes("Error") ? "text-red-400" : log.includes("successfully") ? "text-emerald-400 font-bold" : "text-slate-300"}>
                    {log}
                  </div>
                ))
              )}
            </div>
          </div>

        </section>

        {/* --- RIGHT HAND PREVIEW & INTERACTIVE WORKBENCH (7 Cols width) --- */}
        <section id="preview-workspace" className="lg:col-span-7 space-y-4">
          
          {/* Main Workspace Frame Card */}
          <div className="bg-slate-900/40 backdrop-blur-md rounded-2xl border border-slate-800/80 overflow-hidden flex flex-col h-[520px]">
            
            {/* Header Control row inside preview Card */}
            <div className="px-4 py-3 bg-slate-950/80 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                </span>
                <span className="text-xs font-semibold text-slate-200">
                  {activeTab === "preset" ? "Realtime Vector Canvas" : "AI Transformed Vector Output"}
                </span>
              </div>

              {/* Grid Background Switcher and Code View Toggle */}
              <div className="flex items-center gap-2">
                
                {/* Canvas BG Modes */}
                <div className="flex bg-slate-900 p-0.5 rounded-lg border border-slate-800 text-[10px] font-mono">
                  <button
                    onClick={() => setCanvasBg("grid")}
                    className={`px-2 py-0.5 rounded ${canvasBg === "grid" ? "bg-slate-800 text-cyan-400" : "text-slate-500 hover:text-slate-300"}`}
                  >
                    Grid
                  </button>
                  <button
                    onClick={() => setCanvasBg("dark")}
                    className={`px-2 py-0.5 rounded ${canvasBg === "dark" ? "bg-slate-800 text-cyan-400" : "text-slate-500 hover:text-slate-300"}`}
                  >
                    Noir
                  </button>
                  <button
                    onClick={() => setCanvasBg("transparent")}
                    className={`px-2 py-0.5 rounded ${canvasBg === "transparent" ? "bg-slate-800 text-cyan-400" : "text-slate-500 hover:text-slate-300"}`}
                  >
                    Alpha
                  </button>
                </div>

                {/* Render vs Code View toggle */}
                <div className="flex bg-slate-900 p-0.5 rounded-lg border border-slate-800">
                  <button
                    onClick={() => setCurrentViewMode("render")}
                    className={`p-1 rounded transition-colors ${currentViewMode === "render" ? "bg-slate-800 text-cyan-400" : "text-slate-400 hover:text-slate-200"}`}
                    title="Visual Render"
                  >
                    <Eye className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setCurrentViewMode("code")}
                    className={`p-1 rounded transition-colors ${currentViewMode === "code" ? "bg-slate-800 text-cyan-400" : "text-slate-400 hover:text-slate-200"}`}
                    title="Code Source"
                  >
                    <Code className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>
            </div>

            {/* --- WORKSPACE CORE AREA --- */}
            <div className="flex-1 relative overflow-hidden bg-[#03060c] flex items-center justify-center">
              
              {/* Conditional Background Design styles */}
              {canvasBg === "grid" && (
                <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#0ea5e9_1px,transparent_1px),linear-gradient(to_bottom,#0ea5e9_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />
              )}
              {canvasBg === "transparent" && (
                <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#ffffff_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" style={{ backgroundImage: "conic-gradient(#000 25%, #fff 25%, #fff 50%, #000 50%, #000 75%, #fff 75%)", backgroundSize: "20px 20px" }} />
              )}

              {/* Render viewport panel */}
              {currentViewMode === "render" ? (
                <div className="w-full h-full p-8 flex items-center justify-center">
                  {activeTab === "preset" ? (
                    /* High fidelity editable preset components */
                    <div className="w-80 h-80 flex items-center justify-center">
                      <NeonBrainGamepadSVG
                        innerGlowColor={innerColor}
                        outerGlowColor={outerColor}
                        strokeWidth={strokeWidth}
                        glowIntensity={glowIntensity}
                        pulseEnabled={pulseEnabled}
                        pulseDuration={pulseDuration}
                        showDetails={showBrainDetails}
                      />
                    </div>
                  ) : (
                    /* Rendering of AI-Generated SVG or mock load state */
                    <div className="w-full h-full flex flex-col items-center justify-center p-4">
                      {isGenerating ? (
                        <div className="text-center space-y-4">
                          <div className="relative w-16 h-16 mx-auto">
                            <div className="absolute inset-0 rounded-full border-2 border-dashed border-cyan-800 animate-spin"></div>
                            <div className="absolute inset-2 rounded-full border border-indigo-400 animate-pulse"></div>
                          </div>
                          <div className="space-y-1">
                            <p className="text-xs font-mono text-cyan-400">Tracing patterns into vector nodes...</p>
                            <p className="text-[10px] text-slate-500">Gemini model tracing stroke coordinates</p>
                          </div>
                        </div>
                      ) : generatedSvg ? (
                        <div 
                          className="w-full h-full flex items-center justify-center [&>svg]:max-w-full [&>svg]:max-h-full" 
                          dangerouslySetInnerHTML={{ __html: editedSvgCode || generatedSvg }} 
                        />
                      ) : (
                        <div className="text-center max-w-sm space-y-3">
                          <Sparkles className="w-10 h-10 text-slate-700 mx-auto animate-bounce" />
                          <div>
                            <p className="text-xs font-semibold text-slate-300">Ready for AI Generator</p>
                            <p className="text-[11px] text-slate-400 leading-normal mt-1">
                              Load the neon gamepad target logo or upload any image on the left, then click "Convert to Pure SVG" to let Gemini write valid scalable code.
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ) : (
                /* RAW SVG CODE CODEVIEW / EDITING AREA */
                <div id="code-view-pane" className="w-full h-full p-4 flex flex-col font-mono text-xs">
                  <div className="flex-1 bg-slate-950 rounded-xl border border-slate-900 p-3 leading-relaxed text-slate-300 focus-within:ring-1 focus-within:ring-cyan-500 overflow-hidden flex flex-col">
                    <div className="flex justify-between items-center text-[10px] text-slate-500 uppercase tracking-wider pb-2 border-b border-slate-900">
                      <span>Live Interactive Editor</span>
                      <span>Changes render in real-time</span>
                    </div>
                    <textarea
                      value={activeTab === "preset" ? editedSvgCode : (editedSvgCode || generatedSvg)}
                      onChange={(e) => {
                        setEditedSvgCode(e.target.value);
                        if (activeTab === "ai") {
                          setGeneratedSvg(e.target.value);
                        }
                      }}
                      className="w-full flex-1 bg-transparent border-0 ring-0 focus:outline-none focus:ring-0 text-[11px] text-cyan-200 resize-none font-mono py-2 overflow-y-auto leading-relaxed"
                    />
                  </div>
                </div>
              )}

            </div>

            {/* --- ACTION ACTION BAR AT MAIN BOTTOM --- */}
            <div className="px-4 py-3 bg-slate-950/90 border-t border-slate-800 flex items-center justify-between gap-4">
              <div className="text-xs text-slate-400">
                {activeTab === "preset" ? (
                  <span>Dynamic SVG rendered from <strong className="text-cyan-400">JSX Vector node</strong></span>
                ) : (
                  <span>AI Trace output: <strong className="text-emerald-400">{generatedSvg ? `${editedSvgCode.length} chars XML` : "Empty pipeline"}</strong></span>
                )}
              </div>

              {/* Download or Copy triggers */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    const code = activeTab === "preset" ? editedSvgCode : editedSvgCode;
                    copyToClipboard(code);
                  }}
                  className="px-3 py-1.5 rounded bg-slate-900 hover:bg-slate-800 border border-slate-850 hover:border-slate-700 text-xs flex items-center gap-1.5 text-slate-300 transition"
                >
                  {copySuccess ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy SVG
                    </>
                  )}
                </button>

                <button
                  onClick={() => {
                    const code = activeTab === "preset" ? editedSvgCode : editedSvgCode;
                    downloadSvgFile(code, activeTab === "preset" ? "neon_gamepad_vector.svg" : "gemini_trace_vector.svg");
                  }}
                  className="px-3 py-1.5 rounded bg-cyan-600 hover:bg-cyan-500 hover:shadow-cyan-950/40 text-xs flex items-center gap-1.5 font-semibold text-white transition shadow"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download File
                </button>
              </div>

            </div>

          </div>

          {/* Quick reference guide for standard use cases */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            <div className="bg-slate-900/40 border border-slate-800/80 p-4 rounded-xl space-y-2">
              <h4 className="text-xs font-semibold text-slate-200 flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-cyan-400" />
                Valid SVG Code Format
              </h4>
              <p className="text-[11px] text-slate-400 leading-normal">
                Generates responsive <code className="text-slate-300 font-mono bg-slate-950/80 px-1 py-0.5 rounded">xmlns</code> structures equipped with glowing filters. Perfect for embedding directly into CSS styles, standard React, HTML, or mobile components.
              </p>
            </div>

            <div className="bg-slate-900/40 border border-slate-800/80 p-4 rounded-xl space-y-2">
              <h4 className="text-xs font-semibold text-slate-200 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                Intelligent Neural Tracing
              </h4>
              <p className="text-[11px] text-slate-400 leading-normal">
                Using Gemini 3.5 Flash, Neon SVG Studio analyzes lines and glow hues to recreate them into scalable vectors. Best results are obtained by providing specific color prompts.
              </p>
            </div>

          </div>

        </section>

      </main>

      {/* --- FOOTER CARD MARGINS --- */}
      <footer className="border-t border-slate-900 bg-[#04060b] py-5 px-4 mt-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between text-[11px] text-slate-500 gap-4">
          <div>
            <span>© 2026 Neon SVG Studio • Polished Vector Synthesis Pipeline</span>
          </div>
          <div className="flex gap-4 font-mono">
            <span>Powered by Gemini 3.5 Flash server-side tracing API</span>
            <span className="text-cyan-800">|</span>
            <span>Port: 3000</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
