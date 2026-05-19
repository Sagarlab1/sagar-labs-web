/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Agent } from "./types";

export const SERVICES_DATA = [
  {
    icon: "Layers",
    titleEs: "Síntesis de Materiales Cuánticos",
    titleEn: "Quantum Materials Synthesis",
    descEs: "Diseñamos y predecimos estructuras cristalinas y dicalcogenuros de metales de transición para electrónica superconductora y almacenamiento energético masivo.",
    descEn: "We design and predict crystalline structures and transition metal dichalcogenides for superconducting electronics and massive energy storage.",
    featuresEs: ["Modelado cuántico ab initio", "Predicción de superconductores", "Simulación DFT (Density Functional Theory)"],
    featuresEn: ["Ab initio quantum modeling", "Superconductor predictions", "DFT (Density Functional Theory) simulations"]
  },
  {
    icon: "Zap",
    titleEs: "Ingeniería de Litio Digital",
    titleEn: "Digital Lithium Engineering",
    descEs: "Proporcionamos gemelos digitales de baterías de estado sólido y litio metal. Simulamos la mitigación de dendritas para multiplicar la densidad por ciclo.",
    descEn: "We provide digital twins of solid-state and lithium metal batteries. We simulate dendrite mitigation to multiply density per cycle.",
    featuresEs: ["Simulación electroquímica", "Ecuaciones de Butler-Volmer discretas", "Modelos de falla térmica precoz"],
    featuresEn: ["Electrochemical simulation", "Discrete Butler-Volmer solvers", "Thermal runaway prediction models"]
  },
  {
    icon: "BrainCircuit",
    titleEs: "Investigación en Neuro-Esquizofrenia",
    titleEn: "Schizophrenia Neuro-Research",
    descEs: "Modelos neuronales del procesamiento de la información cortical en esquizofrenia. Caracterización de desconexión funcional por fMRI.",
    descEn: "Neural models of cortical information processing in schizophrenia. Characterization of functional dysconnectivity using fMRI.",
    featuresEs: ["Análisis de coherencia de fMRI", "Bucle de simulación neuromoduladora", "Análisis psicofarmacológico avanzado"],
    featuresEn: ["fMRI coherence analysis", "Neuromodulatory loop simulation", "Advanced psychopharmacological analytic tools"]
  },
  {
    icon: "ExternalLink",
    titleEs: "Construcción Exponencial",
    titleEn: "Exponential Construction",
    descEs: "Planificación de infraestructuras disruptivas. Desarrollamos la física, logística y modelos de escalabilidad de red para megamarcos.",
    descEn: "Planning and scheduling of disruptive infrastructures. We develop the physics, logistics, and network scaling models for macro-frameworks.",
    featuresEs: ["Modelado matemático de ley de potencias", "Estudios logísticos de hiperbucle", "Simulaciones de suministro acoplado"],
    featuresEn: ["Mathematical power-law modeling", "Hyperloop logistics studies", "Coupled supply-chain simulations"]
  }
];

export const RESEARCH_PAPERS = [
  {
    tag: "Neuroscience",
    date: "May 2026",
    titleEs: "Incoherencia Neuro-Fronteriza Desacoplada en Redes Pre-Esquizofrénicas",
    titleEn: "Decoupled Neuro-Frontal Coherence Incoherence in Pre-Schizophrenic Networks",
    authors: "Sagar, J., Albarracín, M., & Mendoza, K.",
    abstractEs: "Un análisis comparativo de la atenuación de conectividad de largo alcance entre el DMN y la red ejecutiva central, mapeado mediante resonancia magnética funcional resuelta en tiempo.",
    abstractEn: "A comparative analysis of long-range connectivity attenuation between the DMN and central executive network, mapped using time-resolved functional magnetic resonance imaging.",
    doi: "doi.org/10.1038/sagar.2026.142"
  },
  {
    tag: "Materials Science",
    date: "Feb 2026",
    titleEs: "Modelación Estocástica de Interfases de Estado Sólido en Pilas de Litio Metálico",
    titleEn: "Stochastic Modeling of Solid-State Interphases in Metallic Lithium Cells",
    authors: "Sagar, J., & Patel, V.",
    abstractEs: "Modelamos matemáticamente la difusión anódica y la formación de dendritas localizadas bajo corrientes interfaciales transitorias a escala nanométrica.",
    abstractEn: "We mathematically model anodic diffusion and localized dendrite formation under transient interfacial currents at the nanometric scale.",
    doi: "doi.org/10.1016/j.ssi.2026.490"
  },
  {
    tag: "Macro-Engineering",
    date: "Nov 2025",
    titleEs: "Leyes de Escala de Potencias Exponenciales en Conduitos de Vacío y Logística Orbital",
    titleEn: "Exponential Power-Law Sizing in Vacuum Conduits and Orbital Logistics",
    authors: "Sagar, J.",
    abstractEs: "Establece los coeficientes críticos que rigen la fricción residual molecular en conductos de transporte magnético y su viabilidad logística orbital autónoma.",
    abstractEn: "Establishes the critical coefficients dictating residual molecular friction in magnetic transport conduits and their autonomous orbital logistic viability.",
    doi: "doi.org/10.1109/exponential.2025.109"
  },
  {
    tag: "Longevity",
    date: "Aug 2025",
    titleEs: "Inducción Coordinada de Sirtuinas y Factores de OSKM en Fibroblastos Senescentes",
    titleEn: "Coordinated Induction of Sirtuins and OSKM Factors in Senescent Fibroblasts",
    authors: "Mendoza, K., & Sagar, J.",
    abstractEs: "Presentamos un marco combinatorio temporal que induce reprogramación parcial sin desdiferenciación masiva u organogénesis de teratomas.",
    abstractEn: "We present a temporal combinatorial framework that induces partial reprogramming without massive dedifferentiation or teratoma organogenesis.",
    doi: "doi.org/10.1016/j.cell.longev.2025.77"
  }
];

export const AGENTS_DATA: Agent[] = [
  {
    id: "orchestrator",
    nameEs: "Oráculo Coordinador Central",
    nameEn: "Central Coordinating Oracle",
    tagEs: "Razonamiento Interdisciplinario",
    tagEn: "Holistic Interdisciplinary Reasoning",
    descriptionEs: "La inteligencia maestra que coordina y sintetiza todos los pilares científicos de Sagar Labs.",
    descriptionEn: "The master intelligence that synthesizes and coordinates all scientific pillars of Sagar Labs.",
    icon: "Shuffle",
    detailsEs: "Entrenado específicamente en la confluencia de la neurobiología computacional, la electroquímica molecular del litio, y la lógica de contradicciones TRIZ.",
    detailsEn: "Calibrated to perform cognitive crossovers between schizophrenia modeling, lithium electrochemical twins, and TRIZ complex engineering heuristics.",
    samplePromptEs: "¿Cómo se relaciona el modelado de litio digital y los materiales raros con la construcción de infraestructuras exponenciales?",
    samplePromptEn: "How do solid-state digital lithium simulations and rare transition dichalcogenides assist in constructing exponential macro infrastructures?"
  },
  {
    id: "schizophrenia",
    nameEs: "Agente de Esquizofrenia",
    nameEn: "Schizophrenia Agent",
    tagEs: "Neurociencia Cognitiva y Biomarcadores",
    tagEn: "Cognitive Neuroscience & Biomarkers",
    descriptionEs: "Experto en modelado de redes Default Mode, procesamiento predictivo, disfunción de receptores NMDA y psicofarmacología.",
    descriptionEn: "Expert in Default Mode Network modeling, predictive coding, NMDA receptor hypofunction, and translational psychopharmacology.",
    icon: "Brain",
    detailsEs: "Este agente ha sido calibrado con los últimos hallazgos en neurobiología computacional de la esquizofrenia. Simula respuestas sobre conectividad transección fMRI, hipótesis dopaminérgica/glutamatérgica de receptores y modelos de inferencia bayesiana en procesamiento predictivo.",
    detailsEn: "This agent is calibrated with the latest paradigms in computational neurobiology of schizophrenia. It analyzes default-network dysconnectivity, NMDA/AMPA hyper-structures, dopamine/glutamate balance, and bayesian predictive-coding mismatch.",
    samplePromptEs: "¿Cuál es la relación entre la desconexión frontal-temporal y la hipótesis de hipofunción del receptor NMDA en la esquizofrenia?",
    samplePromptEn: "What is the relationship between fronto-temporal dysconnectivity and the NMDA receptor hypofunction hypothesis in schizophrenia?"
  },
  {
    id: "longevity",
    nameEs: "Agente de Longevidad",
    nameEn: "Longevity Agent",
    tagEs: "Senescencia Celular y Epigenética",
    tagEn: "Cellular Senescence & Epigenetics",
    descriptionEs: "Analiza rutas sirtuínas, mitigación de telómeros, factores Yamanaka, senólisis guiada y relojes de metilación de metilo.",
    descriptionEn: "Analyzes sirtuin pathways, telometric attrition, Yamanaka factor dynamics, senolytics, and Horvath methylation clocks.",
    icon: "Heart",
    detailsEs: "Especializado en la física de sistemas biológicos resilientes y epigenoma. Explora las interacciones complejas de autofagia estimuladas por rapamicina, activación de sirtuinas por precursores de NAD, y remoción experimental de células senescentes.",
    detailsEn: "Specialized in cellular longevity mechanics and biological age reversal. Dive deep into autophagy signaling, NAD boosters, senolytic intervention strategies, and partial epigenetic reprogramming (OSKM).",
    samplePromptEs: "Explica el protocolo molecular para inducir rejuvenecimiento epigenético parcial en células animales sin causar desdiferenciación tumoral.",
    samplePromptEn: "Explain the molecular protocol to induce partial epigenetic rejuvenation in mammalian cells without causing tumorigenic dedifferentiation."
  },
  {
    id: "deep_research",
    nameEs: "Investigación Profunda",
    nameEn: "Deep Research Agent",
    tagEs: "Síntesis Multidisciplinar Sistemática",
    tagEn: "Systematic Multidisciplinary Synthesis",
    descriptionEs: "Ejecuta levantamientos de estado del arte, asocia conceptos complejos trans-disciplinares y analiza artículos de rigor académico.",
    descriptionEn: "Conducts academic literature reviews, translates trans-disciplinary concepts, and constructs rigorous scientific summaries.",
    icon: "SearchCode",
    detailsEs: "Creado para abordar vacíos teóricos difíciles. Estructura un análisis de campo de alta densidad que ayuda a fundar hipótesis científicas de vanguardia.",
    detailsEn: "Designed to tackle difficult conceptual voids. It designs high-density literature evaluations and synthesizes multi-field theories to build solid hypotheses.",
    samplePromptEs: "Haz una síntesis sistemática del estado del arte sobre el uso de grafeno dopado con nitrógeno en la catálisis de celdas de combustible.",
    samplePromptEn: "Synthesize the state of the art in using nitrogen-doped graphene for oxygen reduction catalysis in high-yield fuel cells."
  },
  {
    id: "problem_solver",
    nameEs: "Resolución de Problemas",
    nameEn: "Problem Solver Agent",
    tagEs: "Lógica TRIZ y Dinámica de Sistemas",
    tagEn: "TRIZ Logic & Systemic Dynamics",
    descriptionEs: "Aplica Primeros Principios y metodologías estructurales para disolver contradicciones de ingeniería física o de software.",
    descriptionEn: "Applies First Principles, TRIZ loops, and systems dynamics to separate and dissolve core physical or architectural contradictions.",
    icon: "Sliders",
    detailsEs: "Ignora respuestas superfluas. Desglosa los problemas de raíz del espacio físico-financiero y formula un árbol de decisiones axiomático.",
    detailsEn: "Rejects surface adjustments. It dissects questions from bottom-up physical boundaries and builds a clear, axiomatic decision-tree solution.",
    samplePromptEs: "Tengo un problema: necesito aumentar la conductividad térmica de una membrana polimérica sin comprometer su elasticidad mecánica. Resuélvelo por TRIZ.",
    samplePromptEn: "I have an engineering tradeoff: I need to increase polymer thermal conductivity without reducing elasticity. Solve this utilizing TRIZ contradiction matrices."
  },
  {
    id: "rare_materials",
    nameEs: "Materiales Raros",
    nameEn: "Rare Materials Agent",
    tagEs: "Cristalografía y Óptica Cuántica",
    tagEn: "Crystallography & Quantum Optics",
    descriptionEs: "Inferencia sobre dicalcogenuros, compuestos superconductores cerámicos y materiales topológicos magnéticamente dopados.",
    descriptionEn: "Inference on transition metal dichalcogenides, high-Tc superconducting ceramics, and magnetically doped topological insulators.",
    icon: "Gem",
    detailsEs: "Perfecto para científicos y metalúrgicos. Detalla la estructura cristalina, simetría espacial, métodos de síntesis solvotermal y deposición de vapor (CVD).",
    detailsEn: "Tailored for material chemists and physicists. It details crystal structures, spacial point-groups, CVD (Chemical Vapor Deposition) precursors, and synthesis pathways.",
    samplePromptEs: "¿Cuáles son las fases estructurales clave del dicalcogenuro de molibdeno (MoS2) y cómo afecta el dopado con renio a su conductividad dopante?",
    samplePromptEn: "What are the structural phases of molybdenum disulfide (MoS2) and how does rhenium doping modify its electronic band dispersion?"
  },
  {
    id: "digital_lithium",
    nameEs: "Litio Digital",
    nameEn: "Digital Lithium Agent",
    tagEs: "Modelado Electroquímico Recurrente",
    tagEn: "Electro-molecular Lithium Simulation",
    descriptionEs: "Simulador molecular de celdas de estado sólido, difusión intergranular, y análisis de dendritas anódicas en baterías de litio.",
    descriptionEn: "Molecular simulation tool analyzing solid electrolyte interfaces, grain-boundary diffusion, and metallic lithium dentrite pathways.",
    icon: "BatteryCharging",
    detailsEs: "Cruza ingeniería química con informática cuántica de baterías. Modela cinéticas de carga super-rápidas para el desarrollo experimental del consorcio.",
    detailsEn: "Merges raw chemical informatics with battery thermodynamics. Simulates fast-charging profiles and spatial current hot-spots to prevent early failure.",
    samplePromptEs: "Diseña un modelo conceptual para mitigar el crecimiento de dendritas de litio en un electrolito sólido de tipo LLZO mediante modulación de corriente activa.",
    samplePromptEn: "Propose a control model to mitigate lithium dendrite propagation across solid-state LLZO electrolytes via active pulsed-current modulation."
  },
  {
    id: "exponential_construction",
    nameEs: "Proyectos Exponenciales",
    nameEn: "Exponential Projects",
    tagEs: "Arquitectura y Sizing de Megaescala",
    tagEn: "Macro-Engineering & Scale Blueprints",
    descriptionEs: "Establece modelados de ley de potencia para megavelocidad orbital, redes de transporte cuántico y logística automatizada.",
    descriptionEn: "Establishes power-law parameters for orbital logistics, quantum communication links, and automatic planetary-scale infrastructure.",
    icon: "Shuffle",
    detailsEs: "Especialista en estructurar flujos físicos densos de transporte de energía y masa con amortización de capital basada en rendimientos crecientes.",
    detailsEn: "Calibrated to configure logistics networks. Models systemic throughput, structural physical scaling thresholds, and high-efficiency feedback grids.",
    samplePromptEs: "Calcula los parámetros clave de escala térmica y de evacuación magnética necesarios para un conducto de vacío intercontinental capaz de transportar 20,000 toneladas/día.",
    samplePromptEn: "Provide a power-law architectural roadmap detailing vacuum requirements, magnetic levitation power, and emergency airlocks for an intercontinental hyper-loop transport grid."
  }
];
