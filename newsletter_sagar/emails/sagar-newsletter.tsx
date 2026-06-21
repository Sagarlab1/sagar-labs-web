import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Img,
  Link,
  Preview,
  Section,
  Text,
  Button,
  Hr,
  Tailwind,
  Row,
  Column,
} from "@react-email/components";
import * as React from "react";

interface SagarNewsletterProps {
  editionNumber?: number;
  dateString?: string;
}

export const SagarNewsletter = ({
  editionNumber = 43,
  dateString = "Junio 2026",
}: SagarNewsletterProps) => {
  return (
    <Html>
      <Head />
      <Preview>Top 10 AI Briefing: Borrador IPO de Anthropic, Orden Ejecutiva de EE.UU., OpenAI en AWS Bedrock y el futuro de Apple Siri.</Preview>
      <Tailwind
        config={{
          theme: {
            extend: {
              colors: {
                brand: {
                  dark: "#080B11",
                  card: "#121824",
                  accentCyan: "#00F0FF",
                  accentPurple: "#9D4EDD",
                  accentGreen: "#00E676",
                  textMuted: "#94A3B8",
                  textLight: "#F8FAFC",
                },
              },
            },
          },
        }}
      >
        <Body className="bg-[#080B11] text-[#F8FAFC] font-sans py-8">
          <Container className="mx-auto max-w-[620px] px-4">
            
            {/* Cabecera / Logo */}
            <Section className="text-center mb-8">
              <Text className="text-[10px] tracking-[0.25em] text-[#00F0FF] uppercase font-bold m-0">
                Sagar Labs // Resumen Global de IA y Tecnología Exponencial
              </Text>
              <Heading className="text-[34px] font-black tracking-tight text-white mt-1 mb-0">
                S A G A R  B R I E F
              </Heading>
              <Text className="text-xs text-brand-textMuted mt-1">
                Edición #{editionNumber} • Cobertura Semanal
              </Text>
            </Section>

            <Hr className="border-gray-800 mb-6" />

            {/* INTRODUCCIÓN */}
            <Section className="mb-6">
              <Text className="text-sm text-brand-textLight leading-relaxed m-0">
                Esta semana, el ecosistema de inteligencia artificial se desplaza rápidamente de la mera carrera de modelos de frontera hacia la <strong>infraestructura de escala gigavatio</strong>, la <strong>distribución empresarial nativa</strong> y los marcos de <strong>regulación nacional</strong>. Analizamos los 10 sucesos más determinantes de los últimos 7 días.
              </Text>
            </Section>

            {/* NOTICIA 1: ORDEN EJECUTIVA (DESTACADA) */}
            <Section className="bg-[#121824] border border-gray-800 rounded-xl p-6 mb-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-[10px] tracking-wider text-[#00F0FF] uppercase font-bold">
                  1 // Regulación y Riesgo Político
                </span>
                <span className="text-[9px] bg-cyan-950/50 text-[#00F0FF] border border-cyan-800/40 px-2 py-0.5 rounded-full font-mono font-bold">
                  ÚLTIMA HORA
                </span>
              </div>
              <Heading className="text-lg font-bold text-white m-0 mb-3 leading-snug">
                La Casa Blanca Firma la Nueva Orden Ejecutiva de Seguridad en IA
              </Heading>
              <Text className="text-xs text-brand-textLight leading-relaxed m-0 mb-3">
                <strong>El suceso:</strong> El gobierno de EE.UU. ha firmado una directiva que establece un marco voluntario para que desarrolladores de modelos frontera entreguen sus sistemas a revisión de seguridad nacional 30 días antes del lanzamiento comercial. Prioriza la cooperación público-privada sobre licencias obligatorias para evitar asfixiar la competitividad frente a China.
              </Text>
              <Text className="text-xs text-brand-textMuted leading-relaxed m-0">
                <strong>Acción para Sagar Labs:</strong> Alinear el diseño de sistemas multi-agente locales con marcos de control de auditoría interna de ciberseguridad.
              </Text>
            </Section>

            {/* NOTICIA 2: ANTHROPIC S-1 */}
            <Section className="bg-[#121824] border border-gray-800 rounded-xl p-5 mb-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-[10px] tracking-wider text-[#9D4EDD] uppercase font-bold">
                  2 // Finanzas y Capital de Riesgo
                </span>
                <span className="text-[9px] bg-purple-950/50 text-[#9D4EDD] border border-purple-800/40 px-2 py-0.5 rounded-full font-mono font-bold">
                  ÚLTIMAS 24H
                </span>
              </div>
              <Heading className="text-base font-bold text-white m-0 mb-2 leading-tight">
                Anthropic Presenta Borrador Confidencial S-1 para Salir a Bolsa
              </Heading>
              <Text className="text-xs text-brand-textLight leading-relaxed m-0 mb-3">
                <strong>Qué está pasando:</strong> Anthropic ha enviado un borrador confidencial S-1 a la SEC tras una ronda Serie H de $6.5B, valorando la empresa en $96.5B.
              </Text>
              <Text className="text-xs text-brand-textMuted leading-relaxed m-0 mb-4">
                <strong>Acción para Sagar Labs:</strong> Seguir de cerca las revelaciones financieras de revenue y coste de cómputo en cuanto el S-1 sea público.
              </Text>
              <Button
                href="http://localhost:3000/#news-1"
                className="bg-gradient-to-r from-[#9D4EDD] to-[#00F0FF] text-white text-xs font-bold px-5 py-3 rounded-lg text-center"
              >
                Leer Artículo Completo en Español
              </Button>
            </Section>

            {/* Sub-grid de otras actualizaciones */}
            <Section className="mb-6">
              <Row>
                {/* Columna 1: OpenAI AWS Bedrock */}
                <Column className="w-1/2 pr-2">
                  <div className="bg-[#121824] border border-gray-800 rounded-xl p-4 h-full">
                    <Text className="text-[9px] tracking-wider text-[#00E676] uppercase font-bold m-0 mb-1">
                      2 // Agentes // Distribución
                    </Text>
                    <Heading className="text-base font-bold text-white m-0 mb-2 leading-tight">
                      OpenAI GPT-5.5 y Codex en AWS Bedrock
                    </Heading>
                    <Text className="text-xs text-brand-textMuted leading-relaxed m-0 mb-3">
                      GPT-5.5 y Codex llegan en GA para cuentas corporativas que exigen facturación e infraestructura nativa en AWS.
                    </Text>
                    <Link
                      href="http://localhost:3000/#news-2"
                      className="text-xs text-[#00E676] font-semibold hover:underline"
                    >
                      Leer Artículo Completo →
                    </Link>
                  </div>
                </Column>

                {/* Columna 2: Datacenter de 1GW */}
                <Column className="w-1/2 pl-2">
                  <div className="bg-[#121824] border border-gray-800 rounded-xl p-4 h-full">
                    <Text className="text-[9px] tracking-wider text-[#00F0FF] uppercase font-bold m-0 mb-1">
                      3 // Infraestructura // Energía
                    </Text>
                    <Heading className="text-base font-bold text-white m-0 mb-2 leading-tight">
                      Mega-Datacenter de 1GW en Michigan
                    </Heading>
                    <Text className="text-xs text-brand-textMuted leading-relaxed m-0 mb-3">
                      Proyecto Stargate rompe terreno con $16B iniciales, contrato de 1.4GW con DTE Energy y créditos Codex.
                    </Text>
                    <Link
                      href="http://localhost:3000/#news-3"
                      className="text-xs text-[#00F0FF] font-semibold hover:underline"
                    >
                      Leer Artículo Completo →
                    </Link>
                  </div>
                </Column>
              </Row>
            </Section>

            {/* NOTICIAS 4 & 5 (GRID ROW) */}
            <Section className="mb-6">
              <Row>
                <Column className="w-1/2 pr-2">
                  <div className="bg-[#121824] border border-gray-800 rounded-xl p-4 h-full">
                    <Text className="text-[9px] tracking-wider text-[#00F0FF] uppercase font-bold m-0 mb-1">
                      4 // Regulación
                    </Text>
                    <Heading className="text-sm font-bold text-white m-0 mb-2 leading-tight">
                      Nueva Orden Ejecutiva de Seguridad de IA
                    </Heading>
                    <Text className="text-xs text-brand-textMuted leading-relaxed m-0 mb-3">
                      EE.UU. establece marco voluntario de revisión previa de 30 días para modelos frontera de alta potencia.
                    </Text>
                    <Link href="http://localhost:3000/#news-4" className="text-xs text-[#00F0FF] font-semibold hover:underline">
                      Leer Artículo Completo →
                    </Link>
                  </div>
                </Column>
                <Column className="w-1/2 pl-2">
                  <div className="bg-[#121824] border border-gray-800 rounded-xl p-4 h-full">
                    <Text className="text-[9px] tracking-wider text-[#9D4EDD] uppercase font-bold m-0 mb-1">
                      5 // Sistemas de Agentes
                    </Text>
                    <Heading className="text-sm font-bold text-white m-0 mb-2 leading-tight">
                      Agentes de Copilot Studio Usan PC
                    </Heading>
                    <Text className="text-xs text-brand-textMuted leading-relaxed m-0 mb-3">
                      Microsoft lanza agentes autónomos capaces de controlar pantallas y ratón directamente como humanos.
                    </Text>
                    <Link href="http://localhost:3000/#news-5" className="text-xs text-[#9D4EDD] font-semibold hover:underline">
                      Leer Artículo Completo →
                    </Link>
                  </div>
                </Column>
              </Row>
            </Section>

            {/* NOTICIAS 6, 7 & 8 */}
            <Section className="mb-6">
              <Row>
                <Column className="w-1/3 pr-1.5">
                  <div className="bg-[#121824] border border-gray-800 rounded-xl p-3 h-full">
                    <Text className="text-[8px] tracking-wider text-[#00E676] uppercase font-bold m-0 mb-1">
                      6 // Arquitecturas
                    </Text>
                    <Heading className="text-xs font-bold text-white m-0 mb-1">
                      SubQ de Subquadratic
                    </Heading>
                    <Text className="text-[10px] text-brand-textMuted leading-tight m-0 mb-2">
                      Alternativa eficiente que procesa contextos masivos a bajo coste.
                    </Text>
                    <Link href="http://localhost:3000/#news-6" className="text-xs text-[#00E676] font-semibold hover:underline">
                      Leer más →
                    </Link>
                  </div>
                </Column>
                <Column className="w-1/3 px-1.5">
                  <div className="bg-[#121824] border border-gray-800 rounded-xl p-3 h-full">
                    <Text className="text-[8px] tracking-wider text-[#00F0FF] uppercase font-bold m-0 mb-1">
                      7 // Apple WWDC 2026
                    </Text>
                    <Heading className="text-xs font-bold text-white m-0 mb-1">
                      Siri Recibe IA Total
                    </Heading>
                    <Text className="text-[10px] text-brand-textMuted leading-tight m-0 mb-2">
                      Siri se volverá multimodal localmente e integrada con la nube.
                    </Text>
                    <Link href="http://localhost:3000/#news-7" className="text-xs text-[#00F0FF] font-semibold hover:underline">
                      Leer más →
                    </Link>
                  </div>
                </Column>
                <Column className="w-1/3 pl-1.5">
                  <div className="bg-[#121824] border border-gray-800 rounded-xl p-3 h-full">
                    <Text className="text-[8px] tracking-wider text-[#9D4EDD] uppercase font-bold m-0 mb-1">
                      8 // Google
                    </Text>
                    <Heading className="text-xs font-bold text-white m-0 mb-1">
                      Gemini 3.5 Flash GA
                    </Heading>
                    <Text className="text-[10px] text-brand-textMuted leading-tight m-0 mb-2">
                      Transición global a Flash de baja latencia y alta ventana de contexto.
                    </Text>
                    <Link href="http://localhost:3000/#news-8" className="text-xs text-[#9D4EDD] font-semibold hover:underline">
                      Leer más →
                    </Link>
                  </div>
                </Column>
              </Row>
            </Section>

            {/* NOTICIAS 9 & 10 */}
            <Section className="mb-8">
              <Row>
                <Column className="w-1/2 pr-2">
                  <div className="bg-[#121824] border border-gray-800 rounded-xl p-4 h-full">
                    <Text className="text-[9px] tracking-wider text-[#00E676] uppercase font-bold m-0 mb-1">
                      9 // Multimodalidad
                    </Text>
                    <Heading className="text-sm font-bold text-white m-0 mb-2 leading-tight">
                      Google Lanza 'Omni' Video
                    </Heading>
                    <Text className="text-xs text-brand-textMuted leading-relaxed m-0 mb-2">
                      Soporte nativo para entrada y salida directa de video en resolución 2K.
                    </Text>
                    <Link href="http://localhost:3000/#news-9" className="text-xs text-[#00E676] font-semibold hover:underline">
                      Leer Artículo Completo →
                    </Link>
                  </div>
                </Column>
                <Column className="w-1/2 pl-2">
                  <div className="bg-[#121824] border border-gray-800 rounded-xl p-4 h-full">
                    <Text className="text-[9px] tracking-wider text-[#00F0FF] uppercase font-bold m-0 mb-1">
                      10 // Defensa Militar
                    </Text>
                    <Heading className="text-sm font-bold text-white m-0 mb-2 leading-tight">
                      Registro de Incidentes de IA
                    </Heading>
                    <Text className="text-xs text-brand-textMuted leading-relaxed m-0 mb-2">
                      EE.UU. propone reporte obligatorio de fallas lógicas de IA en defensa.
                    </Text>
                    <Link href="http://localhost:3000/#news-10" className="text-xs text-[#00F0FF] font-semibold hover:underline">
                      Leer Artículo Completo →
                    </Link>
                  </div>
                </Column>
              </Row>
            </Section>

            <Hr className="border-gray-800 mb-6" />

            {/* Pie de página */}
            <Section className="text-center">
              <Text className="text-[11px] text-brand-textMuted m-0">
                Sagar Labs Inc., División de Ciencia y Tecnología Exponencial.
              </Text>
              <Text className="text-[10px] text-brand-textMuted mt-1 mb-4">
                Boletín semanal curado con foco en agentes, infraestructura, distribución empresarial y modelos abiertos.
              </Text>
              <div className="space-x-4">
                <Link href="https://sagar-labs.com/unsubscribe" className="text-[10px] text-[#9D4EDD] hover:underline">
                  Darse de baja
                </Link>
                <span className="text-gray-800">•</span>
                <Link href="https://sagar-labs.com/privacy" className="text-[10px] text-[#00F0FF] hover:underline">
                  Política de Privacidad
                </Link>
              </div>
            </Section>

          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
};

export default SagarNewsletter;
