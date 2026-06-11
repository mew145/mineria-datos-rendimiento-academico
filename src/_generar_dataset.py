import numpy as np
import pandas as pd

np.random.seed(42)
N = 500

# --- Factores de capacidad latente (0 a 1) ---
horas_estudio      = np.random.choice([1, 2, 3, 4, 5], N, p=[0.10, 0.20, 0.35, 0.25, 0.10])
educacion_madre    = np.random.choice([0, 1, 2, 3, 4], N, p=[0.05, 0.20, 0.40, 0.20, 0.15])
educacion_padre    = np.random.choice([0, 1, 2, 3, 4], N, p=[0.08, 0.22, 0.38, 0.18, 0.14])
ingreso_fam_num    = np.random.choice([0, 1, 2],        N, p=[0.35, 0.45, 0.20])  # bajo/medio/alto
reprobaciones      = np.random.choice([0, 1, 2, 3, 4], N, p=[0.55, 0.25, 0.12, 0.05, 0.03])
asistencia         = np.clip(np.random.normal(82, 12, N), 40, 100).round(1)
participacion      = np.random.choice([1, 2, 3, 4, 5], N, p=[0.08, 0.15, 0.35, 0.27, 0.15])
realiza_tareas_num = np.random.choice([0, 1, 2, 3], N, p=[0.07, 0.15, 0.40, 0.38])  # nunca->siempre
internet_num       = np.random.choice([0, 1], N, p=[0.30, 0.70])
compu_num          = np.random.choice([0, 1], N, p=[0.40, 0.60])
apoyo_fam_num      = np.random.choice([0, 1], N, p=[0.25, 0.75])
apoyo_esc_num      = np.random.choice([0, 1], N, p=[0.55, 0.45])
salud              = np.random.choice([1, 2, 3, 4, 5], N, p=[0.05, 0.10, 0.30, 0.35, 0.20])
tv_videojuegos     = np.random.choice([1, 2, 3, 4, 5], N, p=[0.15, 0.25, 0.30, 0.20, 0.10])
traslado           = np.random.choice([1, 2, 3, 4],    N, p=[0.35, 0.35, 0.20, 0.10])

# --- Capacidad academica latente (0-1) ---
capacidad = (
    (horas_estudio - 1) / 4 * 0.20 +
    educacion_madre / 4     * 0.08 +
    educacion_padre / 4     * 0.07 +
    ingreso_fam_num / 2     * 0.06 +
    (1 - reprobaciones / 4) * 0.15 +
    (asistencia - 40) / 60  * 0.15 +
    (participacion - 1) / 4 * 0.08 +
    realiza_tareas_num / 3  * 0.10 +
    internet_num            * 0.03 +
    compu_num               * 0.02 +
    apoyo_fam_num           * 0.03 +
    apoyo_esc_num           * 0.02 +
    (salud - 1) / 4         * 0.02 +
    (1 - (tv_videojuegos - 1) / 4) * 0.03 +
    (1 - (traslado - 1) / 3) * 0.01 +
    np.random.normal(0, 0.06, N)
)
capacidad = np.clip(capacidad, 0, 1)

# --- Notas trimestrales (escala 0-100, aprobado >= 51) ---
# base calibrada para ~65-70% de aprobacion realista
base = 17 + capacidad * 60
g1 = np.clip(np.round(base + np.random.normal(0, 7, N)).astype(int), 0, 100)
g2 = np.clip(np.round(0.65 * g1 + 0.35 * base + np.random.normal(0, 6, N)).astype(int), 0, 100)
g3 = np.clip(np.round(0.45 * g2 + 0.30 * g1 + 0.25 * base + np.random.normal(0, 5, N)).astype(int), 0, 100)

# --- Variables demograficas ---
sexo         = np.random.choice(['M', 'F'], N, p=[0.50, 0.50])
edad         = np.random.choice(range(12, 18), N, p=[0.10, 0.18, 0.22, 0.22, 0.18, 0.10])
curso        = np.random.choice(
    ['1ro_secundaria', '2do_secundaria', '3ro_secundaria',
     '4to_secundaria', '5to_secundaria', '6to_secundaria'], N)
zona         = np.random.choice(['urbana', 'periurbana', 'rural'], N, p=[0.55, 0.25, 0.20])
departamento = np.random.choice(
    ['La Paz', 'Cochabamba', 'Santa Cruz', 'Oruro', 'Potosi',
     'Tarija', 'Beni', 'Pando', 'Chuquisaca'], N,
    p=[0.28, 0.21, 0.27, 0.06, 0.07, 0.05, 0.03, 0.01, 0.02])
tipo_colegio = np.random.choice(['fiscal', 'particular', 'de_convenio'], N, p=[0.70, 0.20, 0.10])
idioma       = np.random.choice(['espanol', 'quechua', 'aymara', 'guarani'], N, p=[0.65, 0.18, 0.13, 0.04])
tamanio_fam  = np.random.choice(range(2, 10), N)
vive_con     = np.random.choice(
    ['ambos_padres', 'solo_madre', 'solo_padre', 'tutores'], N, p=[0.60, 0.22, 0.10, 0.08])
trab_madre   = np.random.choice(['ama_de_casa', 'comerciante', 'profesional', 'obrero', 'otro'], N,
                                 p=[0.32, 0.28, 0.18, 0.12, 0.10])
trab_padre   = np.random.choice(['comerciante', 'profesional', 'obrero', 'conductor', 'otro'], N,
                                 p=[0.25, 0.20, 0.30, 0.15, 0.10])
act_extra    = np.random.choice(['si', 'no'], N, p=[0.40, 0.60])

# --- Codificar variables categoricas ---
ingreso_str        = np.where(ingreso_fam_num == 0, 'bajo',
                     np.where(ingreso_fam_num == 1, 'medio', 'alto'))
internet_str       = np.where(internet_num == 1, 'si', 'no')
compu_str          = np.where(compu_num == 1, 'si', 'no')
apoyo_fam_str      = np.where(apoyo_fam_num == 1, 'si', 'no')
apoyo_esc_str      = np.where(apoyo_esc_num == 1, 'si', 'no')
tareas_map         = {0: 'nunca', 1: 'a_veces', 2: 'casi_siempre', 3: 'siempre'}
realiza_tareas_str = np.array([tareas_map[v] for v in realiza_tareas_num])

df = pd.DataFrame({
    'nota_1er_trimestre':            g1,
    'nota_2do_trimestre':            g2,
    'edad':                          edad,
    'sexo':                          sexo,
    'curso':                         curso,
    'zona':                          zona,
    'departamento':                  departamento,
    'tipo_colegio':                  tipo_colegio,
    'idioma_materno':                idioma,
    'asistencia_porcentaje':         asistencia,
    'horas_estudio_semanal':         horas_estudio,
    'reprobaciones_previas':         reprobaciones,
    'realiza_tareas':                realiza_tareas_str,
    'participacion_clase':           participacion,
    'acceso_internet':               internet_str,
    'tiene_computadora':             compu_str,
    'educacion_madre':               educacion_madre,
    'educacion_padre':               educacion_padre,
    'trabajo_madre':                 trab_madre,
    'trabajo_padre':                 trab_padre,
    'ingreso_familiar':              ingreso_str,
    'tamanio_familia':               tamanio_fam,
    'vive_con':                      vive_con,
    'apoyo_familiar':                apoyo_fam_str,
    'recibe_apoyo_escolar':          apoyo_esc_str,
    'horas_tv_videojuegos':          tv_videojuegos,
    'actividades_extracurriculares': act_extra,
    'estado_salud':                  salud,
    'tiempo_traslado':               traslado,
    'nota_3er_trimestre':            g3,
})

df.to_csv('rendimiento_academico_bolivia.csv', index=False)
print(f"Dataset generado: {len(df)} filas x {len(df.columns)} columnas")
print(f"Tasa aprobacion (nota_3er_trim >= 51): {(df['nota_3er_trimestre'] >= 51).mean():.1%}")
print(df.describe().round(2))
