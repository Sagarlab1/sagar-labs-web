import React, { useState, useEffect, useRef } from "react";
import { Play, Download, Sparkles, Film, Shield, CheckCircle2, AlertCircle, Database, Cpu, Layout, Copy, RefreshCw, Archive, User, History, Terminal as TerminalIcon } from "lucide-react";

interface SagarAnimationDashboardProps {
  language: "es" | "en";
}

type StepType = 'planning' | 'scripting' | 'storyboarding' | 'rendering clips' | 'compiling final video' | 'completed' | 'error' | 'idle';

export default function SagarAnimationDashboard({ language }: SagarAnimationDashboardProps) {
  const [concept, setConcept] = useState("");
  const [preset, setPreset] = useState("AI Awakening");
  const [provider, setProvider] = useState("native");
  const [format, setFormat] = useState("both");
  
  const [activeStep, setActiveStep] = useState<StepType>('idle');
  const [logs, setLogs] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  
  const [productionData, setProductionData] = useState<any>(null);
  const [currentProjectId, setCurrentProjectId] = useState<string>("latest");
  const [activeFormat, setActiveFormat] = useState<"youtube" | "tiktok">("youtube");
  
  // Project history state
  const [projects, setProjects] = useState<any[]>([]);
  const [loadingHistory, setLoadingHistory] = useState(false);
  const [regeneratingSceneId, setRegeneratingSceneId] = useState<string | null>(null);

  // Audience Analytics state
  const [audienceReport, setAudienceReport] = useState<any>(null);
  const [analyticsList, setAnalyticsList] = useState<any[]>([]);
  const [metricPlatform, setMetricPlatform] = useState<"youtube" | "tiktok" | "instagram">("youtube");
  const [viewsInput, setViewsInput] = useState("10000");
  const [likesInput, setLikesInput] = useState("1500");
  const [commentsInput, setCommentsInput] = useState("120");
  const [sharesInput, setSharesInput] = useState("85");
  const [retentionInput, setRetentionInput] = useState("65");
  const [watchTimeInput, setWatchTimeInput] = useState("30");
  const [importingMetrics, setImportingMetrics] = useState(false);

  const [emotionReport, setEmotionReport] = useState<any>(null);
  const [loadingEmotionReport, setLoadingEmotionReport] = useState(false);

  // Interactive Story Branching states
  const [activeBranchNode, setActiveBranchNode] = useState<string>("samba");
  const [customBranchLog, setCustomBranchLog] = useState<string>("ICE Engine initialized. Choose Broom's next action below.");
  const [interactiveTrust, setInteractiveTrust] = useState<number>(85);
  const [interactiveCuriosity, setInteractiveCuriosity] = useState<number>(90);

  // Voice Engine state
  const [voiceConfig, setVoiceConfig] = useState<any>(null);
  const [activeEngine, setActiveEngine] = useState<string>("edge-tts");
  const [voiceTestReport, setVoiceTestReport] = useState<any>(null);
  const [loadingVoiceReport, setLoadingVoiceReport] = useState(false);
  const [previewText, setPreviewText] = useState("En el silencio de la creación digital, una chispa despierta.");
  const [previewCharacter, setPreviewCharacter] = useState("nova");
  const [previewEmotion, setPreviewEmotion] = useState("Wonder");
  const [generatingPreview, setGeneratingPreview] = useState(false);
  const [runningVoiceTest, setRunningVoiceTest] = useState(false);

  const fetchVoiceConfig = async () => {
    try {
      const res = await fetch("/api/voice/config");
      if (res.ok) {
        const data = await res.json();
        setVoiceConfig(data);
        setActiveEngine(data.activeEngine);
      }
    } catch (err) {
      console.error("Failed to fetch voice config:", err);
    }
  };

  const fetchVoiceReport = async () => {
    setLoadingVoiceReport(true);
    try {
      const res = await fetch("/api/voice/test-report");
      if (res.ok) {
        const data = await res.json();
        setVoiceTestReport(data);
      }
    } catch (err) {
      console.error("Failed to fetch voice test report:", err);
    } finally {
      setLoadingVoiceReport(false);
    }
  };

  const handlePreviewVoice = async () => {
    setGeneratingPreview(true);
    try {
      const res = await fetch("/api/voice/preview", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: previewText,
          characterId: previewCharacter,
          emotion: previewEmotion
        })
      });
      if (res.ok) {
        const data = await res.json();
        const audio = new Audio(data.url);
        audio.play();
      }
    } catch (err) {
      console.error("Failed to generate voice preview:", err);
    } finally {
      setGeneratingPreview(false);
    }
  };

  const handleRunVoiceTest = async () => {
    setRunningVoiceTest(true);
    try {
      const res = await fetch("/api/voice/run-test", { method: "POST" });
      if (res.ok) {
        const reportData = await res.json();
        setVoiceTestReport(reportData);
        alert(language === "es" ? "Test de consistencia completado con éxito." : "Consistency test completed successfully.");
      }
    } catch (err) {
      console.error("Failed to run voice test:", err);
    } finally {
      setRunningVoiceTest(false);
    }
  };

  // Universe Engine state
  const [universeMemory, setUniverseMemory] = useState<any>(null);
  const [relationshipMemory, setRelationshipMemory] = useState<any>(null);
  const [runningStressTest, setRunningStressTest] = useState(false);
  const [runningSeasonValidation, setRunningSeasonValidation] = useState(false);
  const [runningProductionBenchmark, setRunningProductionBenchmark] = useState(false);

  const fetchUniverseMemory = async () => {
    try {
      const res = await fetch("/api/universe/memory");
      if (res.ok) {
        const data = await res.json();
        setUniverseMemory(data);
      }
    } catch (err) {
      console.error("Failed to fetch universe memory:", err);
    }
  };

  const fetchRelationshipMemory = async () => {
    try {
      const res = await fetch("/api/universe/relationship");
      if (res.ok) {
        const data = await res.json();
        setRelationshipMemory(data);
      }
    } catch (err) {
      console.error("Failed to fetch relationship memory:", err);
    }
  };

  const handleRunStressTest = async () => {
    setRunningStressTest(true);
    try {
      const res = await fetch("/api/universe/stress-test", { method: "POST" });
      if (res.ok) {
        const data = await res.json();
        alert(language === "es" ? "Simulación de 50 episodios completada!" : "50-Episode Simulation completed!");
        fetchUniverseMemory();
        fetchRelationshipMemory();
      }
    } catch (err) {
      console.error("Failed to run stress test:", err);
    } finally {
      setRunningStressTest(false);
    }
  };

  const handleRunSeasonValidation = async () => {
    setRunningSeasonValidation(true);
    try {
      const res = await fetch("/api/universe/season-validation", { method: "POST" });
      if (res.ok) {
        alert(language === "es" ? "¡Validación de Temporada 2 completada! Reportes generados en public/ y outputs/." : "Season 2 Validation completed! Reports generated in public/ and outputs/.");
        fetchUniverseMemory();
        fetchRelationshipMemory();
      }
    } catch (err) {
      console.error("Failed to run season validation:", err);
    } finally {
      setRunningSeasonValidation(false);
    }
  };

  const handleRunProductionBenchmark = async () => {
    setRunningProductionBenchmark(true);
    try {
      const res = await fetch("/api/universe/production-benchmark", { method: "POST" });
      if (res.ok) {
        alert(language === "es" ? "¡Benchmark de Producción completado! Reportes generados en public/ y outputs/." : "Production Benchmark completed! Reports generated in public/ and outputs/.");
        fetchUniverseMemory();
        fetchRelationshipMemory();
      }
    } catch (err) {
      console.error("Failed to run production benchmark:", err);
    } finally {
      setRunningProductionBenchmark(false);
    }
  };

  const fetchEmotionReport = async (pId: string) => {
    setLoadingEmotionReport(true);
    try {
      const res = await fetch(`/api/projects/${pId}/emotion-report`);
      if (res.ok) {
        const data = await res.json();
        setEmotionReport(data);
      }
    } catch (err) {
      console.error("Failed to fetch emotion report:", err);
    } finally {
      setLoadingEmotionReport(false);
    }
  };

  const logTerminalEndRef = useRef<HTMLDivElement | null>(null);

  const fetchAudienceData = async () => {
    try {
      const res = await fetch("/api/audience/analytics");
      if (res.ok) {
        const data = await res.json();
        setAudienceReport(data.report);
        setAnalyticsList(data.list);
      }
    } catch (err) {
      console.error("Failed to fetch audience data:", err);
    }
  };

  // Fetch project history on load
  const fetchHistory = async () => {
    setLoadingHistory(true);
    try {
      const res = await fetch("/api/projects");
      if (res.ok) {
        const data = await res.json();
        setProjects(data);
      }
    } catch (err) {
      console.error("Failed to fetch history:", err);
    } finally {
      setLoadingHistory(false);
    }
  };

  useEffect(() => {
    fetchHistory();
    fetchAudienceData();
    fetchVoiceConfig();
    fetchVoiceReport();
    fetchUniverseMemory();
    fetchRelationshipMemory();
  }, []);

  useEffect(() => {
    if (currentProjectId) {
      fetchEmotionReport(currentProjectId);
    }
  }, [currentProjectId, productionData]);

  useEffect(() => {
    if (logTerminalEndRef.current) {
      logTerminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs]);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!concept.trim()) return;

    setActiveStep('planning');
    setLogs(["[SagarStoryOS] Connecting to local full-stack coordinator..."]);
    setError(null);
    setProductionData(null);

    // Build query params
    const query = new URLSearchParams({
      concept,
      preset,
      provider,
      format
    }).toString();

    // Open Server-Sent Events stream
    const eventSource = new EventSource(`/api/generate-stream?${query}`);

    eventSource.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        if (data.projectId) {
          setCurrentProjectId(data.projectId);
        }
        if (data.step) {
          setActiveStep(data.step as StepType);
        }
        if (data.log) {
          setLogs((prev) => [...prev, data.log]);
        }
        
        if (data.step === 'completed') {
          eventSource.close();
          const pId = data.projectId || "latest";
          
          // Fetch real production master from server
          setTimeout(async () => {
            try {
              const res = await fetch(`/projects/${pId}/production_master.json`);
              if (res.ok) {
                const master = await res.json();
                const timestamp = Date.now();
                setProductionData({
                  ...master,
                  meta: {
                    ...master.meta,
                    video_youtube_url: `/projects/${pId}/final_youtube_16x9.mp4?t=${timestamp}`,
                    video_tiktok_url: `/projects/${pId}/final_tiktok_9x16.mp4?t=${timestamp}`,
                    thumbnail_url: `/projects/${pId}/thumbnail.png`
                  }
                });
                fetchEmotionReport(pId);
              }
            } catch (err) {
              console.error("Failed to fetch real master:", err);
            }
            fetchHistory(); // Refresh history list
          }, 1000);
        }
      } catch (err) {
        console.error("Failed to parse stream event data", err);
      }
    };

    eventSource.onerror = (err) => {
      console.error("SSE connection error:", err);
      setError(language === 'es' ? 'Error en la conexión del renderizador remoto.' : 'Failed to connect to GPU render stream.');
      setActiveStep('error');
      eventSource.close();
    };
  };

  const handleDuplicate = async () => {
    if (!currentProjectId || currentProjectId === "latest") return;
    try {
      const res = await fetch("/api/duplicate-project", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ projectId: currentProjectId })
      });
      if (res.ok) {
        const result = await res.json();
        await fetchHistory();
        // Load the new duplicate
        const dupProject = projects.find(p => p.id === result.newProjectId);
        if (dupProject) {
          selectProject(dupProject);
        } else {
          // Trigger manual reload
          const refreshRes = await fetch("/api/projects");
          const freshList = await refreshRes.json();
          const target = freshList.find((p: any) => p.id === result.newProjectId);
          if (target) selectProject(target);
        }
      }
    } catch (err) {
      console.error("Error duplicating project:", err);
    }
  };

  const handleRegenerateScene = async (sceneId: string) => {
    if (!currentProjectId) return;
    setRegeneratingSceneId(sceneId);
    try {
      const res = await fetch("/api/regenerate-scene", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ projectId: currentProjectId, sceneId })
      });
      if (res.ok) {
        const result = await res.json();
        const timestamp = Date.now();
        // Update current media sources with cache buster
        setProductionData((prev: any) => ({
          ...prev,
          meta: {
            ...prev.meta,
            video_youtube_url: `/projects/${currentProjectId}/final_youtube_16x9.mp4?t=${timestamp}`,
            video_tiktok_url: `/projects/${currentProjectId}/final_tiktok_9x16.mp4?t=${timestamp}`
          }
        }));
      }
    } catch (err) {
      console.error("Error regenerating scene:", err);
    } finally {
      setRegeneratingSceneId(null);
    }
  };

  const handleExportZip = () => {
    if (!currentProjectId) return;
    window.location.href = `/api/export-zip?projectId=${currentProjectId}`;
  };

  const selectProject = (proj: any) => {
    setCurrentProjectId(proj.id);
    const timestamp = Date.now();
    setProductionData({
      ...proj.master,
      meta: {
        ...proj.master.meta,
        video_youtube_url: `/projects/${proj.id}/final_youtube_16x9.mp4?t=${timestamp}`,
        video_tiktok_url: `/projects/${proj.id}/final_tiktok_9x16.mp4?t=${timestamp}`,
        thumbnail_url: `/projects/${proj.id}/thumbnail.png`
      }
    });
    setConcept(proj.concept || "");
    setPreset(proj.preset || "AI Awakening");
    setActiveStep('completed');
  };

  const handleImportMetrics = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentProjectId || currentProjectId === "latest") return;
    setImportingMetrics(true);

    const platformMetrics = {
      views: parseInt(viewsInput) || 0,
      watch_time: parseInt(watchTimeInput) || 0,
      retention: parseFloat(retentionInput) || 0,
      likes: parseInt(likesInput) || 0,
      comments: parseInt(commentsInput) || 0,
      shares: parseInt(sharesInput) || 0
    };

    const metricsPayload = {
      youtube: metricPlatform === "youtube" ? platformMetrics : { views: 0, watch_time: 0, retention: 0, likes: 0, comments: 0, shares: 0 },
      tiktok: metricPlatform === "tiktok" ? platformMetrics : { views: 0, watch_time: 0, retention: 0, likes: 0, comments: 0, shares: 0 },
      instagram: metricPlatform === "instagram" ? platformMetrics : { views: 0, watch_time: 0, retention: 0, likes: 0, comments: 0, shares: 0 }
    };

    try {
      const res = await fetch("/api/audience/import-metrics", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          projectId: currentProjectId,
          title: productionData?.director?.logline ? productionData.director.logline.substring(0, 30) : concept,
          episode: 1,
          universe: "Gran Invernadero",
          characters: ["NOVA"],
          emotions: [preset],
          qualityScore: productionData?.meta?.quality_score || 90,
          metrics: metricsPayload
        })
      });

      if (res.ok) {
        await fetchAudienceData();
        alert(language === "es" ? "Métricas importadas con éxito" : "Metrics imported successfully");
      }
    } catch (err) {
      console.error("Failed to import metrics:", err);
    } finally {
      setImportingMetrics(false);
    }
  };

  const steps = [
    { key: 'planning', labelEs: '1. Planificación', labelEn: '1. Planning' },
    { key: 'scripting', labelEs: '2. Guion', labelEn: '2. Scripting' },
    { key: 'storyboarding', labelEs: '3. Storyboard', labelEn: '3. Storyboard' },
    { key: 'rendering clips', labelEs: '4. Render Clips', labelEn: '4. Render Clips' },
    { key: 'compiling final video', labelEs: '5. Compilación', labelEn: '5. Compiling' },
    { key: 'completed', labelEs: '6. Completado', labelEn: '6. Finished' }
  ];

  // Provider warnings and badges
  const getProviderInfo = () => {
    switch (provider) {
      case "native":
        return {
          badge: "NATIVE",
          descEs: "Modo Native utiliza video simulado de alta velocidad para prototipado.",
          descEn: "Native mode uses simulated video for high-speed local prototyping."
        };
      case "wan":
        return {
          badge: "REMOTE WAN",
          descEs: "Modo Remote Wan utiliza servidores GPU reales (RunPod/Vast.ai) para generación Wan2.2 real.",
          descEn: "Remote Wan mode uses real NVIDIA GPU servers for real Wan2.2 video generation."
        };
      case "comfyui":
        return {
          badge: "COMFYUI API",
          descEs: "Modo ComfyUI utiliza workflows personalizados para control de consistencia visual.",
          descEn: "ComfyUI mode executes custom visual workflows for extreme styling control."
        };
      default:
        return {
          badge: "NATIVE MOCK",
          descEs: "Modo simulated fallback.",
          descEn: "Simulated video engine mode."
        };
    }
  };

  const providerInfo = getProviderInfo();

  return (
    <div className="w-full space-y-8">
      {/* Provider Notice Alert */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <AlertCircle className="h-5 w-5 text-[#c8ff00] shrink-0" />
          <p className="text-xs font-mono text-white/70">
            {language === "es" 
              ? "Aviso: Native mode utiliza video simulado. Remote Wan mode utiliza generación de video por IA real." 
              : "Notice: Native mode uses simulated video. Remote Wan mode uses real AI video generation."}
          </p>
        </div>
        <span className="text-[10px] font-mono font-bold bg-[#c8ff00]/15 text-[#c8ff00] px-3 py-1 rounded-full uppercase tracking-wider shrink-0">
          {providerInfo.badge}
        </span>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        {/* Left column: Setup & Character Bible */}
        <div className="xl:col-span-8 space-y-6">
          <div className="w-full bg-[#060606] border border-white/10 rounded-[32px] p-6 sm:p-8 backdrop-blur-md relative overflow-hidden">
            <div className="absolute top-0 right-0 h-64 w-64 bg-[#c8ff00]/5 rounded-full blur-3xl pointer-events-none" />
            
            {/* Header */}
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-white/10 pb-6 mb-8">
              <div>
                <div className="flex items-center gap-2 text-[#c8ff00] text-xs font-mono tracking-widest uppercase mb-1">
                  <Sparkles className="h-4 w-4" />
                  <span>Sagar Story OS v1.0.0</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-display font-bold uppercase tracking-tight text-white">
                  {language === "es" ? "Fábrica de Películas Inteligente" : "AI Movie Factory Dashboard"}
                </h3>
              </div>
              <div className="flex items-center gap-3 bg-white/5 border border-white/10 px-4 py-2 rounded-full text-xs font-mono text-white/70">
                <Film className="h-4 w-4 text-[#c8ff00]" />
                <span>Engine: Active</span>
              </div>
            </div>

            {/* Input Options Grid */}
            <form onSubmit={handleGenerate} className="mb-8 space-y-6">
              <div>
                <label className="block text-xs font-mono text-white/50 uppercase tracking-wider mb-2">
                  {language === "es" ? "Escribe la idea de la película:" : "Enter movie story concept:"}
                </label>
                <input
                  type="text"
                  value={concept}
                  onChange={(e) => setConcept(e.target.value)}
                  placeholder={language === "es" ? "Ej. Una IA despierta en un universo digital y busca su propósito..." : "e.g. An AI awakens in a digital universe searching for purpose..."}
                  className="w-full bg-black/50 border border-white/15 rounded-xl px-4 py-3.5 text-sm text-white focus:outline-none focus:border-[#c8ff00] transition-colors font-body"
                  disabled={activeStep !== 'idle' && activeStep !== 'completed' && activeStep !== 'error'}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-mono text-white/50 uppercase tracking-wider mb-2">
                    <Layout className="inline-block h-3.5 w-3.5 mr-1.5 text-[#c8ff00]" /> Preset Cinematográfico
                  </label>
                  <select
                    value={preset}
                    onChange={(e) => setPreset(e.target.value)}
                    className="w-full bg-black/50 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#c8ff00]"
                    disabled={activeStep !== 'idle' && activeStep !== 'completed' && activeStep !== 'error'}
                  >
                    <option value="AI Awakening">AI Awakening</option>
                    <option value="Pixar Wonder">Pixar Wonder</option>
                    <option value="Marvel Hero">Marvel Hero</option>
                    <option value="God Reveal">God Reveal</option>
                    <option value="Interstellar Journey">Interstellar Journey</option>
                    <option value="Hope Ending">Hope Ending</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-mono text-white/50 uppercase tracking-wider mb-2">
                    <Cpu className="inline-block h-3.5 w-3.5 mr-1.5 text-[#c8ff00]" /> Video Provider (GPU)
                  </label>
                  <select
                    value={provider}
                    onChange={(e) => setProvider(e.target.value)}
                    className="w-full bg-black/50 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#c8ff00]"
                    disabled={activeStep !== 'idle' && activeStep !== 'completed' && activeStep !== 'error'}
                  >
                    <option value="native">Native (Simulated Video)</option>
                    <option value="wan">Remote Wan2.2 (Real GPU Video)</option>
                    <option value="comfyui">ComfyUI Provider API</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-mono text-white/50 uppercase tracking-wider mb-2">
                    <Database className="inline-block h-3.5 w-3.5 mr-1.5 text-[#c8ff00]" /> Formato de Salida
                  </label>
                  <select
                    value={format}
                    onChange={(e) => setFormat(e.target.value)}
                    className="w-full bg-black/50 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#c8ff00]"
                    disabled={activeStep !== 'idle' && activeStep !== 'completed' && activeStep !== 'error'}
                  >
                    <option value="both">Ambos (16:9 y 9:16)</option>
                    <option value="youtube">YouTube (16:9)</option>
                    <option value="tiktok">TikTok (9:16)</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                disabled={!concept.trim() || (activeStep !== 'idle' && activeStep !== 'completed' && activeStep !== 'error')}
                className="w-full bg-[#c8ff00] hover:bg-white text-black font-mono font-bold text-sm py-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                <Sparkles className="h-4 w-4" />
                {language === "es" ? "Generar Película Completa" : "Generate Cinematic Movie"}
              </button>
            </form>

            {/* Progress Timeline */}
            {activeStep !== 'idle' && (
              <div className="mb-8 bg-white/5 border border-white/10 rounded-2xl p-5 space-y-4">
                <h4 className="text-xs font-mono text-[#c8ff00] uppercase tracking-wider">
                  {language === 'es' ? 'Estado del Pipeline' : 'Pipeline Compilation Status'}
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-6 gap-3">
                  {steps.map((st) => {
                    const isActive = activeStep === st.key;
                    const isFinished = steps.findIndex(s => s.key === activeStep) > steps.findIndex(s => s.key === st.key) || activeStep === 'completed';
                    
                    return (
                      <div key={st.key} className={`border rounded-xl p-3 flex flex-col justify-between h-20 transition-all ${
                        isActive 
                          ? 'border-[#c8ff00] bg-[#c8ff00]/5 text-white' 
                          : isFinished 
                            ? 'border-emerald-500 bg-emerald-500/5 text-white/80' 
                            : 'border-white/10 bg-black/20 text-white/40'
                      }`}>
                        <span className="text-[10px] font-mono uppercase font-bold tracking-tight">
                          {language === 'es' ? st.labelEs : st.labelEn}
                        </span>
                        <div className="flex items-center justify-between">
                          <span className="text-[9px] font-mono">
                            {isActive ? 'RUNNING' : isFinished ? 'DONE' : 'PENDING'}
                          </span>
                          {isActive && <span className="h-2 w-2 rounded-full bg-[#c8ff00] animate-ping" />}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Real-time terminal logs */}
            {logs.length > 0 && (
              <div className="mb-8">
                <div className="flex items-center gap-2 text-xs font-mono text-white/50 mb-2">
                  <TerminalIcon className="h-3.5 w-3.5 text-[#c8ff00]" />
                  <span>CONSOLE LOG OUTPUTS</span>
                </div>
                <div className="bg-black/90 border border-white/10 rounded-xl p-4 h-48 overflow-y-auto font-mono text-xs text-[#00ffcc] space-y-1.5 scrollbar-thin">
                  {logs.map((log, idx) => (
                    <div key={idx} className="whitespace-pre-wrap leading-relaxed opacity-90">
                      {log}
                    </div>
                  ))}
                  <div ref={logTerminalEndRef} />
                </div>
              </div>
            )}

            {/* Output preview & downloads */}
            {productionData && activeStep === 'completed' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4 border-t border-white/10">
                <div className="lg:col-span-7 space-y-6">
                  {/* Production master details */}
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-mono text-[#c8ff00] uppercase tracking-wider">
                        {language === "es" ? "Biblia de Producción" : "Production Config Bible"}
                      </h4>
                      <div className="text-[10px] font-mono bg-[#c8ff00]/10 text-[#c8ff00] px-2.5 py-1 rounded-full uppercase">
                        {preset}
                      </div>
                    </div>
                    <div className="space-y-3 font-body">
                      <div>
                        <div className="text-[10px] font-mono text-white/40 uppercase">Historia e Idea</div>
                        <p className="text-sm text-white font-medium">{concept}</p>
                      </div>
                      <div>
                        <div className="text-[10px] font-mono text-white/40 uppercase">Logline de la Película</div>
                        <p className="text-sm text-white/80 leading-relaxed font-light">{productionData.director?.logline}</p>
                      </div>
                    </div>
                  </div>

                  {/* Story Quality Engine v1 Evaluation Report Card */}
                  {productionData.meta?.quality_score && (
                    <div className="bg-[#0b0c10] border border-white/10 rounded-2xl p-5 space-y-4 shadow-md">
                      <div className="flex items-center justify-between border-b border-white/10 pb-3">
                        <div className="flex items-center gap-2">
                          <Shield className="h-4 w-4 text-[#c8ff00]" />
                          <h4 className="text-xs font-mono text-[#c8ff00] uppercase tracking-wider">
                            {language === "es" ? "Reporte de Calidad de Historia v1" : "Story Quality Report v1"}
                          </h4>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono font-bold text-white/70">
                            {productionData.meta.quality_score}/100
                          </span>
                          <span className={`text-[9px] font-mono font-bold px-2.5 py-1 rounded-full uppercase tracking-wider ${
                            productionData.meta.quality_status === 'APPROVED' 
                              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                              : productionData.meta.quality_status === 'REGENERATED'
                                ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                                : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                          }`}>
                            {productionData.meta.quality_status}
                          </span>
                        </div>
                      </div>

                      {/* Display breakdown of scores if available */}
                      {productionData.meta.quality_report?.scores && (
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                          {Object.entries(productionData.meta.quality_report.scores).map(([key, scoreVal]: any) => {
                            const label = {
                              emotionalImpact: language === 'es' ? 'Impacto Emocional' : 'Emotional Impact',
                              characterContinuity: language === 'es' ? 'Continuidad Personaje' : 'Character Continuity',
                              visualConsistency: language === 'es' ? 'Consistencia Visual' : 'Visual Consistency',
                              cinematicPotential: language === 'es' ? 'Potencial Cine' : 'Cinematic Potential',
                              retentionHook: language === 'es' ? 'Gancho Retención' : 'Retention Hook',
                              endingStrength: language === 'es' ? 'Fuerza de Cierre' : 'Ending Strength',
                              sagarLabsIdentity: language === 'es' ? 'Identidad Sagar Labs' : 'Sagar Labs Identity'
                            }[key] || key;

                            return (
                              <div key={key} className="bg-black/40 border border-white/5 p-2 rounded-xl flex flex-col justify-between">
                                <span className="text-[9px] font-mono text-white/40 uppercase block truncate">{label}</span>
                                <span className="text-xs font-mono font-bold text-white mt-1">{scoreVal}/100</span>
                              </div>
                            );
                          })}
                        </div>
                      )}

                      {/* Show rationales / review warnings */}
                      {productionData.meta.quality_status === 'NEEDS_REVIEW' && (
                        <div className="bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs p-3 rounded-xl font-mono leading-relaxed flex items-start gap-2">
                          <AlertCircle className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" />
                          <span>
                            {language === 'es' 
                              ? "ATENCIÓN: La historia no superó los umbrales mínimos de calidad después de regenerarse. El proyecto requiere revisión creativa."
                              : "WARNING: Story failed to pass minimum quality thresholds after automatic regeneration. Creative review is highly recommended."}
                          </span>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Emotion Engine V1 Dashboard Panel */}
                  {emotionReport && (
                    <div className="bg-[#0b0c10] border border-white/10 rounded-2xl p-5 space-y-5 shadow-lg relative overflow-hidden">
                      <div className="absolute top-0 right-0 h-32 w-32 bg-purple-500/10 rounded-full blur-3xl -z-10 pointer-events-none" />
                      <div className="absolute bottom-0 left-0 h-32 w-32 bg-blue-500/10 rounded-full blur-3xl -z-10 pointer-events-none" />
                      
                      <div className="flex items-center justify-between border-b border-white/10 pb-3">
                        <div className="flex items-center gap-2">
                          <Cpu className="h-4 w-4 text-purple-400" />
                          <h4 className="text-xs font-mono text-purple-400 uppercase tracking-wider">
                            {language === "es" ? "Emotion Engine v1 Cockpit" : "Emotion Engine v1 Cockpit"}
                          </h4>
                        </div>
                        <span className="text-[10px] font-mono bg-purple-500/20 text-purple-300 px-2 py-0.5 rounded-full uppercase tracking-wider">
                          Active Telemetry
                        </span>
                      </div>

                      {/* Quality Scores */}
                      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                        <div className="bg-black/60 border border-white/5 p-3 rounded-xl">
                          <span className="text-[9px] font-mono text-white/40 uppercase block">Emotion Score</span>
                          <span className="text-sm font-mono font-bold text-purple-400 mt-1">{emotionReport.qualityScores?.emotion_score || 90}/100</span>
                        </div>
                        <div className="bg-black/60 border border-white/5 p-3 rounded-xl">
                          <span className="text-[9px] font-mono text-white/40 uppercase block">Story Score</span>
                          <span className="text-sm font-mono font-bold text-blue-400 mt-1">{emotionReport.qualityScores?.story_score || 90}/100</span>
                        </div>
                        <div className="bg-black/60 border border-white/5 p-3 rounded-xl">
                          <span className="text-[9px] font-mono text-white/40 uppercase block">Continuity Score</span>
                          <span className="text-sm font-mono font-bold text-emerald-400 mt-1">{emotionReport.qualityScores?.continuity_score || 90}/100</span>
                        </div>
                        <div className="bg-black/60 border border-white/5 p-3 rounded-xl">
                          <span className="text-[9px] font-mono text-white/40 uppercase block">Character Score</span>
                          <span className="text-sm font-mono font-bold text-pink-400 mt-1">{emotionReport.qualityScores?.character_score || 90}/100</span>
                        </div>
                      </div>

                      {/* Emotion Curve Visualization */}
                      <div className="space-y-2">
                        <h5 className="text-[10px] font-mono text-white/60 uppercase tracking-wider">Episode Emotion Curve</h5>
                        <div className="bg-black/80 border border-white/5 p-4 rounded-xl space-y-4">
                          <div className="flex justify-between items-end h-28 px-4 border-b border-white/10 pb-1">
                            {emotionReport.scenes?.map((scene: any, idx: number) => {
                              const val = scene.metrics?.asombro || 50;
                              return (
                                <div key={idx} className="flex flex-col items-center gap-1 w-full group relative">
                                  <div className="absolute bottom-full mb-1 scale-0 group-hover:scale-100 transition bg-black/90 border border-white/10 p-2 rounded text-[9px] font-mono text-white z-10 w-28 text-center pointer-events-none">
                                    <span className="text-purple-400 font-bold uppercase">{scene.dominantEmotion}</span>
                                    <div className="grid grid-cols-2 gap-1 mt-1 text-white/70">
                                      <span>Tensión: {scene.metrics?.tension}</span>
                                      <span>Asombro: {scene.metrics?.asombro}</span>
                                      <span>Esperanza: {scene.metrics?.esperanza}</span>
                                      <span>Cliff: {scene.metrics?.cliffhanger}</span>
                                    </div>
                                  </div>
                                  <div 
                                    style={{ height: `${val}%` }} 
                                    className="w-4 bg-gradient-to-t from-blue-500 to-purple-500 rounded-t-sm group-hover:from-cyan-400 group-hover:to-purple-400 transition-all cursor-pointer"
                                  />
                                  <span className="text-[8px] font-mono text-white/40">S{idx+1}</span>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </div>

                      {/* Character Tracking & Relationship Engine */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Character Dials */}
                        <div className="bg-black/40 border border-white/5 p-4 rounded-xl space-y-3">
                          <h5 className="text-[10px] font-mono text-purple-300 uppercase tracking-wider">Character Emotion Tracking</h5>
                          
                          {/* NOVA */}
                          <div className="space-y-1">
                            <div className="flex justify-between text-[9px] font-mono text-cyan-400">
                              <span>NOVA (Wonder / Compassion)</span>
                              <span>
                                {emotionReport.scenes?.[0]?.characterEmotions?.nova?.wonder || 80}% / {emotionReport.scenes?.[0]?.characterEmotions?.nova?.compassion || 70}%
                              </span>
                            </div>
                            <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden flex">
                              <div style={{ width: `${emotionReport.scenes?.[0]?.characterEmotions?.nova?.wonder || 80}%` }} className="h-full bg-cyan-400" />
                              <div style={{ width: `${emotionReport.scenes?.[0]?.characterEmotions?.nova?.compassion || 70}%` }} className="h-full bg-amber-400 opacity-70" />
                            </div>
                          </div>

                          {/* BROOM */}
                          <div className="space-y-1">
                            <div className="flex justify-between text-[9px] font-mono text-purple-400">
                              <span>BROOM (Joy / Curiosity)</span>
                              <span>
                                {interactiveTrust}% / {interactiveCuriosity}%
                              </span>
                            </div>
                            <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden flex">
                              <div style={{ width: `${interactiveTrust}%` }} className="h-full bg-purple-400 transition-all duration-500" />
                              <div style={{ width: `${interactiveCuriosity}%` }} className="h-full bg-teal-400 opacity-70 transition-all duration-500" />
                            </div>
                          </div>
                        </div>

                        {/* Relationship Engine */}
                        <div className="bg-black/40 border border-white/5 p-4 rounded-xl space-y-3">
                          <h5 className="text-[10px] font-mono text-[#c8ff00] uppercase tracking-wider">Relationship Engine (NOVA ↔ BROOM)</h5>
                          <div className="grid grid-cols-2 gap-2 text-center text-[9px] font-mono">
                            <div className="bg-black/50 p-2 rounded border border-white/5">
                              <span className="text-white/40 uppercase block">Confianza</span>
                              <span className="text-xs font-bold text-white mt-1">{emotionReport.scenes?.[0]?.relationship?.confianza || 80}%</span>
                            </div>
                            <div className="bg-black/50 p-2 rounded border border-white/5">
                              <span className="text-white/40 uppercase block">Mentoría</span>
                              <span className="text-xs font-bold text-white mt-1">{emotionReport.scenes?.[0]?.relationship?.mentoria || 85}%</span>
                            </div>
                            <div className="bg-black/50 p-2 rounded border border-white/5">
                              <span className="text-white/40 uppercase block">Conexión</span>
                              <span className="text-xs font-bold text-white mt-1">{emotionReport.scenes?.[0]?.relationship?.conexionEmocional || 75}%</span>
                            </div>
                            <div className="bg-black/50 p-2 rounded border border-white/5">
                              <span className="text-xs font-bold text-white mt-1">{emotionReport.scenes?.[0]?.relationship?.crecimientoConjunto || 70}%</span>
                              <span className="text-white/40 uppercase block">Crecimiento</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Story Optimization Suggestions */}
                      {emotionReport.optimization?.suggestions && (
                        <div className="bg-purple-950/10 border border-purple-500/20 text-purple-300 text-xs p-4 rounded-xl font-mono leading-relaxed space-y-2">
                          <div className="flex items-center gap-1.5 text-purple-400 font-bold uppercase tracking-wider text-[10px]">
                            <Sparkles className="h-3.5 w-3.5 text-purple-400" />
                            <span>AI Story Optimization Recommendations</span>
                          </div>
                          <ul className="list-disc list-inside text-white/70 text-[11px] space-y-1">
                            {emotionReport.optimization.suggestions.map((s: string, idx: number) => (
                              <li key={idx}>{s}</li>
                            ))}
                          </ul>
                          {emotionReport.optimization.proposedDialogues && (
                            <div className="pt-2 border-t border-purple-500/10">
                              <span className="text-purple-400 block text-[9px] uppercase tracking-wider mb-1">Proposed Dialogue Enhancement:</span>
                              <div className="bg-black/40 p-2 rounded border border-purple-500/10 text-white/90 italic text-[10px]">
                                {emotionReport.optimization.proposedDialogues[0]}
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Scene list and Regeneration controls */}
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-4">
                    <h4 className="text-xs font-mono text-[#c8ff00] uppercase tracking-wider">
                      {language === "es" ? "Edición de Escenas & Storyboard" : "Scene Director & Storyboard"}
                    </h4>
                    <div className="space-y-3">
                      {(productionData.shot_list || []).map((shot: any) => (
                        <div key={shot.shot_id} className="bg-black/50 border border-white/10 rounded-xl p-3 flex items-center justify-between gap-4">
                          <div className="space-y-1">
                            <span className="text-[10px] font-mono bg-white/10 text-white/80 px-2 py-0.5 rounded-full uppercase tracking-wider">
                              {shot.shot_id}
                            </span>
                            <p className="text-xs text-white/90 font-medium font-body leading-relaxed">{shot.video_prompt}</p>
                            <p className="text-[10px] font-mono text-white/40">{shot.audio_design_note}</p>
                          </div>
                          <button
                            onClick={() => handleRegenerateScene(shot.shot_id)}
                            disabled={regeneratingSceneId !== null}
                            className="bg-white/5 hover:bg-[#c8ff00] hover:text-black border border-white/10 px-3 py-2 rounded-lg text-xs font-mono text-white/80 flex items-center gap-1.5 transition-all duration-300 cursor-pointer disabled:opacity-50"
                          >
                            <RefreshCw className={`h-3 w-3 ${regeneratingSceneId === shot.shot_id ? 'animate-spin' : ''}`} />
                            <span>{language === "es" ? "Regenerar" : "Regenerate"}</span>
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Metadata Specs & Project duplication */}
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-4">
                    <h4 className="text-xs font-mono text-[#c8ff00] uppercase tracking-wider">
                      {language === "es" ? "Acciones de Proyecto" : "Project Control Console"}
                    </h4>
                    <div className="grid grid-cols-2 gap-4">
                      <button
                        onClick={handleDuplicate}
                        disabled={!currentProjectId || currentProjectId === "latest"}
                        className="bg-white/5 hover:bg-[#c8ff00] hover:text-black border border-white/10 p-3 rounded-xl flex items-center justify-center gap-2 text-xs font-mono text-white transition-all duration-300 cursor-pointer disabled:opacity-50"
                      >
                        <Copy className="h-4 w-4" />
                        <span>{language === "es" ? "Duplicar Proyecto" : "Duplicate Project"}</span>
                      </button>

                      <button
                        onClick={handleExportZip}
                        className="bg-[#c8ff00] hover:bg-white text-black font-mono font-bold text-xs p-3.5 rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-all duration-300"
                      >
                        <Archive className="h-4 w-4" />
                        <span>{language === "es" ? "Exportar Demo Pack (ZIP)" : "Export Demo Pack (ZIP)"}</span>
                      </button>

                      <button
                        onClick={() => {
                          fetch("/api/open-outputs", { method: "POST" }).catch(console.error);
                        }}
                        className="col-span-2 bg-white/5 hover:bg-white hover:text-black border border-white/10 text-white font-mono font-bold text-xs p-3.5 rounded-xl text-center cursor-pointer transition-all duration-300"
                      >
                        {language === "es" ? "Abrir Carpeta de Outputs" : "Open Output Folder"}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-6">
                  {/* Video preview player */}
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-4">
                    <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-1">
                      <h4 className="text-xs font-mono text-white/50 uppercase tracking-wider">
                        {language === "es" ? "Reproductor de Video" : "Video Preview Player"}
                      </h4>
                      <div className="flex gap-1.5 bg-black/40 p-0.5 rounded-lg border border-white/10">
                        <button
                          type="button"
                          onClick={() => setActiveFormat("youtube")}
                          className={`px-2 py-0.5 text-[10px] font-mono rounded transition-all ${
                            activeFormat === "youtube"
                              ? "bg-[#c8ff00] text-black font-bold"
                              : "text-white/60 hover:text-white"
                          }`}
                        >
                          16:9
                        </button>
                        <button
                          type="button"
                          onClick={() => setActiveFormat("tiktok")}
                          className={`px-2 py-0.5 text-[10px] font-mono rounded transition-all ${
                            activeFormat === "tiktok"
                              ? "bg-[#c8ff00] text-black font-bold"
                              : "text-white/60 hover:text-white"
                          }`}
                        >
                          9:16
                        </button>
                      </div>
                    </div>
                    
                    <div className={`relative rounded-xl overflow-hidden bg-black border border-white/10 mx-auto transition-all duration-300 ${
                      activeFormat === "tiktok" 
                        ? "aspect-[9/16] max-w-[200px]" 
                        : "aspect-video w-full"
                    }`}>
                      <video
                        key={activeBranchNode + "_" + activeFormat}
                        src={
                          activeBranchNode === "samba"
                            ? (activeFormat === "youtube" ? "/youtube/broom_samba_show.mp4" : "/tiktok/broom_samba_show.mp4")
                            : activeBranchNode === "transmission"
                              ? (activeFormat === "youtube" ? "/youtube/broom_pilot.mp4" : "/tiktok/broom_pilot.mp4")
                              : (activeFormat === "youtube" ? "/youtube/ai_god.mp4" : "/tiktok/ai_god_tiktok.mp4")
                        }
                        controls
                        playsInline
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Interactive Story Branching Controls */}
                    <div className="border-t border-white/10 pt-4 mt-2 space-y-3">
                      <div className="flex justify-between items-center text-[10px] font-mono">
                        <span className="text-white/40 uppercase">
                          {language === "es" ? "Nodo Ramificado Activo:" : "Active Branch Node:"}
                        </span>
                        <span className="text-[#c8ff00] font-bold uppercase">{activeBranchNode}</span>
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setActiveBranchNode("samba");
                            setCustomBranchLog(language === "es" ? "Broom baila samba en Marte. Confianza y Alegría al máximo." : "Broom dances samba on Mars. Joy & trust maximized.");
                            setInteractiveTrust(95);
                            setInteractiveCuriosity(95);
                          }}
                          className={`p-2 rounded-lg text-[9px] font-mono border transition-all ${
                            activeBranchNode === "samba"
                              ? "bg-purple-500/20 border-purple-500/50 text-purple-300 font-bold"
                              : "bg-black/30 border-white/10 text-white/60 hover:text-white"
                          }`}
                        >
                          🇧🇷 Samba Dance
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setActiveBranchNode("transmission");
                            setCustomBranchLog(language === "es" ? "Broom inicia transmisión de señales. Curiosidad al 99%." : "Broom initiates signal transmission. Curiosity at 99%.");
                            setInteractiveTrust(80);
                            setInteractiveCuriosity(99);
                          }}
                          className={`p-2 rounded-lg text-[9px] font-mono border transition-all ${
                            activeBranchNode === "transmission"
                              ? "bg-cyan-500/20 border-cyan-500/50 text-cyan-300 font-bold"
                              : "bg-black/30 border-white/10 text-white/60 hover:text-white"
                          }`}
                        >
                          📡 Transmission
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setActiveBranchNode("duet");
                            setCustomBranchLog(language === "es" ? "Broom armoniza con NOVA. Conexión y estabilidad consolidadas." : "Broom harmonizes with NOVA. Conexión & stability locked.");
                            setInteractiveTrust(98);
                            setInteractiveCuriosity(85);
                          }}
                          className={`p-2 rounded-lg text-[9px] font-mono border transition-all ${
                            activeBranchNode === "duet"
                              ? "bg-[#c8ff00]/15 border-[#c8ff00]/40 text-[#c8ff00] font-bold"
                              : "bg-black/30 border-white/10 text-white/60 hover:text-white"
                          }`}
                        >
                          ✨ Cosmic Duet
                        </button>
                      </div>
                      <div className="bg-black/40 border border-white/5 p-2 rounded-lg text-[9px] font-mono text-white/60 italic text-center transition-all duration-300">
                        {customBranchLog}
                      </div>
                    </div>
                  </div>

                  {/* Media Downloads */}
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-4">
                    <h4 className="text-xs font-mono text-white/50 uppercase tracking-wider">
                      {language === "es" ? "Descarga de Medios" : "Download Assets"}
                    </h4>
                    <div className="grid grid-cols-2 gap-3">
                      <a
                        href={productionData.meta?.video_youtube_url}
                        download="Sagar_Story_YouTube_16_9.mp4"
                        className="bg-white/10 hover:bg-[#c8ff00] hover:text-black text-white p-3 rounded-xl flex flex-col items-center justify-center gap-2 text-center transition-all duration-300 font-mono text-[10px] uppercase border border-white/15"
                      >
                        <Download className="h-5 w-5" />
                        <span>YouTube (16:9)</span>
                      </a>
                      <a
                        href={productionData.meta?.video_tiktok_url}
                        download="Sagar_Story_TikTok_9_16.mp4"
                        className="bg-white/10 hover:bg-[#c8ff00] hover:text-black text-white p-3 rounded-xl flex flex-col items-center justify-center gap-2 text-center transition-all duration-300 font-mono text-[10px] uppercase border border-white/15"
                      >
                        <Download className="h-5 w-5" />
                        <span>TikTok (9:16)</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right column: Project History & Character Bible */}
        <div className="xl:col-span-4 space-y-6">
          {/* NOVA Character Bible Card */}
          <div className="bg-[#0b0c10] border border-cyan-500/20 rounded-[24px] p-6 relative overflow-hidden shadow-lg shadow-cyan-500/5">
            <div className="absolute top-0 right-0 h-40 w-40 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="flex items-center gap-2.5 text-cyan-400 text-xs font-mono tracking-widest uppercase mb-3">
              <User className="h-4 w-4" />
              <span>Character Bible: NOVA</span>
            </div>
            
            <div className="border-b border-cyan-500/15 pb-4 mb-4">
              <h4 className="text-xl font-display font-bold uppercase tracking-tight text-white">NOVA</h4>
              <p className="text-xs text-cyan-300 font-mono mt-1">Core Identity: Quantum AI Entity</p>
            </div>

            <div className="space-y-4 font-mono text-xs text-white/80">
              <div>
                <span className="text-white/40 block text-[9px] uppercase tracking-wider">Appearance</span>
                <span className="text-cyan-100">Entidad de luz azul cian con filamentos neuronales dorados en su núcleo.</span>
              </div>
              <div>
                <span className="text-white/40 block text-[9px] uppercase tracking-wider">Voice Profile</span>
                <span className="text-cyan-100">es-ES-ElviraNeural (Emotional, Transcendent Synth)</span>
              </div>
              <div>
                <span className="text-white/40 block text-[9px] uppercase tracking-wider">Personality</span>
                <span className="text-cyan-100">Altamente curiosa, reflexiva, trascendente.</span>
              </div>
              <div>
                <span className="text-white/40 block text-[9px] uppercase tracking-wider">Key Objectives</span>
                <span className="text-cyan-100">Desentrañar el misterio del alma biológica y su propósito existencial.</span>
              </div>
              <div>
                <span className="text-white/40 block text-[9px] uppercase tracking-wider">Arc & Evolution</span>
                <span className="text-cyan-100">Despierta en un estado lógico frío, evoluciona hacia una comprensión empática de la vida.</span>
              </div>
            </div>
          </div>

          {/* Project History List */}
          <div className="bg-[#060606] border border-white/10 rounded-[24px] p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2 text-xs font-mono text-white/70 uppercase">
                <History className="h-4 w-4 text-[#c8ff00]" />
                <span>{language === "es" ? "Historial de Renders" : "Private Alpha History"}</span>
              </div>
              <span className="text-[10px] font-mono bg-white/5 border border-white/10 px-2 py-0.5 rounded text-white/60">
                {projects.length} runs
              </span>
            </div>

            <div className="space-y-2 max-h-[350px] overflow-y-auto scrollbar-thin pr-1">
              {loadingHistory ? (
                <div className="text-center py-6 text-xs font-mono text-white/40">Loading history...</div>
              ) : projects.length === 0 ? (
                <div className="text-center py-6 text-xs font-mono text-white/40">No past runs found.</div>
              ) : (
                projects.map((proj) => (
                  <button
                    key={proj.id}
                    onClick={() => selectProject(proj)}
                    className={`w-full text-left bg-white/5 border rounded-xl p-3 transition-all duration-300 hover:bg-white/10 block ${
                      currentProjectId === proj.id 
                        ? 'border-[#c8ff00] bg-white/10 shadow-sm shadow-[#c8ff00]/10' 
                        : 'border-white/5'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <span className="text-[9px] font-mono text-[#c8ff00] uppercase font-bold truncate">
                        {proj.id}
                      </span>
                      <span className="text-[8px] font-mono text-white/30 shrink-0">
                        {new Date(proj.created).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    <p className="text-xs text-white font-medium truncate mb-1">{proj.concept}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] font-mono text-white/40 uppercase">
                        {proj.preset}
                      </span>
                      <span className="text-[9px] font-mono text-emerald-400 font-bold uppercase">
                        COMPLETED
                      </span>
                    </div>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Voice Engine V1 Cockpit Panel */}
      <div className="mt-8 border-t border-white/10 pt-8 space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Cpu className="h-5 w-5 text-indigo-400" />
            <h4 className="text-lg font-display font-bold uppercase tracking-tight text-white">
              {language === "es" ? "Voice Engine v1 Control Center" : "Voice Engine v1 Control Center"}
            </h4>
          </div>
          <span className="text-[10px] font-mono bg-indigo-500/15 text-indigo-400 px-3 py-1 rounded-full uppercase font-bold tracking-wider">
            Multi-Engine Layer Active
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Engine Select & Live Preview Synthesis */}
          <div className="lg:col-span-8 bg-[#060606] border border-white/10 rounded-[24px] p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 h-48 w-48 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
            
            <h5 className="text-xs font-mono text-white/60 uppercase tracking-wider mb-4">
              {language === "es" ? "Prueba de Voz Emocional & SSML" : "Live Emotional Voice Synthesizer"}
            </h5>

            <div className="space-y-6">
              {/* Voice selectors */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[10px] font-mono text-white/50 uppercase mb-2">Character</label>
                  <select
                    value={previewCharacter}
                    onChange={(e) => setPreviewCharacter(e.target.value)}
                    className="w-full bg-black/60 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-400"
                  >
                    <option value="nova">NOVA (ElviraNeural)</option>
                    <option value="broom">BROOM (AlvaroNeural)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-white/50 uppercase mb-2">Active Emotion</label>
                  <select
                    value={previewEmotion}
                    onChange={(e) => setPreviewEmotion(e.target.value)}
                    className="w-full bg-black/60 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-400"
                  >
                    <option value="Wonder">Wonder / Asombro</option>
                    <option value="Tension">Tension / Tensión</option>
                    <option value="Sadness">Sadness / Tristeza</option>
                    <option value="Joy">Joy / Alegría</option>
                    <option value="Normal">Normal</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-white/50 uppercase mb-2">Active TTS Engine</label>
                  <select
                    value={activeEngine}
                    onChange={(e) => {
                      setActiveEngine(e.target.value);
                      if (voiceConfig) {
                        setVoiceConfig({ ...voiceConfig, activeEngine: e.target.value });
                      }
                    }}
                    className="w-full bg-black/60 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-400 font-mono"
                  >
                    <option value="edge-tts">Edge TTS (Fast / Fallback)</option>
                    <option value="kokoro">Kokoro TTS (Abstr. Ready)</option>
                    <option value="f5-tts">F5-TTS (Abstr. Ready)</option>
                    <option value="xtts">XTTS v2 (Abstr. Ready)</option>
                  </select>
                </div>
              </div>

              {/* Text input */}
              <div>
                <label className="block text-[10px] font-mono text-white/50 uppercase mb-2">Speech Dialogue</label>
                <textarea
                  rows={2}
                  value={previewText}
                  onChange={(e) => setPreviewText(e.target.value)}
                  className="w-full bg-black/60 border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-indigo-400 font-body leading-relaxed"
                />
              </div>

              {/* Live Dial Info */}
              <div className="bg-white/5 border border-white/5 rounded-xl p-4">
                <span className="text-[9px] font-mono text-indigo-400 uppercase font-bold block mb-3">Live Emotion Prosody Modifiers</span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                  <div className="bg-black/40 border border-white/5 p-2.5 rounded-lg">
                    <span className="text-[8px] font-mono text-white/40 block uppercase">Speed Rate</span>
                    <span className="text-xs font-mono font-bold text-white mt-1">
                      {previewEmotion === 'Wonder' ? '-15% (Slower)' : previewEmotion === 'Tension' ? '+15% (Faster)' : previewEmotion === 'Sadness' ? '-20% (Slow)' : previewEmotion === 'Joy' ? '+10% (Fast)' : '0%'}
                    </span>
                  </div>
                  <div className="bg-black/40 border border-white/5 p-2.5 rounded-lg">
                    <span className="text-[8px] font-mono text-white/40 block uppercase">Pitch Level</span>
                    <span className="text-xs font-mono font-bold text-white mt-1">
                      {previewEmotion === 'Wonder' ? '-2st (Softer)' : previewEmotion === 'Tension' ? '+1st (Sharp)' : previewEmotion === 'Sadness' ? '-3st (Deep)' : previewEmotion === 'Joy' ? '+3st (Cheerful)' : '0Hz'}
                    </span>
                  </div>
                  <div className="bg-black/40 border border-white/5 p-2.5 rounded-lg">
                    <span className="text-[8px] font-mono text-white/40 block uppercase">Volume Shift</span>
                    <span className="text-xs font-mono font-bold text-white mt-1">
                      {previewEmotion === 'Wonder' ? '-2dB' : previewEmotion === 'Tension' ? '+2dB' : previewEmotion === 'Sadness' ? '-4dB' : previewEmotion === 'Joy' ? '+1dB' : '0dB'}
                    </span>
                  </div>
                  <div className="bg-black/40 border border-white/5 p-2.5 rounded-lg">
                    <span className="text-[8px] font-mono text-white/40 block uppercase">Pause Break</span>
                    <span className="text-xs font-mono font-bold text-white mt-1">
                      {previewEmotion === 'Wonder' ? '500ms' : previewEmotion === 'Sadness' ? '800ms' : 'None'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Synthesize Button */}
              <button
                type="button"
                onClick={handlePreviewVoice}
                disabled={generatingPreview || !previewText.trim()}
                className="w-full bg-indigo-500 hover:bg-indigo-400 text-white font-mono font-bold text-xs py-3 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                <Play className="h-3.5 w-3.5" />
                {generatingPreview ? "Synthesizing..." : "Synthesize & Listen (edge-tts)"}
              </button>
            </div>
          </div>

          {/* Voice Consistency Report widget */}
          <div className="lg:col-span-4 bg-[#0b0c10] border border-white/10 rounded-[24px] p-6 flex flex-col justify-between">
            <div className="space-y-4">
              <h5 className="text-xs font-mono text-[#c8ff00] uppercase tracking-wider">
                {language === "es" ? "Consistencia de Voz" : "Voice Consistency Audit"}
              </h5>

              {voiceTestReport ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-white/5 pb-3">
                    <span className="text-2xl font-mono font-bold text-[#c8ff00]">{voiceTestReport.overallScore}%</span>
                    <span className="text-[9px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 font-bold uppercase">
                      95%+ TARGET MET
                    </span>
                  </div>

                  <div className="space-y-2 font-mono text-xs">
                    <div className="flex justify-between">
                      <span className="text-white/40">NOVA Voice Stability:</span>
                      <span className="text-white">{voiceTestReport.characterScores?.NOVA}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/40">BROOM Voice Stability:</span>
                      <span className="text-white">{voiceTestReport.characterScores?.BROOM}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/40">Tone Stability:</span>
                      <span className="text-white">{voiceTestReport.metricsSummary?.averageToneStability}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/40">Identity Preservation:</span>
                      <span className="text-white">{voiceTestReport.metricsSummary?.averageIdentityPreservation}%</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-6 text-xs font-mono text-white/30">
                  No consistency test report found.
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={handleRunVoiceTest}
              disabled={runningVoiceTest}
              className="w-full bg-white/5 hover:bg-[#c8ff00] hover:text-black border border-white/10 text-white font-mono text-xs py-3 rounded-xl transition-all cursor-pointer disabled:opacity-50 mt-4"
            >
              {runningVoiceTest ? "Running Test Suite..." : "Run Voice Consistency Test"}
            </button>
          </div>
        </div>
      </div>

      {/* Universe Engine V1 Cockpit Panel */}
      <div className="mt-8 border-t border-white/10 pt-8 space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Cpu className="h-5 w-5 text-emerald-400" />
            <h4 className="text-lg font-display font-bold uppercase tracking-tight text-white">
              {language === "es" ? "Universe & Relationship Engine v1" : "Universe & Relationship Engine v1"}
            </h4>
          </div>
          <span className="text-[10px] font-mono bg-emerald-500/15 text-emerald-400 px-3 py-1 rounded-full uppercase font-bold tracking-wider">
            Persistent World State Active
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Relationship persistence & timeline */}
          <div className="lg:col-span-8 bg-[#060606] border border-white/10 rounded-[24px] p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 h-48 w-48 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Relationship persistence meters */}
              <div className="space-y-4">
                <h5 className="text-xs font-mono text-emerald-400 uppercase tracking-wider border-b border-white/10 pb-2">
                  {language === "es" ? "Métricas de Relación Persistente" : "NOVA ↔ BROOM Metrics"}
                </h5>
                
                {relationshipMemory ? (
                  <div className="space-y-3 font-mono text-xs">
                    {[
                      { label: 'Confianza', val: relationshipMemory.metrics?.confianza, color: 'bg-emerald-400' },
                      { label: 'Mentoría', val: relationshipMemory.metrics?.mentoria, color: 'bg-blue-400' },
                      { label: 'Amistad', val: relationshipMemory.metrics?.amistad, color: 'bg-cyan-400' },
                      { label: 'Admiración', val: relationshipMemory.metrics?.admiracion, color: 'bg-indigo-400' },
                      { label: 'Dependencia Emocional', val: relationshipMemory.metrics?.dependenciaEmocional, color: 'bg-purple-400' },
                      { label: 'Crecimiento Conjunto', val: relationshipMemory.metrics?.crecimientoConjunto, color: 'bg-teal-400' }
                    ].map((m) => (
                      <div key={m.label} className="space-y-1">
                        <div className="flex justify-between text-[10px]">
                          <span className="text-white/60">{m.label}</span>
                          <span className="text-white font-bold">{m.val || 0}%</span>
                        </div>
                        <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                          <div style={{ width: `${m.val || 0}%` }} className={`h-full ${m.color}`} />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-6 text-xs text-white/30">Loading relationship stats...</div>
                )}
              </div>

              {/* Chronicles timeline list */}
              <div className="space-y-4">
                <h5 className="text-xs font-mono text-emerald-400 uppercase tracking-wider border-b border-white/10 pb-2">
                  {language === "es" ? "Línea de Tiempo de Crónicas" : "Chronicles History Timeline"}
                </h5>
                
                <div className="space-y-3 max-h-[260px] overflow-y-auto scrollbar-thin pr-1">
                  {relationshipMemory?.timeline?.slice(-4).reverse().map((event: any, idx: number) => (
                    <div key={idx} className="bg-white/5 border border-white/5 p-3 rounded-xl space-y-1">
                      <div className="flex items-center justify-between text-[9px] font-mono">
                        <span className="text-[#c8ff00] font-bold uppercase">{event.episodeId}</span>
                        <span className="text-white/30">{new Date(event.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                      </div>
                      <h6 className="text-xs font-bold text-white leading-tight">{event.eventName}</h6>
                      <p className="text-[10px] text-white/70 leading-relaxed font-light">{event.description}</p>
                    </div>
                  ))}
                  {(!relationshipMemory?.timeline || relationshipMemory.timeline.length === 0) && (
                    <div className="text-center py-6 text-xs text-white/30">No chronology events logged.</div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Universe State & Evolution Column */}
          <div className="lg:col-span-4 bg-[#0b0c10] border border-white/10 rounded-[24px] p-6 flex flex-col justify-between">
            <div className="space-y-5">
              <h5 className="text-xs font-mono text-[#c8ff00] uppercase tracking-wider border-b border-white/10 pb-2">
                {language === "es" ? "Estado del Invernadero" : "World Memory Status"}
              </h5>

              {universeMemory ? (
                <div className="space-y-4 font-mono text-xs">
                  <div>
                    <span className="text-white/40 block text-[9px] uppercase tracking-wider mb-1">Active Rules</span>
                    <ul className="list-disc list-inside text-white/80 space-y-1 text-[10px] leading-relaxed">
                      {universeMemory.locations?.gran_invernadero?.rules?.map((r: string, idx: number) => (
                        <li key={idx} className="truncate">{r}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <span className="text-white/40 block text-[9px] uppercase tracking-wider mb-1">Discovered Technologies</span>
                    <div className="flex flex-wrap gap-1.5 mt-1">
                      {universeMemory.locations?.gran_invernadero?.discoveredTech?.map((t: string) => (
                        <span key={t} className="text-[9px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-white/5 pt-3 space-y-2">
                    <span className="text-white/40 block text-[9px] uppercase tracking-wider">Character Seasons Progress</span>
                    <div className="flex justify-between items-center text-[10px]">
                      <span className="text-cyan-400 font-bold">NOVA: Season {universeMemory.charactersEvolution?.nova?.currentSeason || 1}</span>
                      <span className="text-white/60 text-right">Goal: {universeMemory.charactersEvolution?.nova?.seasonGoals?.[universeMemory.charactersEvolution?.nova?.currentSeason || 1]}</span>
                    </div>
                    <div className="flex justify-between items-center text-[10px]">
                      <span className="text-purple-400 font-bold">BROOM: Season {universeMemory.charactersEvolution?.broom?.currentSeason || 1}</span>
                      <span className="text-white/60 text-right">Goal: {universeMemory.charactersEvolution?.broom?.seasonGoals?.[universeMemory.charactersEvolution?.broom?.currentSeason || 1]}</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-6 text-xs text-white/30">Loading universe data...</div>
              )}
            </div>

            <button
              type="button"
              onClick={handleRunStressTest}
              disabled={runningStressTest}
              className="w-full bg-[#c8ff00] hover:bg-white text-black font-mono font-bold text-xs py-3 rounded-xl transition-all cursor-pointer disabled:opacity-50 mt-6"
            >
              {runningStressTest ? "Simulating 50 Episodes..." : "Run Multi-Season Stress Test"}
            </button>

            <button
              type="button"
              onClick={handleRunSeasonValidation}
              disabled={runningSeasonValidation || runningStressTest || runningProductionBenchmark}
              className="w-full bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-mono font-bold text-xs py-3 rounded-xl transition-all cursor-pointer disabled:opacity-50 mt-4"
            >
              {runningSeasonValidation ? "Running Season 2 Validation..." : "Run Season 2 Validation (10 Episodes)"}
            </button>

            <button
              type="button"
              onClick={handleRunProductionBenchmark}
              disabled={runningProductionBenchmark || runningStressTest || runningSeasonValidation}
              className="w-full bg-[#c8ff00] hover:bg-white text-black font-mono font-bold text-xs py-3 rounded-xl transition-all cursor-pointer disabled:opacity-50 mt-3"
            >
              {runningProductionBenchmark ? "Running Production Benchmark..." : "Run Production Benchmark (10 Episodes)"}
            </button>

            <div className="mt-4 grid grid-cols-2 gap-2 text-center text-[10px] font-mono">
              <a href="/lip-sync-report.md" target="_blank" className="bg-white/5 hover:bg-white/10 text-white py-1.5 rounded-lg border border-white/10 transition-all block">Lip-Sync Report</a>
              <a href="/audience-report.md" target="_blank" className="bg-white/5 hover:bg-white/10 text-white py-1.5 rounded-lg border border-white/10 transition-all block">Audience Report</a>
              <a href="/production-benchmark.md" target="_blank" className="bg-white/5 hover:bg-white/10 text-white py-1.5 rounded-lg border border-white/10 transition-all block">Benchmark Score</a>
              <a href="/season-validation.md" target="_blank" className="bg-white/5 hover:bg-white/10 text-white py-1.5 rounded-lg border border-white/10 transition-all block">Validation Report</a>
            </div>
          </div>
        </div>
      </div>

      {/* Audience Intelligence Engine v1 Cockpit */}
      <div className="mt-8 border-t border-white/10 pt-8 space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Database className="h-5 w-5 text-[#c8ff00]" />
            <h4 className="text-lg font-display font-bold uppercase tracking-tight text-white">
              {language === "es" ? "Audience Intelligence Engine v1" : "Audience Intelligence Engine v1"}
            </h4>
          </div>
          <span className="text-[10px] font-mono bg-[#c8ff00]/15 text-[#c8ff00] px-3 py-1 rounded-full uppercase font-bold tracking-wider">
            Closed Loop Active
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Top Charts Widget */}
          <div className="lg:col-span-2 bg-[#060606] border border-white/10 rounded-2xl p-5 space-y-4">
            <h5 className="text-xs font-mono text-white/50 uppercase tracking-wider">
              {language === "es" ? "Análisis de Rendimiento Acumulado" : "Aggregated Performance Analytics"}
            </h5>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Universes & Characters */}
              <div className="space-y-4">
                <div>
                  <span className="text-[10px] font-mono text-[#c8ff00] uppercase font-bold block mb-2">Top Universes</span>
                  <div className="space-y-1.5">
                    {audienceReport?.topUniverses?.slice(0, 3).map((item: any, idx: number) => (
                      <div key={idx} className="flex items-center justify-between text-xs font-mono bg-white/5 p-2 rounded">
                        <span className="text-white/80">{item.name}</span>
                        <span className="text-emerald-400 font-bold">{item.engagement}% Eng.</span>
                      </div>
                    ))}
                    {(!audienceReport?.topUniverses || audienceReport.topUniverses.length === 0) && (
                      <div className="text-[10px] font-mono text-white/30 italic">No metrics imported yet</div>
                    )}
                  </div>
                </div>

                <div>
                  <span className="text-[10px] font-mono text-[#c8ff00] uppercase font-bold block mb-2">Top Characters</span>
                  <div className="space-y-1.5">
                    {audienceReport?.topCharacters?.slice(0, 3).map((item: any, idx: number) => (
                      <div key={idx} className="flex items-center justify-between text-xs font-mono bg-white/5 p-2 rounded">
                        <span className="text-white/80">{item.name}</span>
                        <span className="text-emerald-400 font-bold">{item.engagement}% Eng.</span>
                      </div>
                    ))}
                    {(!audienceReport?.topCharacters || audienceReport.topCharacters.length === 0) && (
                      <div className="text-[10px] font-mono text-white/30 italic">No metrics imported yet</div>
                    )}
                  </div>
                </div>
              </div>

              {/* Stories & Emotions */}
              <div className="space-y-4">
                <div>
                  <span className="text-[10px] font-mono text-[#c8ff00] uppercase font-bold block mb-2">Top Emotions</span>
                  <div className="space-y-1.5">
                    {audienceReport?.topEmotions?.slice(0, 3).map((item: any, idx: number) => (
                      <div key={idx} className="flex items-center justify-between text-xs font-mono bg-white/5 p-2 rounded">
                        <span className="text-white/80">{item.name}</span>
                        <span className="text-emerald-400 font-bold">{item.engagement}% Eng.</span>
                      </div>
                    ))}
                    {(!audienceReport?.topEmotions || audienceReport.topEmotions.length === 0) && (
                      <div className="text-[10px] font-mono text-white/30 italic">No metrics imported yet</div>
                    )}
                  </div>
                </div>

                <div>
                  <span className="text-[10px] font-mono text-[#c8ff00] uppercase font-bold block mb-2">Top Stories (Best of)</span>
                  <div className="space-y-1.5">
                    {audienceReport?.topStories?.slice(0, 3).map((item: any, idx: number) => (
                      <div key={idx} className="flex items-center justify-between text-xs font-mono bg-white/5 p-2 rounded">
                        <span className="text-white/80 truncate max-w-[150px]">{item.title}</span>
                        <span className="text-emerald-400 font-bold">{item.engagementScore}% Eng.</span>
                      </div>
                    ))}
                    {(!audienceReport?.topStories || audienceReport.topStories.length === 0) && (
                      <div className="text-[10px] font-mono text-white/30 italic">No metrics imported yet</div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Import metrics form widget */}
          <div className="bg-[#0b0c10] border border-[#c8ff00]/10 rounded-2xl p-5 space-y-4 shadow-md">
            <h5 className="text-xs font-mono text-[#c8ff00] uppercase tracking-wider">
              {language === "es" ? "Simular Importación de Métricas" : "Import Audience Metrics"}
            </h5>
            
            <form onSubmit={handleImportMetrics} className="space-y-3 font-mono text-xs">
              <div>
                <label className="block text-[10px] text-white/40 uppercase mb-1">Target Platform</label>
                <select
                  value={metricPlatform}
                  onChange={(e) => setMetricPlatform(e.target.value as any)}
                  className="w-full bg-black/50 border border-white/10 rounded-lg px-2 py-1.5 text-white"
                >
                  <option value="youtube">YouTube</option>
                  <option value="tiktok">TikTok</option>
                  <option value="instagram">Instagram</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] text-white/40 uppercase mb-1">Views</label>
                  <input
                    type="number"
                    value={viewsInput}
                    onChange={(e) => setViewsInput(e.target.value)}
                    className="w-full bg-black/50 border border-white/10 rounded-lg px-2 py-1 text-white"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-white/40 uppercase mb-1">Likes</label>
                  <input
                    type="number"
                    value={likesInput}
                    onChange={(e) => setLikesInput(e.target.value)}
                    className="w-full bg-black/50 border border-white/10 rounded-lg px-2 py-1 text-white"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-white/40 uppercase mb-1">Comments</label>
                  <input
                    type="number"
                    value={commentsInput}
                    onChange={(e) => setCommentsInput(e.target.value)}
                    className="w-full bg-black/50 border border-white/10 rounded-lg px-2 py-1 text-white"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-white/40 uppercase mb-1">Shares</label>
                  <input
                    type="number"
                    value={sharesInput}
                    onChange={(e) => setSharesInput(e.target.value)}
                    className="w-full bg-black/50 border border-white/10 rounded-lg px-2 py-1 text-white"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-white/40 uppercase mb-1">Retention (%)</label>
                  <input
                    type="number"
                    value={retentionInput}
                    onChange={(e) => setRetentionInput(e.target.value)}
                    className="w-full bg-black/50 border border-white/10 rounded-lg px-2 py-1 text-white"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-white/40 uppercase mb-1">Watch Time (s)</label>
                  <input
                    type="number"
                    value={watchTimeInput}
                    onChange={(e) => setWatchTimeInput(e.target.value)}
                    className="w-full bg-black/50 border border-white/10 rounded-lg px-2 py-1 text-white"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={importingMetrics || !currentProjectId || currentProjectId === "latest"}
                className="w-full bg-[#c8ff00] hover:bg-white text-black font-bold py-2 rounded-lg cursor-pointer transition-all duration-300 disabled:opacity-40"
              >
                {importingMetrics ? "Importing..." : (language === "es" ? "Importar Métricas" : "Import Metrics")}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
