# Proyecto: Rendimiento Academico Estudiantil — Bolivia

Analisis de factores que influyen en el rendimiento academico de 500 estudiantes bolivianos
mediante tecnicas de mineria de datos: EDA, regresion lineal, logistica, arboles de decision
y clusterizacion K-Means.

---

## Estructura del proyecto

```
proyecto_rendimiento_academico/
│
├── data/                          # Dataset del proyecto
│   └── rendimiento_academico_bolivia.csv
│
├── notebooks/                     # (ver raiz — notebooks en raiz por compatibilidad de rutas)
│   02_entendimiento_datos.ipynb
│   Regresion_Lineal_RendimientoEstudiantil.ipynb
│   RegresionLogistica_RendimientoEstudiantil.ipynb
│   ArbolesDecision_RendimientoEstudiantil.ipynb
│   ArbolesDecision_Regresion_RendimientoEstudiantil.ipynb
│   Clusterizacion_RendimientoEstudiantil.ipynb
│
├── results/                       # Diapositivas generadas (PPTX)
│   Slide1_AltoRendimiento.pptx
│   Slide2_RiesgoAcademico.pptx
│   Slide3_HabitosDeEstudio.pptx
│   Slide4_ContextoSocioeconomico.pptx
│   Slide5_ZonaGeografica.pptx
│
├── src/                           # Scripts de soporte
│   ├── _generar_dataset.py        # Genera el dataset sintetico
│   ├── generar_slides.js          # Genera diapositivas con pptxgenjs
│   ├── package.json
│   └── node_modules/
│
├── referencias_curso/             # Material de referencia provisto por el docente
│   ├── h3_3_Arboles_de_decision_regresion.ipynb
│   ├── h3_4_Regresion_Lineal.ipynb
│   ├── h4_1_clusterizacion.ipynb
│   └── student_performance.csv
│
├── rendimiento_academico_bolivia.csv   # Dataset principal (en raiz para rutas de notebooks)
├── requirements.txt
└── README.md
```

---

## Dataset

- **Archivo:** `rendimiento_academico_bolivia.csv`
- **Registros:** 500 estudiantes
- **Variables:** 30 columnas (notas trimestrales, asistencia, habitos, contexto socioeconomico, zona geografica)
- **Variable objetivo:** `nota_3er_trimestre` (modelos supervisados)

---

## Notebooks — orden de ejecucion

| # | Notebook | Contenido |
|---|----------|-----------|
| 1 | `02_entendimiento_datos.ipynb` | EDA: distribucion, correlacion, outliers |
| 2 | `Regresion_Lineal_RendimientoEstudiantil.ipynb` | Prediccion de nota final (regresion) |
| 3 | `RegresionLogistica_RendimientoEstudiantil.ipynb` | Clasificacion aprobado/reprobado |
| 4 | `ArbolesDecision_RendimientoEstudiantil.ipynb` | Arbol de decision clasificacion |
| 5 | `ArbolesDecision_Regresion_RendimientoEstudiantil.ipynb` | Arbol de decision regresion |
| 6 | `Clusterizacion_RendimientoEstudiantil.ipynb` | K-Means, jerarquico, DBSCAN, KPrototypes |

---

## Instalacion de dependencias

### Python
```bash
pip install -r requirements.txt
```

### Node.js (para generar slides)
```bash
cd src
npm install
node generar_slides.js
```

---

## Hallazgos principales (Clusterizacion K-Means k=2)

| Perfil | Estudiantes | Nota prom. | Estudio/sem | Reprobaciones |
|--------|------------|-----------|------------|--------------|
| Perfil Exitoso | 220 (44%) | 63.6 pts | 3.69 hrs | 0.48 |
| Perfil en Riesgo | 280 (56%) | 49.3 pts | 2.49 hrs | 0.94 |

**Insight clave:** la diferencia entre clusters es conductual (habitos de estudio), no socieconomica.
