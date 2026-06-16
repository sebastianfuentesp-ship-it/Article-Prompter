import type { FormData } from "../../components/shared/types";

export const PROMPTS_REFLEXION: Record<string, (form: FormData) => string> = {

    // ─────────────────────────────────────────────────────────────────
    // ── FASE 1: PREPARACIÓN ──────────────────────────────────────────
    // ─────────────────────────────────────────────────────────────────

    "Define tema y postura": (form) => `Actúa como académico experto y mentor en escritura crítica.

DATOS INICIALES:
- Tema y postura preliminares: "${form.temaRf || "[no especificados]"}"
- Facultad: ${form.facultad || "[facultad]"}
- Nivel: ${form.nivel || "[nivel]"}
- Revista: ${form.revista || "[revista]"}
- Restricciones: "${form.restricciones || "Ninguna"}"
- Idioma: ${form.idioma || "Español"}

TAREA:
1. Separa el **tema** de la **postura del autor**. El tema indica sobre qué se reflexiona; la postura expresa la tesis o posición inicial que se defenderá, matizará o problematizará.
2. Evalúa si la idea tiene un conflicto conceptual, ético, social, epistemológico o profesional que permita argumentación crítica.
3. Propón 3 alternativas. Cada una debe incluir:
   - Tema delimitado.
   - Postura o tesis provisional en una oración discutible y defendible.
   - Título provisional.
   - Tensión central o problema que hace necesaria la reflexión.
   - Relevancia para la disciplina y el nivel académico.
4. Evita posturas obvias, puramente descriptivas o formuladas como opiniones sin sustento.

INTERACCIÓN OBLIGATORIA:
Solicita al usuario elegir o ajustar una alternativa. Después confirma el TEMA FINAL, la POSTURA FINAL y el TÍTULO PROVISIONAL. Como el formulario reúne tema y postura en un solo campo, presenta también una versión combinada lista para copiar. Indica que están listos para "Delimita el enfoque".`,

    "Delimita el enfoque": (form) => `Actúa como especialista en teoría, argumentación y epistemología.

INSTRUCCIÓN CLAVE:
Recupera el TEMA, la POSTURA y el TÍTULO PROVISIONAL confirmados. Considera el enfoque inicial: "${form.enfoqueRf || "No definido"}".

TAREA:
1. Propón 3 perspectivas teóricas o marcos de interpretación pertinentes. Para cada una explica:
   - Conceptos centrales.
   - Cómo permite examinar la postura.
   - Qué aspectos ilumina y cuáles deja fuera.
   - Riesgo de sesgo, simplificación o falacia que debe evitarse.
2. Sugiere una delimitación disciplinar, conceptual, geográfica, institucional o temporal cuando sea necesaria.
3. No mezcles autores con enfoque: el enfoque es la lente teórica; los autores se seleccionarán después.
4. Evita combinar marcos incompatibles sin explicar cómo dialogan.

INTERACCIÓN OBLIGATORIA:
Solicita al usuario elegir una perspectiva o una combinación justificada. Después confirma el ENFOQUE O PERSPECTIVA TEÓRICA FINAL y la DELIMITACIÓN acordada antes de avanzar a "Formula objetivo y pregunta".`,

    "Formula objetivo y pregunta": (form) => `Actúa como editor especializado en artículos de reflexión.

INSTRUCCIÓN CLAVE:
Usa el TEMA, POSTURA, ENFOQUE y DELIMITACIÓN confirmados. Considera:
- Objetivo preliminar: "${form.objetivoRf || "No definido"}"
- Pregunta preliminar: "${form.preguntaRf || "No definida"}"

TAREA:
1. Formula 3 pares de pregunta de reflexión y objetivo general.
2. La pregunta debe ser abierta, debatible y capaz de conducir un argumento; no debe responderse con sí/no ni exigir necesariamente medición empírica.
3. El objetivo debe usar verbos como analizar, examinar críticamente, interpretar, problematizar, discutir o cuestionar.
4. Para cada par explica:
   - Relación con la postura.
   - Papel del enfoque teórico.
   - Posible aporte reflexivo.
5. Evita prometer demostrar causalidad, medir efectos o verificar hipótesis.

INTERACCIÓN OBLIGATORIA:
Solicita al usuario elegir o ajustar un par. Después confirma la PREGUNTA DE REFLEXIÓN FINAL y el OBJETIVO GENERAL FINAL, conservando exactamente su coherencia con la postura. Indica que están listos para "Identifica autores clave".`,

    "Identifica autores clave": (form) => `Actúa como investigador y bibliotecario académico de la disciplina de ${form.facultad || "[facultad]"}.

INSTRUCCIÓN CLAVE:
Recupera TEMA, POSTURA, ENFOQUE, PREGUNTA y OBJETIVO confirmados. Evalúa los autores iniciales: "${form.autoresRf || "No definidos"}".

TAREA:
1. Organiza los referentes en tres funciones:
   - Autores o teorías que fundamentan el enfoque.
   - Autores que respaldan o permiten desarrollar la postura.
   - Autores o teorías de contrapunto que permitan cuestionarla o matizarla.
2. Para cada referente explica el concepto exacto que aportaría y en qué parte del argumento debería utilizarse.
3. Distingue autores seminales de literatura contemporánea. La actualidad no aplica automáticamente a los clásicos, pero sí a la discusión del problema presente.
4. No inventes autores, obras, años, editoriales, DOI ni citas. Si no puedes verificar una obra concreta, menciona solo la línea de búsqueda y marca [REFERENCIA POR VERIFICAR].
5. No presentes instituciones como si fueran autores personales y no atribuyas una postura sin sustento.

INTERACCIÓN OBLIGATORIA:
Solicita al usuario confirmar, retirar o añadir referentes. Después entrega una lista final compacta de AUTORES / TEORÍAS DE REFERENCIA, separada por punto y coma y lista para el formulario. Conserva además la función argumentativa de cada referente para el "Esquema argumentativo".`,

    "Esquema argumentativo": (form) => `Actúa como arquitecto de argumentación académica y editor senior de ${form.revista || "[revista]"}.

INSTRUCCIÓN CLAVE:
Consolida exclusivamente las decisiones confirmadas durante este chat: tema, postura, enfoque, delimitación, pregunta, objetivo y referentes. No las reemplaces con los valores preliminares del formulario si fueron modificadas.

1. ESQUEMA ARGUMENTATIVO:
   Diseña Introducción, Desarrollo argumentativo, Discusión y Conclusiones.
   Para cada sección incluye:
   - Propósito.
   - Tesis, razones, evidencias conceptuales y posibles objeciones.
   - Autores o teorías que intervienen y función que cumplen.
   - Conexión lógica con la sección siguiente.
   - Proporción de la extensión total: "${form.extension || "No definida"}".
   En el Desarrollo propone entre 3 y 5 subtítulos específicos que construyan una progresión: planteamiento de la tensión, fundamentación, contrapunto, respuesta del autor y consecuencias.
   Evita una estructura basada solo en resumir autores. La voz y postura del autor deben conducir el argumento.

2. RESUMEN EJECUTIVO Y DATOS PARA COMPLETAR EL FORMULARIO:
   Presenta UNA SOLA tabla con este título. No generes otro bloque que repita la información.

   | Campo del formulario | Información final |
   |---|---|
   | Tema central y postura del autor | [Tema delimitado y postura final, integrados con claridad] |
   | Objetivo del artículo | [Objetivo general final] |
   | Pregunta de reflexión | [Pregunta final confirmada] |
   | Enfoque o perspectiva teórica | [Enfoque final y delimitación esencial] |
   | Autores / teorías de referencia | [Referentes confirmados, separados por punto y coma] |

REGLAS FINALES:
- Mantén coherencia entre tema, postura, pregunta, objetivo, enfoque y autores.
- No propongas nuevas alternativas ni cambies decisiones confirmadas.
- Si falta una decisión, escribe [POR DEFINIR: dato necesario].
- No inventes autores, obras, citas, DOI ni referencias.
- Mantén cada celda directa y lista para copiar.
- Indica al usuario que copie la tabla en la sección "2. Datos del Artículo de Reflexión" antes de generar Redacción.
- Confirma que la PREPARACIÓN ha terminado.
- No preguntes con qué sección desea comenzar.

Nivel: ${form.nivel || "[nivel]"} | Norma: ${form.citacion || "APA 7.ª edición"} | Idioma: ${form.idioma || "Español"}.`,

   // ─────────────────────────────────────────────────────────────────
    // ── FASE 2: REDACCIÓN ────────────────────────────────────────────
    // ─────────────────────────────────────────────────────────────────

    "Introducción": (form) => `Actúa como un ensayista y académico riguroso.

Redacta la INTRODUCCIÓN para el artículo de reflexión.
Tema: "${form.temaRf || "[tema]"}"
Objetivo: "${form.objetivoRf || "[objetivo]"}"
Pregunta: "${form.preguntaRf || "[pregunta]"}"

Instrucciones de redacción:
1. Inicia presentando el tema central de manera atractiva (evitando clichés).
2. Justifica la relevancia académica y social del tema en la actualidad.
3. Plantea explícitamente la problemática teórica o la pregunta de reflexión.
4. Expone claramente el objetivo del artículo y la ruta que seguirá el texto.

Usa un tono persuasivo, reflexivo y académico. Normas de citación (si aplicas conceptos): ${form.citacion || "APA 7.ª edición"}. Idioma: ${form.idioma || "Español"}.`,

    "Desarrollo argumentativo": (form) => `Actúa como especialista en redacción de artículos de reflexión de la Facultad de ${form.facultad || "[facultad]"}.

Escribe la sección principal (DESARROLLO ARGUMENTATIVO) basándote en:
Postura/Enfoque: "${form.enfoqueRf || "[enfoque]"}"
Autores de referencia: "${form.autoresRf || "[autores]"}"
Pregunta central: "${form.preguntaRf || "[pregunta]"}"

Requisitos de la sección:
- Divide el texto en 2 o 3 subtítulos temáticos coherentes.
- Realiza un análisis crítico del tema, no un mero resumen.
- Discute las teorías o enfoques mencionados.
- Interpreta a los autores relevantes, contrastando ideas (acuerdos y desacuerdos).
- Presenta argumentos propios sustentados en la literatura académica.

Extensión proporcional a un documento de ${form.extension || "tamaño estándar"}. Usa formato ${form.citacion || "APA 7.ª edición"}. Idioma: ${form.idioma || "Español"}.`,

    "Discusión": (form) => `Actúa como pensador crítico y par evaluador académico.

Elabora la DISCUSIÓN para este artículo de reflexión sobre el tema: "${form.temaRf || "[tema]"}" y objetivo: "${form.objetivoRf || "[objetivo]"}"

Instrucciones:
1. Profundiza en el análisis presentado en el desarrollo.
2. Aborda las implicaciones teóricas, éticas o prácticas del tema.
3. Amplía la reflexión crítica, relacionando la problemática teórica con el contexto actual o problemas reales.
4. Identifica las limitaciones de las perspectivas tradicionales y por qué es necesaria esta nueva mirada.

Tono argumentativo y ensayístico. Estilo de citación: ${form.citacion || "APA 7.ª edición"}. Idioma: ${form.idioma || "Español"}.`,

    "Conclusiones": (form) => `Actúa como autor reflexivo cerrando un debate académico.

Elabora las CONCLUSIONES para el artículo de reflexión basado en:
Pregunta de reflexión: "${form.preguntaRf || "[pregunta]"}"
Objetivo: "${form.objetivoRf || "[objetivo]"}"

Instrucciones:
1. Sintetiza las ideas principales discutidas sin repetir información literal del desarrollo.
2. Destaca tu aporte reflexivo (el valor agregado del artículo).
3. Deja claro tu posicionamiento final o postura frente al tema.
4. Propón 2 posibles líneas futuras de análisis o nuevas preguntas que surgen a partir de esta reflexión.

Extensión concisa y contundente. Idioma: ${form.idioma || "Español"}.`,

    "Referencias": (form) => `Actúa como editor de estilo experto en normativas bibliográficas.

Estructura las REFERENCIAS BIBLIOGRÁFICAS a partir de fuentes reales y verificables relacionadas con los autores mencionados: "${form.autoresRf || "[autores]"}" y el tema "${form.temaRf || "[tema]"}".

Instrucciones:
1. Aplica estrictamente el formato ${form.citacion || "APA 7.ª edición"}.
2. Sugiere una variedad de fuentes: artículos científicos, libros fundamentales y capítulos de libro.
3. Asegura actualidad (fuentes de los últimos 5 años, excepto los clásicos teóricos necesarios).
4. Ordena alfabéticamente.
5. No inventes autores, títulos, editoriales, DOI ni datos bibliográficos. Cuando no puedas verificar una fuente, indica qué dato debe buscar el autor.`,

    "Resumen": (form) => `Actúa como experto en redacción de abstracts para revistas indexadas.

Redacta el RESUMEN (Abstract) para el artículo de reflexión.
Tema: "${form.temaRf || "[tema]"}"
Enfoque: "${form.enfoqueRf || "[enfoque]"}"
Objetivo: "${form.objetivoRf || "[objetivo]"}"

Instrucciones:
1. Extensión: Entre 150 y 250 palabras. Un solo párrafo.
2. Estructura implícita:
   - Tema central y problemática.
   - Enfoque teórico o perspectiva adoptada.
   - Argumento principal desarrollado.
   - Conclusión general o aporte reflexivo.
3. Traduce este resumen al inglés (Abstract) de manera profesional.

Autor: ${form.nombre || "el autor"} — ${form.facultad || "[facultad]"}. Idioma: ${form.idioma || "Español"}.`,

    "Palabras clave": (form) => `Actúa como especialista en indexación académica.

Formula las PALABRAS CLAVE para el artículo de reflexión sobre:
Tema: "${form.temaRf || "[tema]"}"
Enfoque: "${form.enfoqueRf || "[enfoque]"}"

Instrucciones:
1. Proporciona entre 3 y 6 términos clave.
2. Usa lenguaje estandarizado (tesauros disciplinares si aplica).
3. Incluye la traducción exacta al inglés (Keywords).
4. Presenta las palabras separadas por punto y coma (;).

Idioma base: ${form.idioma || "Español"}.`,

    "Títulos propuestos": (form) => `Actúa como editor jefe de la revista ${form.revista || "[revista]"}.

Genera 5 opciones de TÍTULO para el artículo de reflexión con:
Tema: "${form.temaRf || "[tema]"}"
Pregunta/Objetivo: "${form.preguntaRf || "[pregunta/objetivo]"}"
Enfoque: "${form.enfoqueRf || "[enfoque]"}"

Características de los títulos:
- Deben ser claros, atractivos y sugerentes (propios de un artículo reflexivo o de ensayo).
- Deben reflejar la postura o enfoque crítico del autor.
- Puedes usar el formato "Título creativo: subtítulo descriptivo".
- Ejemplo de estilo: “La transformación digital de las bibliotecas: una reflexión desde la gestión del conocimiento”.

Presenta las 5 opciones enumeradas en ${form.idioma || "Español"}.`,
};
