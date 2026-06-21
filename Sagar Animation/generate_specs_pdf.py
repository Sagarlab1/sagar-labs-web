import os
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak
from reportlab.pdfgen import canvas

class NumberedCanvas(canvas.Canvas):
    def __init__(self, *args, **kwargs):
        super(NumberedCanvas, self).__init__(*args, **kwargs)
        self._saved_page_states = []

    def showPage(self):
        self._saved_page_states.append(dict(self.__dict__))
        self._startPage()

    def save(self):
        num_pages = len(self._saved_page_states)
        for state in self._saved_page_states:
            self.__dict__.update(state)
            self.draw_page_decorations(num_pages)
            super(NumberedCanvas, self).showPage()
        super(NumberedCanvas, self).save()

    def draw_page_decorations(self, page_count):
        self.saveState()
        
        # Color bar on top (Cinematic Purple Accent)
        self.setFillColor(colors.HexColor('#4A00B0'))
        self.rect(0, 782, 612, 10, fill=True, stroke=False)
        
        # Footer
        self.setFont("Helvetica", 9)
        self.setFillColor(colors.HexColor('#666666'))
        self.drawString(54, 36, "Sagar Animation Studio OS — Manual Técnico de Optimización")
        
        page_text = f"Página {self._pageNumber} de {page_count}"
        self.drawRightString(558, 36, page_text)
        
        # Separator line above footer
        self.setStrokeColor(colors.HexColor('#E5E5E5'))
        self.setLineWidth(0.5)
        self.line(54, 50, 558, 50)
        
        self.restoreState()

def create_pdf(filename="Sagar_Animation_Studio_OS_Specs.pdf"):
    doc = SimpleDocTemplate(
        filename,
        pagesize=letter,
        leftMargin=54,
        rightMargin=54,
        topMargin=54,
        bottomMargin=72
    )
    
    styles = getSampleStyleSheet()
    
    # Custom Palette Style Definition
    title_style = ParagraphStyle(
        'DocTitle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=24,
        leading=28,
        textColor=colors.HexColor('#1A0033'),
        spaceAfter=15
    )
    
    subtitle_style = ParagraphStyle(
        'DocSubTitle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=13,
        leading=16,
        textColor=colors.HexColor('#4A00B0'),
        spaceAfter=30
    )
    
    h1_style = ParagraphStyle(
        'SectionH1',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=16,
        leading=20,
        textColor=colors.HexColor('#1A0033'),
        spaceBefore=18,
        spaceAfter=10,
        keepWithNext=True
    )
    
    h2_style = ParagraphStyle(
        'SectionH2',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=12,
        leading=15,
        textColor=colors.HexColor('#4A00B0'),
        spaceBefore=12,
        spaceAfter=6,
        keepWithNext=True
    )
    
    body_style = ParagraphStyle(
        'DocBody',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=10,
        leading=14.5,
        textColor=colors.HexColor('#222222'),
        spaceAfter=10
    )
    
    code_style = ParagraphStyle(
        'DocCode',
        parent=styles['Normal'],
        fontName='Courier',
        fontSize=8.5,
        leading=11.5,
        textColor=colors.HexColor('#4F007A'),
        backColor=colors.HexColor('#F5EEFD'),
        borderColor=colors.HexColor('#E3D0FA'),
        borderWidth=0.5,
        borderPadding=6,
        spaceAfter=10
    )
    
    story = []
    
    # --- PAGE 1: TITLE & CORE ARCHITECTURE ---
    story.append(Spacer(1, 15))
    story.append(Paragraph("SAGAR ANIMATION STUDIO OS", title_style))
    story.append(Paragraph("Arquitectura de Software y Estrategia de Optimización Cinematográfica", subtitle_style))
    
    story.append(Paragraph("1. Introducción al Framework", h1_style))
    intro_txt = (
        "Sagar Animation Studio OS es una arquitectura cinematográfica automatizada "
        "y multiagente basada en el modelo <b>Gemini 2.5</b>. A diferencia de los pipelines "
        "de renderizado tradicionales o scripts simples de un solo paso, este framework divide "
        "las responsabilidades de preproducción, dirección fotográfica, guion, y posproducción "
        "en agentes virtuales inteligentes que colaboran de manera iterativa."
    )
    story.append(Paragraph(intro_txt, body_style))
    
    story.append(Paragraph("2. Estructura de Agentes (Rol & Propósito)", h1_style))
    
    agent_data = [
        [Paragraph("<b>Agente</b>", body_style), Paragraph("<b>Rol Técnico</b>", body_style), Paragraph("<b>Descripción y Salida</b>", body_style)],
        [Paragraph("Director", body_style), Paragraph("Orquestador Creativo", body_style), Paragraph("Establece conflicto, Flavor (Épico, Emotivo) y tono musical.", body_style)],
        [Paragraph("Guionista", body_style), Paragraph("Escritura de Screenplay", body_style), Paragraph("Redacta diálogos y la voz en off ajustada al ritmo visual.", body_style)],
        [Paragraph("DOP", body_style), Paragraph("Dirección de Fotografía", body_style), Paragraph("Determina lentes, paleta Hex e iluminación por escena.", body_style)],
        [Paragraph("Editor", body_style), Paragraph("Montaje y Efectos", body_style), Paragraph("Detalla ritmos, transiciones y estructura los prompts.", body_style)],
        [Paragraph("Crítico", body_style), Paragraph("Control de Calidad (QC)", body_style), Paragraph("Panel de evaluación. Rechaza automáticamente si es menor a 95.", body_style)]
    ]
    
    t = Table(agent_data, colWidths=[80, 120, 304])
    t.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), colors.HexColor('#F3EDFC')),
        ('ALIGN', (0,0), (-1,-1), 'LEFT'),
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('BOTTOMPADDING', (0,0), (-1,0), 6),
        ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor('#E1D4F0')),
        ('TOPPADDING', (0,1), (-1,-1), 6),
        ('BOTTOMPADDING', (0,1), (-1,-1), 6),
    ]))
    
    story.append(t)
    story.append(Spacer(1, 15))
    
    story.append(Paragraph("3. Consolidación de Peticiones (Optimización de Costos)", h1_style))
    cons_txt = (
        "Inicialmente, el sistema realizaba 6 llamadas secuenciales al LLM para completar la fase de preproducción. "
        "Para lograr un pipeline eficiente, hemos consolidado estas etapas en una <b>única petición estructurada</b> en "
        "formato JSON. Esto reduce el costo de tokens en aproximadamente un 80% y garantiza que no haya discrepancias "
        "de continuidad visual entre los distintos agentes."
    )
    story.append(Paragraph(cons_txt, body_style))
    
    story.append(PageBreak())
    
    # --- PAGE 2: COMPILER PIPELINE & PROMOTING TO PIXAR/MARVEL ---
    story.append(Paragraph("4. Pipeline del Compilador Paralelo (generate_multi_format_fast.py)", h1_style))
    comp_txt = (
        "La compilación y renderizado físico de los videos se ejecuta de forma asíncrona mediante un script "
        "en Python que encapsula llamadas directas a <b>FFmpeg</b>:"
    )
    story.append(Paragraph(comp_txt, body_style))
    
    story.append(Paragraph("A. Síntesis de Voz Asíncrona (edge_tts)", h2_style))
    voice_txt = (
        "Genera la narración de audio para las 9 escenas en paralelo. Cuenta con un manejador de excepciones "
        "que, ante fallos de conexión o cuotas excedidas en el servidor remoto de voz en off, genera automáticamente "
        "un archivo de audio silencioso calibrado con la duración exacta requerida para evitar la interrupción del renderizado."
    )
    story.append(Paragraph(voice_txt, body_style))
    
    story.append(Paragraph("B. Optimización de Espacio de Color (QuickTime & Safari)", h2_style))
    color_txt = (
        "Los renders tradicionales a veces codifican en perfiles de imagen completa (full-range) no estandarizados, "
        "lo que produce fallos de reproducción (pantalla negra o error 404) en macOS, Safari e iOS. "
        "Hemos forzado el perfil <b>format=yuv420p</b> en los filtros de entrada y codificado en H.264 para "
        "garantizar compatibilidad nativa instantánea en todo el ecosistema Apple."
    )
    story.append(Paragraph(color_txt, body_style))
    
    story.append(Paragraph("Ejemplo del comando de codificación unificado:", h2_style))
    code_txt = (
        "ffmpeg -y -framerate 12 -loop 1 -i scene_01.png -i voice_01.mp3 \\\n"
        "  -filter_complex \"[0:v]scale=w=1920:h=1080,format=yuv420p[v]\" \\\n"
        "  -map \"[v]\" -map 1:a -c:v h264_videotoolbox -pix_fmt yuv420p \\\n"
        "  -c:a aac -t 13.300 output.mp4"
    )
    story.append(Paragraph(code_txt.replace("\n", "<br/>"), code_style))
    
    story.append(Paragraph("5. Estrategia para Escalar a Nivel Pixar / Disney", h1_style))
    scale_txt = (
        "Para transformar este generador en un competidor de nivel Hollywood, se propone integrar "
        "las siguientes tecnologías en las próximas iteraciones del Sagar Animation Studio OS:<br/>"
        "1. <b>Modelos de Consistencia Visual (Seeds):</b> Controlar los parámetros de semilla (seed) de generación de imágenes "
        "para que el protagonista y los entornos mantengan coherencia exacta a lo largo de las 9 tomas.<br/>"
        "2. <b>Video de Alta Fidelidad (Google Veo / Runway Gen-3):</b> Reemplazar las transiciones de zoom 2D tradicionales "
        "con simulaciones de física tridimensional reales generadas en la nube mediante APIs cinematográficas de video.<br/>"
        "3. <b>Mezcla de Audio Espacial:</b> Utilizar filtros de paneo acústico 3D en FFmpeg para mover los efectos de sonido "
        "siguiendo el movimiento de cámara determinado por el agente DOP en el archivo máster."
    )
    story.append(Paragraph(scale_txt, body_style))
    
    # Build Document
    doc.build(story, canvasmaker=NumberedCanvas)

if __name__ == "__main__":
    create_pdf()
