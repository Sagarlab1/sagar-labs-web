# BROOM GESTURE SEQUENCES — Detalle de Secuencias de Gestos

Este documento detalla las microprogresiones físicas y mecánicas (5 a 10 frames) correspondientes a los movimientos y gestos motores de BROOM, controlando la velocidad de aceleración, frenado y amortiguación física.

---

## 1. Parpadear (Variación: `ACT-GES-004` - Parpadeo Asimétrico/Duda)
*Gesto mecánico para denotar duda, extrañeza o confusión ante un dato lógico.*

- **Frame 1 (Reposo)**:
  - **Lentes**: Ambos lentes en círculo completo `○` al 100% de escala, brillo normal.
  - **Cuello/Cabeza**: Cuello nivelado en 40%, cabeza al frente.
  - **Brazos**: Brazos extendidos en reposo al frente.
  - **Base/LEDs**: LEDs en cian constante.
- **Frame 2 (Inicio Asimétrico)**:
  - **Lentes**: Lente izquierdo se mantiene en `○` (100% brillo). Lente derecho se contrae al 40% de alto (semicerrado).
  - **Cuello/Cabeza**: Cabeza rota levemente a la derecha (Yaw +5°).
  - **Brazos**: Estático.
  - **Base/LEDs**: LEDs reducen brillo a un 80%.
- **Frame 3 (Cierre Máximo)**:
  - **Lentes**: Lente izquierdo se reduce al 80% de alto (entrecerrado). Lente derecho se apaga por completo (100% cerrado).
  - **Cuello/Cabeza**: Cabeza se inclina 10° a la derecha (Roll).
  - **Brazos**: Brazo derecho sube ligeramente hacia el chasis.
  - **Base/LEDs**: LEDs de la derecha se apagan, LEDs izquierdos laten.
- **Frame 4 (Apertura Gradual)**:
  - **Lentes**: Lente izquierdo vuelve al 100% de escala. Lente derecho se abre al 50% de escala en forma de línea vertical.
  - **Cuello/Cabeza**: Cabeza vuelve gradualmente al centro (Yaw +2°).
  - **Brazos**: Brazo derecho baja a su posición original.
  - **Base/LEDs**: LEDs derechos se encienden al 50% de intensidad.
- **Frame 5 (Estabilización)**:
  - **Lentes**: Ambos lentes vuelven a la forma `○` original al 100% de escala y brillo.
  - **Cuello/Cabeza**: Cabeza nivelada en 0° Roll and 0° Yaw.
  - **Brazos**: Brazos simétricos en reposo.
  - **Base/LEDs**: LEDs restaurados en cian estable.

---

## 2. Celebrar (Variación: `ACT-GES-046` - Giro Circular Alegre)
*Gesto de regocijo en rotación rápida y emisión de pequeños impulsos lumínicos.*

- **Frame 1**: Lentes normales `○`. Cuello al 30%. Brazos replegados. LEDs cian.
- **Frame 2 (Anticipación)**: El chasis se agacha (Squash completo de cuello). Lentes se cierran en alegre `⌒`.
- **Frame 3 (Impulso)**: El chasis se eleva bruscamente al 100% de extensión. Brazos se abren lateralmente y apuntan hacia arriba.
- **Frame 4 (Rotación)**: La base inicia una rotación rápida hacia la derecha a 180°/s. LEDs laterales entran en secuencia giratoria color violeta.
- **Frame 5 (Giro y Destello)**: La base completa el giro de 360°. Los lentes destellan dos veces al 150% de brillo.
- **Frame 6 (Frenado)**: La base se detiene en seco. El cuello y la cabeza oscilan levemente en roll y pitch debido a la inercia física de la frenada.
- **Frame 7 (Estabilización)**: Cabeza reposa inclinada a la izquierda. Lentes se mantienen en `⌒` alegre al 120% de brillo.

---

## 3. Esconderse (Variación: `ACT-GES-063` - Chasis pegado al suelo)
*Gesto defensivo / timidez extrema buscando reducir el perfil visual de BROOM.*

- **Frame 1**: Lentes en `○` amplios. Cuello al 60%. Brazos abiertos. LEDs cian.
- **Frame 2 (Shock)**: Lentes cambian instantáneamente a líneas inclinadas `\  /` de alarma.
- **Frame 3 (Retracción de cabeza)**: El cuello se contrae al 0%. La cabeza se asienta directamente sobre el chasis metálico superior.
- **Frame 4 (Cierre de Brazos)**: Los brazos magnéticos se pliegan y se pegan a los lados del chasis, reduciendo el ancho del personaje.
- **Frame 5 (Inclinación y LEDs)**: El chasis se inclina hacia adelante 15° (ocultando el frontal). Los LEDs cambian a púrpura y reducen brillo al 10%.
- **Frame 6 (Batería de emergencia)**: Los lentes se atenúan al 20% de brillo, simulando un apagado de seguridad para pasar desapercibido.
- **Frame 7 (Reposo compacto)**: Inmovilidad absoluta de la base. Silueta compacta y silenciosa.
