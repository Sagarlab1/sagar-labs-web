export interface Article {
  id: number;
  category: string;
  badge: string;
  title: string;
  summary: string;
  fullBody: string;
  action: string;
  link: string;
}

export const NEWSLETTER_ARTICLES: Article[] = [
  {
    id: 1,
    category: "Startups // Inteligencia de Mercado",
    badge: "ÚLTIMAS 24H",
    title: "Anthropic Presenta Borrador Confidencial de Registro S-1 para Salir a Bolsa",
    summary: "Tras cerrar su Serie H de $6.5B, Anthropic formaliza sus intenciones de cotizar públicamente ante la SEC con una valoración de $96.5B.",
    fullBody: `Anthropic ha dado el paso más decisivo de su historia al presentar de manera confidencial su borrador de declaración de registro en el Formulario S-1 ante la Comisión de Bolsa y Valores de EE. UU. (SEC) para una oferta pública inicial (IPO).

Este movimiento ocurre semanas después de cerrar una ronda de financiación Serie H masiva de $6,500 millones, en la que participaron gigantes tecnológicos de la talla de Sequoia Capital, Microsoft y NVIDIA, catapultando la valoración de la compañía a unos asombrosos $96,500 millones post-money.

**Implicaciones estratégicas:**
1. **Presión Financiera:** Al entrar en fase IPO, Anthropic tendrá que revelar públicamente sus estados financieros, ingresos recurrentes (ARR) y márgenes de rentabilidad. Esto obligará a la startup a acelerar agresivamente su estrategia comercial y distribución enterprise.
2. **La Batalla de Moats:** La salida a bolsa busca capitalizar el interés institucional para construir un colchón financiero masivo, asegurando el costoso compute requerido para competir contra OpenAI y Google en el desarrollo de modelos de inteligencia artificial general (AGI).
3. **El Costo del Cómputo:** Los analistas seguirán muy de cerca la dependencia que Anthropic tiene de sus socios de infraestructura en la nube (como Amazon Web Services y Google Cloud), ya que gran parte de su financiamiento previo se ha estructurado en forma de créditos de cómputo.`,
    action: "Acción recomendada para Sagar Labs: Seguir de cerca las revelaciones de márgenes de revenue y coste de cómputo en cuanto el S-1 sea público.",
    link: "https://www.anthropic.com/news/confidential-draft-s1-sec"
  },
  {
    id: 2,
    category: "Agentes // Distribución Enterprise",
    badge: "PRODUCTO",
    title: "Modelos Frontera de OpenAI (GPT-5.5, GPT-5.4 y Codex) Llegan a AWS Bedrock",
    summary: "GPT-5.5 y Codex entran en disponibilidad general (GA) en Bedrock, ofreciendo a las grandes empresas facturación, seguridad KMS y VPC nativos de AWS.",
    fullBody: `Amazon Web Services (AWS) y OpenAI han anunciado una alianza histórica con la llegada en disponibilidad general (GA) de los modelos de frontera GPT-5.5, GPT-5.4 y el modelo de programación Codex a la plataforma Amazon Bedrock.

Este anuncio elimina una de las principales barreras de adopción para grandes organizaciones. Anteriormente, muchas empresas reguladas evitaban el uso de las APIs directas de OpenAI por restricciones de gobernanza, soberanía de datos y flujos de facturación.

**Características principales de la integración:**
- **Seguridad Nativa de AWS:** Los modelos ahora se ejecutan bajo los esquemas de AWS Identity and Access Management (IAM), cifrado de claves administrado por el cliente (KMS) y aislamiento de red privado (VPC).
- **Billing Simplificado:** El consumo de tokens de los modelos de OpenAI se integra de forma directa en la facturación existente de AWS de las corporaciones y cuenta para sus compromisos de gasto mínimo de infraestructura.
- **Acceso API unificado:** La llamada se realiza a través del endpoint de Amazon Bedrock utilizando la Responses API compatible con el SDK tradicional de OpenAI, con latencias ultra bajas gracias a los nodos dedicados de AWS.`,
    action: "Acción recomendada para Sagar Labs: Evaluar la migración o el despliegue de prototipos agénticos de la suite en el entorno Bedrock para clientes que exigen cumplimiento estricto en AWS.",
    link: "https://openai.com/index/openai-frontier-models-and-codex-are-now-available-on-aws/"
  },
  {
    id: 3,
    category: "Infraestructura // Energía e Inversión",
    badge: "ESCALA GIGAVATIO",
    title: "OpenAI Rompe Terreno en su Datacenter de 1GW en Michigan dentro del Proyecto Stargate",
    summary: "Comienza la construcción del campus masivo de $16B en Saline Township, respaldado por un contrato de 1.4GW con DTE Energy y socios como Oracle.",
    fullBody: `La carrera por el dominio de la inteligencia artificial ha dejado de ser solo una competencia de algoritmos; ahora es una batalla campal por la energía y la infraestructura física. OpenAI, en colaboración con Oracle y Related Digital, ha iniciado oficialmente las obras de construcción de su campus de centros de datos con capacidad de 1 gigavatio (1GW) en Saline Township, Michigan.

Conocido internamente como "Stargate Michigan" o localmente como "The Barn", este desarrollo representa una de las inversiones de infraestructura digital más grandes en la historia moderna de EE.UU.

**Detalles técnicos e inversión:**
- **Presupuesto:** La primera fase de obra civil y conectividad básica está presupuestada en $16,000 millones. Con la integración completa de servidores aceleradores y redes de fibra óptica de última generación, el gasto total proyectado superará los $45,000 millones.
- **Suministro Energético:** OpenAI ha asegurado un contrato a 19 años para el suministro de hasta 1.4GW de potencia con la eléctrica DTE Energy. Para evitar sobrecargas en la red pública y no alterar las tarifas de los residentes locales, el proyecto financiará e integrará un megapack de baterías de almacenamiento en la zona.
- **Ecosistema local:** Como parte de las compensaciones de desarrollo, OpenAI destinará $45 millones en créditos de Codex y compute para estudiantes y laboratorios de la Universidad de Michigan, consolidando un hub de talento en la región.`,
    action: "Acción recomendada para Sagar Labs: Tratar el acceso garantizado a cómputo y la eficiencia energética como las ventajas competitivas más críticas en el diseño de nuestras soluciones de gran escala.",
    link: "https://openai.com/index/stargate-michigan-data-center/"
  },
  {
    id: 4,
    category: "Regulación y Riesgo Político",
    badge: "LEGISLACIÓN",
    title: "La Casa Blanca Firma la Nueva Orden Ejecutiva para la Seguridad en IA",
    summary: "Se establece un marco de revisión previa voluntario para modelos de frontera 30 días antes del lanzamiento público, priorizando la soberanía tecnológica frente a China.",
    fullBody: `El presidente de los Estados Unidos ha firmado una nueva orden ejecutiva titulada "Promoción de la Innovación y Seguridad de la Inteligencia Artificial Avanzada". Tras debates internos y el descarte de borradores previos más restrictivos que amenazaban con frenar el desarrollo open-source, la administración se ha decantado por un modelo de gobernanza híbrido y cooperativo.

**Detalles del marco regulatorio:**
- **Revisión de 30 días:** Los laboratorios que desarrollen modelos frontera que superen los umbrales de cómputo establecidos (en operaciones de punto flotante) podrán someter sus modelos a una revisión voluntaria de seguridad nacional en la nueva "AI Cybersecurity Clearinghouse" antes de liberarlos al público.
- **Foco en Ciberdefensa:** El objetivo primordial de las revisiones es verificar que los modelos no contengan capacidades autónomas de explotación de vulnerabilidades críticas en infraestructuras del gobierno.
- **Competitividad Nacional:** La orden destaca que cualquier regulación obligatoria estricta de licencias podría obstaculizar el liderazgo norteamericano frente a iniciativas estatales chinas, por lo que el gobierno prefiere incentivar el autocontrol corporativo a través de alianzas.`,
    action: "Acción recomendada para Sagar Labs: Adaptar la gobernanza de nuestros agentes para que cumplan preventivamente con auditorías de código autónomo y seguridad lógica.",
    link: "https://www.whitehouse.gov/"
  },
  {
    id: 5,
    category: "Sistemas de Agentes // Automatización",
    badge: "TECNOLOGÍA",
    title: "Copilot Studio Libera el Uso de Ordenador Autónomo para Agentes de IA",
    summary: "Microsoft habilita en disponibilidad general agentes capaces de controlar la interfaz del sistema operativo, el cursor y el navegador web de forma directa.",
    fullBody: `Microsoft ha dado un golpe de timón en el ámbito de la automatización en el lugar de trabajo con el lanzamiento comercial de la funcionalidad "Computer Use" en Copilot Studio.

Esta tecnología permite a los desarrolladores crear agentes de software capaces de emular la interacción humana con cualquier ordenador. En lugar de depender exclusivamente de llamadas estructuradas a APIs, el agente puede ver la pantalla, mover el cursor, pulsar botones y rellenar formularios en cualquier aplicación de escritorio o web.

**Cómo funciona:**
1. **Percepción Visual:** El agente toma capturas de pantalla secuenciales a alta velocidad y procesa la interfaz gráfica mediante modelos multimodales para identificar elementos (botones, cuadros de texto, menús).
2. **Acción de Sistema:** Envía comandos virtuales de ratón y teclado de manera lógica para completar flujos de trabajo complejos, como la migración de datos entre sistemas legacy y modernos.
3. **Mecanismos de Control:** Cuenta con capas de seguridad donde el administrador puede delimitar qué pantallas puede ver el agente y exigir confirmaciones humanas (Human-in-the-loop) para acciones de alto impacto financiero o legal.`,
    action: "Acción recomendada para Sagar Labs: Utilizar estas capacidades para conectar flujos legacy de laboratorio con nuestras herramientas de simulación automatizada.",
    link: "https://copilotstudio.microsoft.com/"
  },
  {
    id: 6,
    category: "Arquitecturas y Modelos",
    badge: "CIENCIA DE LA COMPUTACIÓN",
    title: "SubQ Desafía a los Transformers con Atención Subcuadrática de Bajo Costo",
    summary: "La startup Subquadratic lanza SubQ, un modelo que promete procesar contextos masivos de millones de tokens de forma mucho más rápida y económica.",
    fullBody: `La hegemonía de la arquitectura Transformer tradicional basada en atención cuadrática (donde el costo de procesamiento se multiplica exponencialmente a medida que crece el texto de entrada) está bajo asedio. Subquadratic, una startup emergente de hardware y algoritmos, ha lanzado formalmente **SubQ**, una arquitectura alternativa basada en mecanismos de atención subcuadrática.

**La innovación algorítmica:**
- **Contexto Infinito:** SubQ procesa ventanas de contexto de hasta 4 millones de tokens manteniendo el consumo de memoria RAM y GPU prácticamente plano en comparación con los esquemas de atención clásicos.
- **Velocidad de Inferencia:** Al reducir la complejidad computacional de O(N²) a O(N log N), el rendimiento de generación de tokens es hasta 5 veces más rápido en tareas de análisis documental masivo.
- **Aplicación Práctica:** Esto abre la puerta a que dispositivos locales y servidores pequeños procesen bases de datos científicas enteras, libros o repositorios de código completos sin requerir clústeres gigantes de H100s.`,
    action: "Acción recomendada para Sagar Labs: Evaluar la adopción de arquitecturas subcuadráticas en nuestro pipeline de indexación científica para reducir la factura de inferencia mensual.",
    link: "https://arxiv.org/"
  },
  {
    id: 7,
    category: "Ecosistema Apple // Consumer Tech",
    badge: "RUMORES WWDC",
    title: "Apple WWDC 2026: Todo Listo para una Siri Completamente Rediseñada con IA",
    summary: "Se filtran detalles de iOS 27 y macOS 27 donde Siri se convertirá en un asistente conceptual multimodal impulsado en parte por modelos locales y Gemini.",
    fullBody: `A pocos días de que comience la Conferencia Mundial de Desarrolladores de Apple (WWDC 2026), que se celebrará del 8 al 12 de junio, las filtraciones internas apuntan a que Apple presentará la actualización de Siri más radical desde su nacimiento en 2011.

El núcleo de esta evolución es la integración profunda de los modelos de lenguaje locales en dispositivo, combinados con integraciones de nube híbrida asociadas con OpenAI y Google (Gemini) para resolver consultas complejas de conocimiento general.

**Novedades esperadas:**
- **Comprensión de Contexto en Pantalla:** Siri podrá entender qué está haciendo el usuario en su pantalla en cualquier momento ("Envía la foto que estoy viendo a Juan por iMessage") y encadenar acciones lógicas entre aplicaciones de terceros sin necesidad de APIs pre-configuradas.
- **Apple Intelligence Integrado:** La suite "Apple Intelligence" se expandirá en iOS 27 para ofrecer resúmenes de video multimodales nativos, generación de código integrada en Xcode 18, y herramientas de edición tridimensional automatizada para Apple Vision Pro.
- **Hardware Siri Hub:** También se rumorea el lanzamiento de un pequeño dispositivo doméstico con pantalla inteligente que servirá como el núcleo inteligente del hogar, diseñado específicamente para ejecutar este asistente rediseñado.`,
    action: "Acción recomendada para Sagar Labs: Diseñar integraciones de Siri con nuestros modelos de esquizofrenia y longevidad para interactuar por voz en entornos académicos y clínicos.",
    link: "https://developer.apple.com/wwdc26/"
  },
  {
    id: 8,
    category: "Modelos Abiertos y Proveedores",
    badge: "ACTUALIZACIÓN GLOBAL",
    title: "Google Despliega Gemini 3.5 Flash como Modelo Base Global",
    summary: "El nuevo modelo ligero y de ultra-baja latencia reemplaza las versiones previas en toda la suite de consumo y APIs de Google de forma gratuita.",
    fullBody: `Google ha completado la transición global de su infraestructura de consumo y desarrollo a **Gemini 3.5 Flash**. Este modelo, presentado inicialmente de forma limitada en el Google I/O de mayo, ahora actúa como el motor por defecto para todos los usuarios gratuitos y empresariales en más de 180 países.

**Ventajas de Gemini 3.5 Flash:**
- **Velocidad y Latencia:** Ofrece una respuesta de primer token en menos de 100ms, lo que lo hace idóneo para interfaces interactivas conversacionales y automatización en tiempo real.
- **Ventana de Contexto Ampliada:** Hereda la capacidad de procesar hasta 1 millón de tokens de forma nativa, permitiendo que los desarrolladores carguen libros de texto enteros o fragmentos gigantescos de código sin pérdida de precisión.
- **Eficiencia en Costo:** Reduce los precios por millón de tokens en la API de Google AI Studio, permitiendo a startups escalar aplicaciones de agentes a millones de llamadas diarias sin que los costos de cómputo se vuelvan prohibitivos.`,
    action: "Acción recomendada para Sagar Labs: Migrar los agentes conversacionales del Simulador Sagar Labs que requieran respuestas rápidas a Gemini 3.5 Flash en el backend.",
    link: "https://ai.google.dev/"
  },
  {
    id: 9,
    category: "Multimodalidad Avanzada",
    badge: "PRODUCTO PRO",
    title: "Google Lanza 'Omni': Modelo de Generación de Video Directo",
    summary: "Paid subscribers de Google Advanced ahora tienen acceso al modelo generador que convierte texto, imágenes y video en videoclips fluidos de alta resolución.",
    fullBody: `Google ha liberado acceso general a su esperado modelo de generación de video multimodal de última generación, bautizado como **Omni**. El sistema está disponible inicialmente para todos los usuarios de la suscripción Google Advanced y desarrolladores a través de Vertex AI.

**Capacidades técnicas:**
- **Entrada y Salida de Video Nativa:** A diferencia de los modelos anteriores que requerían dividir el video en imágenes fijas consecutivas, Omni procesa flujos de video enteros como tokens nativos. Esto le permite entender la continuidad espacial, la física de los objetos y el movimiento de cámara.
- **Conversión Texto-a-Video e Imagen-a-Video:** Genera secuencias cinemáticas realistas en resolución 2K con iluminación fotorrealista de forma muy intuitiva a través de comandos textuales o imágenes de referencia.
- **Edición Dinámica:** Permite subir un clip existente y solicitar cambios lógicos específicos ("Cambia el fondo soleado por una tormenta de nieve manteniendo los personajes intactos").`,
    action: "Acción recomendada para Sagar Labs: Utilizar Omni en el pipeline de creación de contenido científico y divulgación audiovisual automatizada.",
    link: "https://gemini.google.com/"
  },
  {
    id: 10,
    category: "Defensa y Estado",
    badge: "SEGURIDAD NACIONAL",
    title: "EE.UU. Propone Registro de Incidentes de IA Militar en la NDAA FY2027",
    summary: "El House Armed Services Committee busca exigir el reporte obligatorio de fallas lógicas e inconsistencias de modelos de IA en el Departamento de Defensa.",
    fullBody: `En una señal clara de la madurez y los riesgos del uso de la inteligencia artificial en la defensa nacional, el Comité de Servicios Armados de la Cámara de Representantes de los Estados Unidos ha introducido una enmienda crucial en el borrador de la Ley de Autorización de Defensa Nacional para el Año Fiscal 2027 (NDAA FY2027).

La propuesta plantea la creación de un sistema de registro de incidentes específico para inteligencias artificiales en uso por el ejército.

**Puntos clave de la enmienda:**
- **Reporte de Fallos Lógicos:** Exigirá a todos los contratistas de defensa y unidades militares reportar cualquier desviación lógica, sesgo de segmentación o fallas en entornos de simulación de armamento autónomo.
- **Trazabilidad de Modelos:** Busca asegurar que el gobierno mantenga un registro del linaje de los datos y el historial de entrenamiento de los sistemas críticos para prevenir ataques de envenenamiento de datos adversarios.
- **Seguridad en la Frontera:** Se define que las herramientas de planificación logística y de ciberdefensa impulsadas por LLMs deben contar con interruptores de seguridad manuales no anulables.`,
    action: "Acción recomendada para Sagar Labs: Mantener rigurosos logs de depuración e historiales de incidentes en nuestros modelos predictivos de materiales y agentes para anticipar regulaciones similares.",
    link: "https://armedservices.house.gov/"
  }
];
