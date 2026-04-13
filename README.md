# Ritual de Puntos - Videojuego Canvas 2D
# Realizado por Alejandro Godínez López para la materia de Graficación

## 1. Contexto
Este proyecto es una aplicación web interactiva desarrollada para conmemorar las festividades de **Día de Muertos** y **Halloween**. Utiliza tecnología de Canvas 2D y JavaScript puro para crear una experiencia lúdica donde el usuario interactúa con elementos iconográficos de estas fechas (calaveras, fantasmas y calabazas).

## 2. Objetivo
El objetivo principal del jugador es recolectar puntos haciendo clic sobre las figuras que se mueven aleatoriamente por la pantalla. El juego busca desafiar la agilidad visual y los reflejos del usuario a medida que avanza de nivel, proporcionando una meta progresiva que aumenta la dificultad.

## 3. Justificación Técnica y Pedagógica
Desde una perspectiva técnica, el videojuego justifica el uso de:
- **Gestión de Estados:** Implementación de pausas entre niveles y pantallas de éxito.
- **Dificultad Dinámica:** Uso de algoritmos para escalar la velocidad (`velocity`) y la frecuencia de aparición (`spawn rate`) en función del nivel actual.
- **Optimización de Recursos:** Carga selectiva de archivos PNG transparentes para mantener un alto rendimiento (FPS) en navegadores modernos.
- **Interacción Hombre-Máquina (HCI):** Diseño de una interfaz minimalista con feedback inmediato (puntuación en tiempo real).

## 4. Operación del Videojuego
- **Inicio:** El juego carga automáticamente los recursos visuales y el audio.
- **Mecánica Central:** Figuras emergen y rebotan en los bordes del área visible. Cada clic exitoso otorga +10 puntos.
- **Progresión:** Al alcanzar la meta de puntos, se activa el estado de 'Nivel Superado'. 
  - El botón **Avanzar** incrementa el nivel, la velocidad de los objetos y reduce el tiempo entre apariciones.
  - El botón **Reiniciar** permite al jugador volver a intentar el nivel actual limpiando la pantalla.
- **Audio:** Se incluye un botón de control para habilitar la música de fondo, respetando las políticas de 'Autoplay' de los navegadores.

---
*Desarrollado como parte de la práctica de Programación Web y Multimedia 2026.*