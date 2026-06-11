const pptxgen = require("pptxgenjs");
const path = require("path");

const OUT = "c:\\Mew\\Unifranz\\SEM6\\MINERIA DATOS\\repo\\proyecto_rendimiento_academico";

// DATOS REALES — K-Means k=2
const M0 = { nota1: 49.27, nota2: 49.22, asistencia: 81.23, estudio: 2.49, reprobaciones: 0.94, participacion: 3.01, tv: 2.93 };
const M1 = { nota1: 63.55, nota2: 63.56, asistencia: 82.22, estudio: 3.69, reprobaciones: 0.48, participacion: 3.52, tv: 2.72 };

// Nombres descriptivos consistentes (sin "Cluster 0/1")
const NOM0 = "Perfil en Riesgo";   // 56%, 280 estudiantes
const NOM1 = "Perfil Exitoso";     // 44%, 220 estudiantes

// Helper: barra etiqueta de seccion (Gestalt — delimita bloques)
function secLabel(s, pres, x, y, w, text, bg, fg) {
  s.addShape(pres.shapes.RECTANGLE, { x, y, w, h: 0.27, fill: { color: bg } });
  s.addText(text, { x: x + 0.1, y: y + 0.01, w: w - 0.15, h: 0.25, fontSize: 8, bold: true, color: fg, align: "left", margin: 0 });
}

// ===================================================================
// SLIDE 1 — 220 Estudiantes Consolidan el Perfil Exitoso
// Bloques: RENDIMIENTO ACADEMICO | COMPORTAMIENTO
// ===================================================================
async function slide1() {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_16x9";
  const s = pres.addSlide();
  s.background = { color: "0D1B2E" };

  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 3.7, h: 5.625, fill: { color: "06111F" } });
  s.addShape(pres.shapes.RECTANGLE, { x: 3.7, y: 0, w: 0.07, h: 5.625, fill: { color: "F1C40F" } });

  // Stat
  s.addText("44%", { x: 0.1, y: 0.35, w: 3.5, h: 1.15, fontSize: 78, bold: true, color: "F1C40F", align: "center", margin: 0 });
  s.addText("del total es Perfil Exitoso", { x: 0.1, y: 1.46, w: 3.5, h: 0.3, fontSize: 12, color: "CADCFC", align: "center", margin: 0 });
  s.addText("220 estudiantes — Cluster 1", { x: 0.1, y: 1.74, w: 3.5, h: 0.28, fontSize: 10.5, bold: true, color: "F1C40F", align: "center", margin: 0 });
  s.addShape(pres.shapes.LINE, { x: 0.3, y: 2.12, w: 3.1, h: 0, line: { color: "2E4057", width: 1 } });

  // Bloque 1: RENDIMIENTO ACADEMICO (teal)
  secLabel(s, pres, 0.15, 2.22, 3.45, "RENDIMIENTO ACADEMICO", "0E6655", "A9DFBF");
  s.addText(`Nota 1er trim.   ${M1.nota1} pts`, { x: 0.22, y: 2.52, w: 3.35, h: 0.3, fontSize: 12, color: "FFFFFF", margin: 0 });
  s.addText(`Nota 2do trim.  ${M1.nota2} pts`, { x: 0.22, y: 2.8, w: 3.35, h: 0.3, fontSize: 12, color: "FFFFFF", margin: 0 });
  s.addText(`Asistencia         ${M1.asistencia}%`, { x: 0.22, y: 3.08, w: 3.35, h: 0.3, fontSize: 12, color: "A9DFBF", margin: 0 });

  // Bloque 2: COMPORTAMIENTO (amber)
  secLabel(s, pres, 0.15, 3.48, 3.45, "COMPORTAMIENTO", "7D6608", "F9E79F");
  s.addText(`Estudio semanal   ${M1.estudio} hrs`, { x: 0.22, y: 3.78, w: 3.35, h: 0.3, fontSize: 12, color: "FFFFFF", margin: 0 });
  s.addText(`Participacion        ${M1.participacion}/5`, { x: 0.22, y: 4.06, w: 3.35, h: 0.3, fontSize: 12, color: "FFFFFF", margin: 0 });
  s.addText(`Reprobaciones    ${M1.reprobaciones} — optimo`, { x: 0.22, y: 4.34, w: 3.35, h: 0.3, fontSize: 11.5, color: "A9DFBF", margin: 0 });

  // Derecha: titulo con verbo + numero
  s.addText("220 Estudiantes Consolidan\nel Perfil Exitoso del Proyecto", {
    x: 4.05, y: 0.18, w: 5.75, h: 1.25, fontSize: 26, bold: true, color: "FFFFFF", align: "left", margin: 0
  });
  s.addText("Cluster 1  |  K-Means k=2  |  Rendimiento Academico Bolivia", {
    x: 4.05, y: 1.38, w: 5.75, h: 0.27, fontSize: 9, color: "6FA3C5", italic: true, align: "left", margin: 0
  });

  s.addChart(pres.charts.BAR, [
    { name: NOM1, labels: ["Nota 1er Trim.", "Nota 2do Trim.", "Asistencia (%)"], values: [M1.nota1, M1.nota2, M1.asistencia] },
    { name: NOM0, labels: ["Nota 1er Trim.", "Nota 2do Trim.", "Asistencia (%)"], values: [M0.nota1, M0.nota2, M0.asistencia] }
  ], {
    x: 3.85, y: 1.68, w: 5.95, h: 3.15,
    barDir: "col", barGrouping: "clustered",
    chartColors: ["F1C40F", "3D5A80"],
    chartArea: { fill: { color: "0D1B2E" } },
    catAxisLabelColor: "CADCFC", valAxisLabelColor: "CADCFC",
    valGridLine: { color: "1C3352", size: 0.5 }, catGridLine: { style: "none" },
    showValue: true, dataLabelColor: "FFFFFF", dataLabelFontSize: 10,
    showLegend: true, legendPos: "b", legendFontColor: "CADCFC", legendFontSize: 10,
    valAxisMaxVal: 100
  });

  // Insight estrategico completo: dato + accion por cluster + impacto medible
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 5.13, w: 10, h: 0.495, fill: { color: "F1C40F" } });
  s.addText("Insight: Perfil Exitoso supera en 14 pts la media → Mentoria entre pares (Exitoso guia a en Riesgo) → Meta medible: 50 del Perfil en Riesgo aprueban el ciclo en 6 meses.", {
    x: 0.2, y: 5.17, w: 9.6, h: 0.38, fontSize: 10.5, bold: true, color: "0D1B2E", align: "left", margin: 0
  });

  await pres.writeFile({ fileName: path.join(OUT, "Slide1_AltoRendimiento.pptx") });
  console.log("Slide 1 OK");
}

// ===================================================================
// SLIDE 2 — 280 Estudiantes Requieren Intervencion Inmediata
// Bloques: RENDIMIENTO ACADEMICO | SENALES DE COMPORTAMIENTO
// Hero: reprobaciones 0.94 (metrica mas alarmente)
// ===================================================================
async function slide2() {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_16x9";
  const s = pres.addSlide();
  s.background = { color: "FDF6F0" };

  // Header con verbo + numero + hallazgo
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 1.05, fill: { color: "C0392B" } });
  s.addText("280 Estudiantes Requieren Intervencion Inmediata", {
    x: 0.4, y: 0.1, w: 7.8, h: 0.85, fontSize: 27, bold: true, color: "FFFFFF", align: "left", margin: 0
  });
  s.addShape(pres.shapes.RECTANGLE, { x: 8.2, y: 0.18, w: 1.6, h: 0.65, fill: { color: "922B21" } });
  s.addText("Perfil en\nRiesgo — 56%", { x: 8.2, y: 0.18, w: 1.6, h: 0.65, fontSize: 11, bold: true, color: "FFFFFF", align: "center", margin: 0 });

  s.addText("Cluster 0 — bajo rendimiento, menor participacion y mayor historial de reprobaciones que el Perfil Exitoso.", {
    x: 0.4, y: 1.1, w: 9.2, h: 0.35, fontSize: 10.5, color: "7B241C", italic: true, margin: 0
  });

  // ── BLOQUE A: RENDIMIENTO ACADEMICO (azul-gris, lado izquierdo) ──
  secLabel(s, pres, 0.25, 1.52, 4.45, "RENDIMIENTO ACADEMICO", "2E86C1", "D6EAF8");

  // Card: Nota promedio (hero de este bloque)
  s.addShape(pres.shapes.RECTANGLE, { x: 0.3, y: 1.82, w: 2.0, h: 1.55, fill: { color: "D6EAF8" } });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.3, y: 1.82, w: 2.0, h: 0.11, fill: { color: "2E86C1" } });
  s.addText("49.3", { x: 0.3, y: 2.0, w: 2.0, h: 0.72, fontSize: 46, bold: true, color: "1A5276", align: "center", margin: 0 });
  s.addText("pts promedio\n1er trimestre", { x: 0.3, y: 2.72, w: 2.0, h: 0.5, fontSize: 10.5, color: "1A5276", align: "center", margin: 0 });

  // Card: Asistencia
  s.addShape(pres.shapes.RECTANGLE, { x: 2.55, y: 1.82, w: 2.0, h: 1.55, fill: { color: "D6EAF8" } });
  s.addShape(pres.shapes.RECTANGLE, { x: 2.55, y: 1.82, w: 2.0, h: 0.11, fill: { color: "2E86C1" } });
  s.addText("81.2%", { x: 2.55, y: 2.0, w: 2.0, h: 0.72, fontSize: 38, bold: true, color: "1A5276", align: "center", margin: 0 });
  s.addText("asistencia\npromedio", { x: 2.55, y: 2.72, w: 2.0, h: 0.5, fontSize: 10.5, color: "1A5276", align: "center", margin: 0 });

  // ── BLOQUE B: SENALES DE COMPORTAMIENTO (rojo, lado derecho) ──
  secLabel(s, pres, 4.9, 1.52, 4.85, "SENALES DE COMPORTAMIENTO", "922B21", "FADBD8");

  // Card HERO: Reprobaciones (color enfasis maximo — gold sobre rojo)
  s.addShape(pres.shapes.RECTANGLE, { x: 5.0, y: 1.82, w: 2.2, h: 1.55, fill: { color: "C0392B" } });
  s.addShape(pres.shapes.RECTANGLE, { x: 5.0, y: 1.82, w: 2.2, h: 0.11, fill: { color: "7B241C" } });
  s.addText("0.94", { x: 5.0, y: 1.98, w: 2.2, h: 0.76, fontSize: 52, bold: true, color: "F9E79F", align: "center", margin: 0 });
  s.addText("reprobaciones\nprevias (prom.)", { x: 5.0, y: 2.74, w: 2.2, h: 0.5, fontSize: 10.5, color: "FADBD8", align: "center", margin: 0 });

  // Card: Participacion
  s.addShape(pres.shapes.RECTANGLE, { x: 7.45, y: 1.82, w: 2.2, h: 1.55, fill: { color: "FADBD8" } });
  s.addShape(pres.shapes.RECTANGLE, { x: 7.45, y: 1.82, w: 2.2, h: 0.11, fill: { color: "C0392B" } });
  s.addText("3.01/5", { x: 7.45, y: 1.98, w: 2.2, h: 0.72, fontSize: 38, bold: true, color: "C0392B", align: "center", margin: 0 });
  s.addText("participacion\nen clase", { x: 7.45, y: 2.74, w: 2.2, h: 0.5, fontSize: 10.5, color: "7B241C", align: "center", margin: 0 });

  // Grafico: comparacion ambos perfiles
  s.addChart(pres.charts.BAR, [
    { name: NOM0, labels: ["Nota 1er Trim.", "Nota 2do Trim.", "Horas Estudio x10", "Participacion x20"], values: [M0.nota1, M0.nota2, M0.estudio * 10, M0.participacion * 20] },
    { name: NOM1, labels: ["Nota 1er Trim.", "Nota 2do Trim.", "Horas Estudio x10", "Participacion x20"], values: [M1.nota1, M1.nota2, M1.estudio * 10, M1.participacion * 20] }
  ], {
    x: 0.3, y: 3.45, w: 9.4, h: 1.55,
    barDir: "bar", barGrouping: "clustered",
    chartColors: ["C0392B", "85C1E9"],
    chartArea: { fill: { color: "FDF6F0" } },
    catAxisLabelColor: "5D2208", valAxisLabelColor: "5D2208",
    valGridLine: { color: "F5CBA7", size: 0.5 }, catGridLine: { style: "none" },
    showValue: true, dataLabelColor: "1A1A1A", dataLabelFontSize: 10,
    showLegend: true, legendPos: "b", legendFontColor: "5D2208", legendFontSize: 10
  });

  // Insight: accion para AMBOS perfiles + impacto medible
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 5.1, w: 10, h: 0.525, fill: { color: "2C3E50" } });
  s.addText("Insight: Perfil en Riesgo tiene 2x mas reprobaciones → Tutorias para Perfil en Riesgo + workshops de habitos para ambos perfiles → Reducir reprobaciones de 0.94 a 0.5 en 1 semestre (↓47%).", {
    x: 0.2, y: 5.13, w: 9.6, h: 0.4, fontSize: 10, bold: true, color: "FFFFFF", align: "left", margin: 0
  });

  await pres.writeFile({ fileName: path.join(OUT, "Slide2_RiesgoAcademico.pptx") });
  console.log("Slide 2 OK");
}

// ===================================================================
// SLIDE 3 — 1.2 Horas Mas de Estudio Generan 14 Puntos Adicionales
// Bloques: HABITOS ACADEMICOS | IMPACTO EN EL RENDIMIENTO
// ===================================================================
async function slide3() {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_16x9";
  const s = pres.addSlide();
  s.background = { color: "1A1A2E" };

  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 0.12, h: 5.625, fill: { color: "F39C12" } });

  // Titulo con verbo + numeros
  s.addText("1.2 Horas Mas de Estudio\nGeneran 14 Puntos Adicionales", {
    x: 0.35, y: 0.15, w: 9.4, h: 1.05, fontSize: 29, bold: true, color: "FFFFFF", align: "left", margin: 0
  });
  s.addText("No es la pantalla — es la disciplina. El Perfil Exitoso estudia 48% mas y cumple tareas con mayor frecuencia.", {
    x: 0.35, y: 1.13, w: 9.3, h: 0.35, fontSize: 11.5, color: "F39C12", italic: true, margin: 0
  });

  // Etiquetas de bloque
  secLabel(s, pres, 0.22, 1.55, 4.5, "HABITOS ACADEMICOS", "7D5200", "F9E79F");
  secLabel(s, pres, 5.28, 1.55, 4.5, "IMPACTO EN EL RENDIMIENTO", "1A5E1A", "A9DFBF");

  // Grafico HABITOS: horas de estudio
  s.addChart(pres.charts.BAR, [
    { name: "Horas estudio / semana", labels: [NOM1, NOM0], values: [M1.estudio, M0.estudio] }
  ], {
    x: 0.2, y: 1.85, w: 4.55, h: 2.85,
    barDir: "col",
    chartColors: ["F39C12"],
    chartArea: { fill: { color: "16213E" } },
    catAxisLabelColor: "E0E0E0", valAxisLabelColor: "E0E0E0",
    valGridLine: { color: "2D3561", size: 0.5 }, catGridLine: { style: "none" },
    showValue: true, dataLabelColor: "FFFFFF", dataLabelFontSize: 14,
    showTitle: true, title: "Horas de Estudio por Semana", titleColor: "F39C12", titleFontSize: 12,
    showLegend: false, valAxisMaxVal: 5
  });

  // Flecha causal entre bloques
  s.addShape(pres.shapes.RECTANGLE, { x: 4.77, y: 3.05, w: 0.46, h: 0.35, fill: { color: "F39C12" } });
  s.addText("→", { x: 4.77, y: 3.05, w: 0.46, h: 0.35, fontSize: 20, bold: true, color: "1A1A2E", align: "center", margin: 0 });

  // Grafico RESULTADO: nota promedio
  s.addChart(pres.charts.BAR, [
    { name: "Nota promedio (trim. 1 y 2)", labels: [NOM1, NOM0], values: [M1.nota1, M0.nota1] }
  ], {
    x: 5.28, y: 1.85, w: 4.5, h: 2.85,
    barDir: "col",
    chartColors: ["2ECC71"],
    chartArea: { fill: { color: "16213E" } },
    catAxisLabelColor: "E0E0E0", valAxisLabelColor: "E0E0E0",
    valGridLine: { color: "2D3561", size: 0.5 }, catGridLine: { style: "none" },
    showValue: true, dataLabelColor: "FFFFFF", dataLabelFontSize: 14,
    showTitle: true, title: "Nota Promedio (0–100 pts)", titleColor: "2ECC71", titleFontSize: 12,
    showLegend: false, valAxisMaxVal: 100
  });

  // Nota TV (hallazgo sorprendente — enfasis de color diferenciado)
  s.addShape(pres.shapes.RECTANGLE, { x: 0.22, y: 4.78, w: 9.56, h: 0.27, fill: { color: "2D3561" } });
  s.addText("Dato atipico: horas de TV casi iguales (2.93 vs 2.72 hrs) — la pantalla NO diferencia los clusters; el estudio voluntario SI.", {
    x: 0.35, y: 4.8, w: 9.3, h: 0.23, fontSize: 9.5, color: "9DB2BF", italic: true, margin: 0
  });

  // Insight completo
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 5.1, w: 10, h: 0.525, fill: { color: "F39C12" } });
  s.addText("Insight: Perfil Exitoso estudia 1.2 hrs mas → Talleres de habitos para Perfil en Riesgo + reconocimiento para Perfil Exitoso → Subir estudio de 2.5 a 3.0 hrs en Riesgo en 2 meses (↑20%).", {
    x: 0.2, y: 5.13, w: 9.6, h: 0.4, fontSize: 10, bold: true, color: "1A1A2E", align: "left", margin: 0
  });

  await pres.writeFile({ fileName: path.join(OUT, "Slide3_HabitosDeEstudio.pptx") });
  console.log("Slide 3 OK");
}

// ===================================================================
// SLIDE 4 — Similar Contexto, Distinto Rendimiento: El Habito Decide
// Bloques: INGRESO FAMILIAR | TIPO DE INSTITUCION
// ===================================================================
async function slide4() {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_16x9";
  const s = pres.addSlide();
  s.background = { color: "F4F8FF" };

  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 1.0, fill: { color: "1A5276" } });
  s.addText("Similar Contexto, Distinto Rendimiento: El Habito Decide", {
    x: 0.4, y: 0.1, w: 9.2, h: 0.82, fontSize: 27, bold: true, color: "FFFFFF", align: "left", margin: 0
  });

  s.addText("Ambos perfiles comparten una distribucion socioeconomica similar — la diferencia academica es conductual, no de origen.", {
    x: 0.4, y: 1.06, w: 9.2, h: 0.4, fontSize: 11, color: "1A5276", italic: true, margin: 0
  });

  // Etiqueta bloque A
  secLabel(s, pres, 0.3, 1.55, 5.0, "DATOS DEMOGRAFICOS — INGRESO FAMILIAR", "1A5276", "CADCFC");

  s.addChart(pres.charts.BAR, [
    { name: NOM0, labels: ["Bajo", "Medio", "Alto"], values: [36.4, 46.4, 17.1] },
    { name: NOM1, labels: ["Bajo", "Medio", "Alto"], values: [31.8, 48.2, 20.0] }
  ], {
    x: 0.3, y: 1.85, w: 5.0, h: 3.0,
    barDir: "col", barGrouping: "clustered",
    chartColors: ["C0392B", "1A5276"],
    chartArea: { fill: { color: "EBF5FB" } },
    catAxisLabelColor: "1A5276", valAxisLabelColor: "1A5276",
    valGridLine: { color: "D6EAF8", size: 0.5 }, catGridLine: { style: "none" },
    showValue: true, dataLabelColor: "1A1A1A", dataLabelFontSize: 11,
    showTitle: true, title: "Ingreso Familiar (%)", titleColor: "1A5276", titleFontSize: 12,
    showLegend: true, legendPos: "b", legendFontColor: "1A5276", legendFontSize: 10,
    valAxisMaxVal: 60
  });

  // Etiqueta bloque B
  secLabel(s, pres, 5.5, 1.55, 4.2, "DATOS DEMOGRAFICOS — INSTITUCION", "2E4057", "CADCFC");

  s.addChart(pres.charts.BAR, [
    { name: NOM0, labels: ["Fiscal", "Particular", "Convenio"], values: [73.2, 18.2, 8.6] },
    { name: NOM1, labels: ["Fiscal", "Particular", "Convenio"], values: [67.7, 21.8, 10.5] }
  ], {
    x: 5.5, y: 1.85, w: 4.2, h: 3.0,
    barDir: "col", barGrouping: "clustered",
    chartColors: ["C0392B", "1A5276"],
    chartArea: { fill: { color: "EBF5FB" } },
    catAxisLabelColor: "1A5276", valAxisLabelColor: "1A5276",
    valGridLine: { color: "D6EAF8", size: 0.5 }, catGridLine: { style: "none" },
    showValue: true, dataLabelColor: "1A1A1A", dataLabelFontSize: 11,
    showTitle: true, title: "Tipo de Colegio (%)", titleColor: "1A5276", titleFontSize: 12,
    showLegend: false, valAxisMaxVal: 85
  });

  // Dato atipico destacado (color enfasis — hallazgo sorprendente)
  s.addShape(pres.shapes.RECTANGLE, { x: 0.3, y: 4.9, w: 9.4, h: 0.15, fill: { color: "F1C40F" } });
  s.addText("Brecha de ingreso: solo 4.6 pts de diferencia (36.4% vs 31.8% nivel bajo) — el contexto NO explica la brecha academica de 14 pts.", {
    x: 0.3, y: 4.88, w: 9.4, h: 0.27, fontSize: 9.5, bold: true, color: "7D6608", italic: true, margin: 0
  });

  // Insight completo
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 5.1, w: 10, h: 0.525, fill: { color: "1A5276" } });
  s.addText("Insight: Contextos similares pero rendimiento distinto → Invertir en habitos para ambos perfiles sin filtrar por nivel socioeconomico → Potencial: reducir brecha de 14 a 8 pts con tutoria conductual en colegios fiscales.", {
    x: 0.2, y: 5.13, w: 9.6, h: 0.4, fontSize: 10, bold: true, color: "FFFFFF", align: "left", margin: 0
  });

  await pres.writeFile({ fileName: path.join(OUT, "Slide4_ContextoSocioeconomico.pptx") });
  console.log("Slide 4 OK");
}

// ===================================================================
// SLIDE 5 — Donde Vives Condiciona Como Aprendes
// Perfiles: Perfil Conectado (urbano) | Perfil con Brecha (rural)
// Bloques: ESTADISTICA GEOGRAFICA | DISTRIBUCION POR ZONA
// ===================================================================
async function slide5() {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_16x9";
  const s = pres.addSlide();
  s.background = { color: "0F3460" };

  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.09, fill: { color: "F1C40F" } });

  // Titulo con verbo de accion
  s.addText("Donde Vives Condiciona\nComo Aprendes", {
    x: 0.4, y: 0.2, w: 5.3, h: 1.45, fontSize: 30, bold: true, color: "FFFFFF", align: "left", margin: 0
  });
  s.addText("El perfil geografico diferencia levemente a los grupos:\nestudiantes urbanos concentran mayor rendimiento.", {
    x: 0.4, y: 1.62, w: 5.0, h: 0.65, fontSize: 11.5, color: "B8D4F0", italic: true, margin: 0
  });

  // Etiqueta bloque estadistica
  secLabel(s, pres, 0.4, 2.35, 4.8, "ESTADISTICA GEOGRAFICA", "1A5276", "CADCFC");

  // Tarjetas con nombres descriptivos y colores diferenciados
  // Perfil Conectado = gold (mas alto rendimiento, mas urbano)
  s.addShape(pres.shapes.RECTANGLE, { x: 0.4, y: 2.65, w: 2.2, h: 1.35, fill: { color: "F1C40F" } });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.4, y: 2.65, w: 2.2, h: 0.12, fill: { color: "D4AC0D" } });
  s.addText("57%", { x: 0.4, y: 2.72, w: 2.2, h: 0.75, fontSize: 48, bold: true, color: "0F3460", align: "center", margin: 0 });
  s.addText("urbano\nPerfil Conectado", { x: 0.4, y: 3.42, w: 2.2, h: 0.48, fontSize: 11, bold: true, color: "0F3460", align: "center", margin: 0 });

  // Perfil con Brecha = gris azulado (mayor rural relativo)
  s.addShape(pres.shapes.RECTANGLE, { x: 2.8, y: 2.65, w: 2.2, h: 1.35, fill: { color: "4A6080" } });
  s.addShape(pres.shapes.RECTANGLE, { x: 2.8, y: 2.65, w: 2.2, h: 0.12, fill: { color: "2E4060" } });
  s.addText("25%", { x: 2.8, y: 2.72, w: 2.2, h: 0.75, fontSize: 48, bold: true, color: "FFFFFF", align: "center", margin: 0 });
  s.addText("rural\nPerfil con Brecha", { x: 2.8, y: 3.42, w: 2.2, h: 0.48, fontSize: 11, bold: true, color: "CADCFC", align: "center", margin: 0 });

  // Gestalt — texto explicativo
  s.addText("Semejanza: mismo color = mismo cluster.\nProximidad: tarjetas juntas comunican\npertenencia al mismo bloque de info.\nLa zona no es destino, pero crea\ncondiciones desiguales de acceso.", {
    x: 0.4, y: 4.1, w: 4.8, h: 0.95, fontSize: 10, color: "B8D4F0", margin: 0
  });

  // Etiqueta bloque grafico
  secLabel(s, pres, 5.4, 0.55, 4.4, "DISTRIBUCION POR ZONA (%)", "1A5276", "CADCFC");

  s.addChart(pres.charts.BAR, [
    { name: "Perfil Conectado", labels: ["Urbana", "Periurbana", "Rural"], values: [57.3, 20.5, 22.3] },
    { name: "Perfil con Brecha", labels: ["Urbana", "Periurbana", "Rural"], values: [52.5, 22.9, 24.6] }
  ], {
    x: 5.4, y: 0.85, w: 4.4, h: 3.85,
    barDir: "bar", barGrouping: "clustered",
    chartColors: ["F1C40F", "4A6080"],
    chartArea: { fill: { color: "0A2647" } },
    catAxisLabelColor: "CADCFC", valAxisLabelColor: "CADCFC",
    valGridLine: { color: "1A4266", size: 0.5 }, catGridLine: { style: "none" },
    showValue: true, dataLabelColor: "FFFFFF", dataLabelFontSize: 12,
    showLegend: true, legendPos: "b", legendFontColor: "CADCFC", legendFontSize: 10,
    valAxisMaxVal: 70
  });

  // Insight completo: accion para ambos perfiles + impacto medible
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 5.1, w: 10, h: 0.525, fill: { color: "F1C40F" } });
  s.addText("Insight: Perfil Conectado tiene 5% mas urbano → Ampliar recursos digitales para Perfil con Brecha + potenciar al Perfil Conectado como modelo → Reducir brecha territorial de 5 a 2 pts en un ciclo academico.", {
    x: 0.2, y: 5.13, w: 9.6, h: 0.4, fontSize: 10, bold: true, color: "0F3460", align: "left", margin: 0
  });

  await pres.writeFile({ fileName: path.join(OUT, "Slide5_ZonaGeografica.pptx") });
  console.log("Slide 5 OK");
}

// ── EJECUTAR TODAS ─────────────────────────────────────────────
(async () => {
  try {
    await slide1(); await slide2(); await slide3(); await slide4(); await slide5();
    console.log("\nTodas las diapositivas generadas.");
  } catch (e) {
    console.error("Error:", e.message);
  }
})();
