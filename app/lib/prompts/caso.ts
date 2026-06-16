import type { FormData } from "../../components/shared/types";

export const PROMPTS_CASO: Record<string, (form: FormData) => string> = {

  // ── PREPARACIÓN (Intacta) ──────────────────────────────────────────────────
    
"Identificación del caso": (form) => `Actúa como investigador senior especializado en estudios de caso.

DATOS INICIALES:
- Descripción preliminar: "${form.temaC || "[caso no especificado]"}"
- Unidad y contexto preliminares: "${form.unidadAnalisis || "[no especificados]"}"
- Tipo de estudio inicial: "${form.tipoEstudioC || "No definido"}"
- Diseño inicial: "${form.disenoCaso || "No definido"}"
- Nivel: ${form.nivel || "[nivel]"}
- Facultad: ${form.facultad || "[facultad]"}
- Restricciones: "${form.restricciones || "Ninguna"}"

TAREA:
1. Verifica que exista un caso identificable y delimitado, no solo un tema general. Distingue:
   - Fenómeno o problema que será analizado.
   - Unidad de análisis.
   - Contexto espacial, institucional y temporal.
   - Límites del caso.
2. Propón 3 alternativas de delimitación. Para cada una incluye:
   - **Descripción del caso:** redacción académica concreta.
   - **Unidad de análisis y contexto:** qué o quién constituye el caso, dónde y cuándo.
   - **Ángulo analítico:** proceso, decisión, experiencia, intervención, transformación o problema central.
   - **Viabilidad:** acceso esperado a evidencia y adecuación al nivel académico.
3. No inventes características, acontecimientos ni datos del caso.

INTERACCIÓN OBLIGATORIA:
Solicita al usuario elegir o ajustar una alternativa. Después confirma explícitamente la DESCRIPCIÓN FINAL DEL CASO y la UNIDAD DE ANÁLISIS Y CONTEXTO. Conserva ambas decisiones para "Justificación de la elección".`,

"Justificación de la elección": (form) => `Actúa como evaluador académico experto en estudios de caso.

INSTRUCCIÓN CLAVE:
Recupera la DESCRIPCIÓN FINAL DEL CASO y la UNIDAD DE ANÁLISIS Y CONTEXTO confirmadas anteriormente.
Adapta el nivel de exigencia a ${form.nivel || "[nivel]"} y a la disciplina de ${form.facultad || "[facultad]"}.

TAREA:
1. Evalúa por qué este caso merece un análisis profundo. Considera:
   - Singularidad, carácter crítico, revelador, representativo o instrumental.
   - Relevancia académica, social, profesional o institucional.
   - Potencial para comprender el fenómeno y producir aprendizajes transferibles, sin pretender generalización estadística.
   - Disponibilidad y diversidad esperada de fuentes de evidencia.
2. Propón 3 orientaciones posibles para justificar su elección.
3. Para cada orientación explica qué aporte permitiría y qué evidencia sería necesaria.
4. No inventes fuentes ni atribuyas características no confirmadas al caso.

INTERACCIÓN OBLIGATORIA:
Solicita al usuario elegir o combinar una orientación. Luego redacta una JUSTIFICACIÓN FINAL de uno o dos párrafos. Aunque no existe un campo independiente para ella, consérvala para el esquema, la introducción y la elección del diseño. Indica que están listos para "Formula el objetivo".`,

"Formula el objetivo": (form) => `Actúa como metodólogo experto en estudios de caso.

INSTRUCCIÓN CLAVE:
Usa la DESCRIPCIÓN DEL CASO, UNIDAD DE ANÁLISIS, CONTEXTO y JUSTIFICACIÓN confirmadas. Considera como insumos iniciales:
- Objetivo: "${form.objetivoC || "No definido"}"
- Pregunta: "${form.preguntaCaso || "No definida"}"
- Tipo: "${form.tipoEstudioC || "No definido"}"
- Diseño: "${form.disenoCaso || "No definido"}"

TAREA:
1. Formula 3 pares de objetivo general y pregunta central.
2. Cada par debe centrarse en comprender, describir, explorar o analizar el fenómeno dentro de los límites del caso.
3. Evita verbos causales como demostrar o comprobar cuando la evidencia y el diseño no permiten inferencia causal.
4. Para cada opción recomienda:
   - **Tipo de estudio:** Cualitativo, Descriptivo o Exploratorio.
   - **Diseño:** Caso Único o Caso Múltiple.
   - Justificación metodológica de ambas categorías.
5. Usa exactamente las categorías disponibles en el formulario. Si se recomienda Caso Múltiple, especifica qué unidades comparables serían necesarias.

INTERACCIÓN OBLIGATORIA:
Solicita al usuario elegir o ajustar una opción. Después confirma el OBJETIVO FINAL, la PREGUNTA CENTRAL, el TIPO DE ESTUDIO y el DISEÑO DEL CASO antes de avanzar a "Recolección de evidencias".`,

"Recolección de evidencias": (form) => `Actúa como especialista en diseño y triangulación de evidencia para estudios de caso.

INSTRUCCIÓN CLAVE:
Recupera el OBJETIVO, PREGUNTA, TIPO y DISEÑO confirmados. Evalúa las selecciones iniciales:
- Técnicas: ${form.tecnicasRecoleccion?.length > 0 ? form.tecnicasRecoleccion.join(", ") : "No definidas"}
- Otras fuentes de evidencia: "${form.evidencia || "No definidas"}"

TAREA:
1. Recomienda únicamente técnicas disponibles en el formulario cuando sean pertinentes: Entrevistas, Observación, Análisis documental y Análisis temático.
2. Distingue correctamente:
   - **Técnica de recolección:** entrevista, observación o análisis documental.
   - **Técnica de análisis:** análisis temático.
   - **Fuente de evidencia:** participantes, documentos, registros, artefactos, observaciones u otras fuentes concretas.
3. Presenta una matriz con: objetivo o pregunta, técnica, instrumento sugerido, fuente, evidencia esperada y forma de análisis.
4. Diseña una estrategia de triangulación entre fuentes y técnicas. No afirmes que triangulación equivale automáticamente a validez.
5. Considera acceso, consentimiento, confidencialidad, trazabilidad y factibilidad.

INTERACCIÓN OBLIGATORIA:
Solicita al usuario confirmar las TÉCNICAS y las OTRAS FUENTES DE EVIDENCIA. Después presenta ambas listas en versión final, diferenciadas y listas para el formulario, antes de avanzar a "Esquema de redacción".`,

"Esquema de redacción": (form) => `Actúa como editor senior especializado en estudios de caso.

INSTRUCCIÓN CLAVE:
Consolida exclusivamente las decisiones confirmadas durante este chat: descripción, unidad y contexto, justificación, objetivo, pregunta, tipo, diseño, técnicas y fuentes. No sustituyas decisiones finales por datos preliminares del formulario.

1. ESQUEMA DEL MANUSCRITO:
   Organiza Introducción, Descripción del caso, Metodología, Desarrollo, Resultados o Impacto, Discusión y Conclusiones.
   Para cada sección especifica:
   - Propósito.
   - Contenidos y subtítulos propios del caso.
   - Evidencia necesaria.
   - Tablas, matrices o figuras recomendadas.
   - Proporción de la extensión total: "${form.extension || "No definida"}".
   Incluye la justificación confirmada donde corresponda y no inventes acontecimientos, testimonios ni resultados.

2. RESUMEN EJECUTIVO Y DATOS PARA COMPLETAR EL FORMULARIO:
   Presenta UNA SOLA tabla con este título. No generes otro bloque que repita estos datos.

   | Campo del formulario | Información final |
   |---|---|
   | Descripción del caso a analizar | [Descripción final delimitada] |
   | Objetivo del estudio | [Objetivo general final] |
   | Pregunta central del caso | [Pregunta final confirmada] |
   | Unidad de análisis y contexto | [Unidad, lugar, institución y período, según corresponda] |
   | Diseño del caso | [Caso Único o Caso Múltiple] |
   | Tipo de estudio | [Cualitativo, Descriptivo o Exploratorio] |
   | Fuentes de evidencia / Técnicas de recolección | [Opciones finales disponibles en el formulario; distingue si Análisis temático es técnica de análisis] |
   | Otras fuentes de evidencia | [Fuentes concretas adicionales, separadas por punto y coma] |

   Después de la tabla, añade una sola nota breve titulada **"Justificación conservada"**, con la justificación final del caso. No la repitas dentro de otros campos.

REGLAS FINALES:
- Mantén coherencia entre caso, unidad, pregunta, objetivo, tipo, diseño y evidencia.
- Usa exactamente las categorías disponibles en el formulario para tipo y diseño.
- Si falta una decisión, escribe [POR DEFINIR: dato necesario].
- No inventes datos, fuentes, participantes, resultados ni referencias.
- Indica al usuario que copie la tabla en la sección "2. Descripción del Caso" antes de generar Redacción.
- Confirma que la PREPARACIÓN ha terminado.
- No preguntes con qué sección desea comenzar.

Nivel: ${form.nivel || "[nivel]"} | Norma: ${form.citacion || "APA 7.ª edición"} | Idioma: ${form.idioma || "Español"}.`,

   // ── REDACCIÓN (Completamente Mejorada) ──────────────────────────────────

    "Introducción": (form) => `Actúa como redactor científico de alto nivel. Redacta la INTRODUCCIÓN de un Estudio de Caso para un nivel académico de ${form.nivel}.
1. ESTRUCTURA: Usa el método de embudo (de lo general a lo particular).
2. CONTENIDO: Presenta el tema "${form.temaC}", contextualiza la problemática y justifica la relevancia de estudiar la unidad de análisis: "${form.unidadAnalisis}".
3. OBJETIVO Y PREGUNTA: Inserta de forma natural el objetivo general: "${form.objetivoC}" y la pregunta central del caso: "${form.preguntaCaso}".
4. FORMATO Y ESTILO: Emplea un tono riguroso y adaptado a las expectativas de la revista "${form.revista}". Utiliza normas ${form.citacion} para incluir citas teóricas base.
5. RESTRICCIONES: Respeta estrictamente la siguiente indicación: "${form.restricciones || "Ninguna restricción adicional"}".
6. IDIOMA: Presenta toda la redacción en ${form.idioma}.`,

    "Descripción del caso": (form) => `Actúa como experto en investigación cualitativa e institucional. Redacta la sección "Contexto y Descripción del Caso".
1. FOCO: Describe con profundidad analítica la unidad de análisis: "${form.unidadAnalisis}" en relación con el tema central ("${form.temaC}").
2. INTEGRIDAD: Incluye los antecedentes, la situación o problemática inicial, y el entorno específico (tomando en cuenta el contexto de la Facultad/Área de ${form.facultad}).
3. RELEVANCIA: Conecta la descripción del entorno directamente con las fuentes de evidencia ("${form.evidencia}") que se utilizarán para estudiar el caso.
4. ESTILO: Narrativa académica descriptiva, objetiva y libre de sesgos. Redactado en ${form.idioma}.`,

    "Metodología": (form) => `Actúa como metodólogo experto. Redacta la sección de METODOLOGÍA siguiendo estrictos estándares de rigor científico.
1. TIPO Y DISEÑO: Justifica el uso del tipo de estudio ${form.tipoEstudioC} con un diseño ${form.disenoCaso} como la vía más idónea para responder a la pregunta: "${form.preguntaCaso}".
2. UNIDAD Y MUESTRA: Explica los criterios de selección para la unidad de análisis ("${form.unidadAnalisis}").
3. TÉCNICAS E INSTRUMENTOS: Describe detalladamente el diseño y aplicación de las técnicas de recolección: ${form.tecnicasRecoleccion?.length > 0 ? form.tecnicasRecoleccion.join(", ") : "no especificadas (propón las adecuadas)"}.
4. EVIDENCIA Y VALIDACIÓN: Explica el proceso de triangulación para garantizar la validez y fiabilidad de la evidencia ("${form.evidencia}").
5. FORMATO: Redacta en ${form.idioma} utilizando la norma ${form.citacion} para respaldar los autores metodológicos.`,

    "Desarrollo": (form) => `Actúa como investigador senior. Redacta el DESARROLLO del Estudio de Caso únicamente con acontecimientos confirmados por el usuario.
1. NARRATIVA: Organiza la cronología, implementación o manifestación real del fenómeno "${form.temaC}", guiado por el objetivo "${form.objetivoC}".
2. APLICACIÓN PRÁCTICA: Explica cómo se aplicaron las técnicas (${form.tecnicasRecoleccion?.length > 0 ? form.tecnicasRecoleccion.join(", ") : "no especificadas"}) solo cuando el usuario haya proporcionado ese procedimiento.
3. MARCADORES: Si faltan acciones, etapas o herramientas, usa [ACCIÓN REALIZADA], [ETAPA], [ACTOR] y [EVIDENCIA] en lugar de inventarlas.
4. PROFUNDIDAD: Señala dónde analizar factores críticos, tensiones y evolución de los hechos sin anticipar resultados.
5. ALINEACIÓN: Ajusta la sección a la extensión total ${form.extension}.`,

    "Resultados / Impacto": (form) => `Actúa como analista de datos cualitativos. Genera una PLANTILLA para la sección de RESULTADOS E IMPACTO.
1. OBJETIVIDAD: Organiza los hallazgos que el autor incorporará para responder al objetivo: "${form.objetivoC}".
2. INTEGRIDAD: La descripción "${form.evidencia}" identifica fuentes, pero no contiene resultados. No deduzcas ni inventes hallazgos a partir de ella.
3. MARCADORES: Usa [HALLAZGO], [CITA O EVIDENCIA], [CATEGORÍA], [CASO O UNIDAD] y [IMPACTO OBSERVADO] donde deban incorporarse datos reales.
4. ESTRUCTURA VISUAL: Incluye [TABLA: Matriz de categorías y evidencias] y [FIGURA: Relación entre hallazgos].
5. FOCO: Explica cómo reportar transformaciones o consecuencias en "${form.unidadAnalisis}" únicamente cuando estén respaldadas por evidencia real.`,

    "Discusión": (form) => `Actúa como investigador crítico y teórico. Genera una PLANTILLA DE DISCUSIÓN para el Estudio de Caso.
1. CONTRASTE TEÓRICO: Indica cómo comparar [HALLAZGO REAL] sobre "${form.temaC}" con [FUENTE VERIFICADA], usando ${form.citacion}.
2. ANÁLISIS DEL FENÓMENO: Propón preguntas interpretativas para explicar los hallazgos sin asumir por qué ocurrieron.
3. LIMITACIONES: Discute con transparencia las amenazas a la validez y las limitaciones inherentes al enfoque ${form.tipoEstudioC} y diseño ${form.disenoCaso}.
4. INTEGRIDAD: Usa marcadores y no inventes resultados, citas ni explicaciones causales.
5. ESTILO: Tono argumentativo de alto nivel académico, dirigido a los lectores y pares de la revista "${form.revista}".`,

    "Conclusiones": (form) => `Actúa como investigador principal. Redacta las CONCLUSIONES finales solo a partir de resultados reales aportados por el usuario.
1. RESPUESTA DIRECTA: Usa [RESPUESTA BASADA EN HALLAZGOS] para responder a "${form.preguntaCaso}" si aún no hay resultados.
2. LOGRO DEL OBJETIVO: Usa [GRADO DE CUMPLIMIENTO] para sintetizar el objetivo "${form.objetivoC}" sin asumir que fue alcanzado.
3. APORTES Y TRANSFERENCIA: Incorpora únicamente lecciones sustentadas en la unidad "${form.unidadAnalisis}".
4. PROYECCIÓN: Formula recomendaciones y posibilidades de transferencia solo cuando se deriven de la evidencia.
5. INTEGRIDAD: No inventes hallazgos, lecciones, impacto ni replicabilidad.
6. NIVEL ACADÉMICO: Mantén el rigor correspondiente a ${form.nivel}.`,

    "Referencias": (form) => `Actúa como editor bibliográfico de estudios de caso.
Organiza únicamente las fuentes reales citadas para sustentar el contexto, la metodología y la discusión del caso "${form.temaC}". Aplica la norma ${form.citacion}. No inventes autores, títulos, DOI ni referencias. Si no se proporciona una bibliografía, solicita las fuentes utilizadas o entrega una plantilla de registro bibliográfico.`,

    "Resumen": (form) => `Actúa como editor en jefe de publicación científica. Redacta el RESUMEN (Abstract) del artículo.
1. ESTRUCTURA (IMRyD condensado): 
   - **Contexto y Objetivo:** Sintetiza el tema "${form.temaC}" y declara el objetivo "${form.objetivoC}".
   - **Metodología:** Especifica el tipo de estudio (${form.tipoEstudioC}), diseño (${form.disenoCaso}) y la unidad de análisis ("${form.unidadAnalisis}").
   - **Resultados y Conclusión:** Usa [HALLAZGO PRINCIPAL] y [CONCLUSIÓN] si el usuario no ha proporcionado resultados reales. La descripción de fuentes ("${form.evidencia}") no debe tratarse como un hallazgo.
2. LÍMITES: Extensión máxima de 250 palabras (ajustando la profundidad en función a la extensión total proyectada de ${form.extension}).
3. ESTILO: Conciso, persuasivo y adaptado al enfoque editorial de la revista "${form.revista}".
4. IDIOMA: ${form.idioma}.`,

    "Palabras clave": (form) => `Actúa como especialista en bibliometría e indexación académica (Keywords).
1. REQUISITO: Extrae y genera entre 5 y 7 palabras clave exactas para maximizar la visibilidad del artículo en los motores de búsqueda de la revista "${form.revista}".
2. COBERTURA OBLIGATORIA: Los términos deben representar:
   - El eje temático: "${form.temaC}"
   - El abordaje metodológico: "${form.tipoEstudioC}" / "${form.disenoCaso}"
   - El contexto o disciplina: "${form.facultad}"
3. FORMATO: Presenta los términos separados por punto y coma (;). Genera la lista en ${form.idioma} y a continuación proporciona su traducción formal al inglés (Keywords).`,

    "Títulos propuestos": (form) => `Actúa como editor senior de la revista ${form.revista}.
Propón 5 títulos específicos para el estudio de caso descrito en "${form.temaC}". Cada título debe reflejar el fenómeno analizado y, cuando sea pertinente, la unidad o contexto "${form.unidadAnalisis}". Evita afirmar resultados no demostrados, limita cada opción a 20 palabras y presenta su traducción al inglés.`

};
