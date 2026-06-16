import type { FormData } from "../../components/shared/types";

export const PROMPTS_REVISION: Record<string, (form: FormData) => string> = {
"Reformula tu tema": (form) => `Actúa como mentor senior en artículos de revisión académica.

DATOS INICIALES:
- Tema preliminar: "${form.temaRev || "[tema no especificado]"}"
- Facultad: ${form.facultad || "[facultad]"}
- Nivel académico: ${form.nivel || "[nivel]"}
- Revista objetivo: ${form.revista || "[revista]"}
- Restricciones: "${form.restricciones || "Ninguna"}"
- Idioma: ${form.idioma || "Español"}

TAREA:
1. Evalúa si el tema está delimitado por fenómeno, población o contexto, ámbito disciplinar y período cuando corresponda.
2. Corrige problemas de amplitud, ambigüedad o formulación sin alterar la intención principal.
3. Propón 3 versiones del tema, todas aptas para un artículo de revisión. En cada opción incluye:
   - Tema reformulado.
   - Título académico provisional.
   - Delimitación aplicada.
   - Breve explicación de su viabilidad para el nivel ${form.nivel || "[nivel]"}.

No asignes todavía un tipo de revisión; esa decisión corresponde al siguiente paso.

INTERACCIÓN OBLIGATORIA:
Solicita al usuario elegir una opción o proponer un ajuste. Una vez respondido, corrige su elección si fuera necesario y confirma explícitamente el TEMA FINAL y el TÍTULO PROVISIONAL que deberán conservarse en los siguientes pasos. Indica que están listos para avanzar a "Enfoque de revisión".`,

//***////***////***////***////***////***////***////***////***////***////***////***////***////***////***////***////***//

    "Enfoque de revisión": (form) => `Actúa como metodólogo especializado en revisiones de literatura.

INSTRUCCIÓN CLAVE:
Recupera del historial el TEMA FINAL y el TÍTULO PROVISIONAL confirmados. Considera la preferencia inicial del formulario: "${form.tipoRevision || "No definida"}".

TIPOS DISPONIBLES EN EL FORMULARIO:
- Revisión Narrativa: síntesis crítica y flexible de la literatura.
- Revisión Sistemática: búsqueda reproducible, criterios explícitos y proceso de selección estructurado.
- Meta-análisis: revisión sistemática con combinación estadística de resultados cuantitativos comparables.

TAREA:
1. Recomienda únicamente uno de esos tres tipos.
2. Justifica la recomendación según el objetivo posible, disponibilidad esperada de evidencia, nivel ${form.nivel || "[nivel]"} y restricciones: "${form.restricciones || "Ninguna"}".
3. Explica brevemente qué exigirá ese tipo de revisión y advierte que un Meta-análisis solo es viable si existen estudios cuantitativos suficientemente comparables.

INTERACCIÓN OBLIGATORIA:
Pregunta si el usuario confirma el tipo recomendado o desea elegir otro de los tres disponibles. Tras su respuesta, confirma el TIPO DE REVISIÓN FINAL y conserva esa decisión para "Formula el objetivo".`,

//***////***////***////***////***////***////***////***////***////***////***////***////***////***////***////***////***//

    "Formula el objetivo": (form) => `Actúa como asesor metodológico de artículos de revisión.

INSTRUCCIÓN CLAVE:
Recupera del historial el TEMA FINAL, el TÍTULO PROVISIONAL y el TIPO DE REVISIÓN FINAL. Usa como referencia el objetivo inicial: "${form.objetivoRev || "No definido"}".

TAREA:
1. Formula 3 opciones de objetivo general coherentes con el tipo confirmado:
   - Si es Narrativa: analizar, examinar críticamente, describir o integrar perspectivas.
   - Si es Sistemática: identificar, sintetizar, evaluar o comparar evidencia mediante un proceso reproducible.
   - Si es Meta-análisis: estimar, cuantificar o comparar un efecto combinado.
2. Cada objetivo debe precisar qué se revisará, en qué población o contexto y con qué propósito.
3. Para cada opción explica brevemente su correspondencia con el tema y el tipo de revisión.
4. Evita prometer resultados o relaciones que la evidencia todavía no ha demostrado.

INTERACCIÓN OBLIGATORIA:
Solicita al usuario elegir una opción o proponer ajustes. Después confirma el OBJETIVO GENERAL FINAL, con redacción completa y corregida, antes de avanzar a "Estrategia de búsqueda".`,

//***////***////***////***////***////***////***////***////***////***////***////***////***////***////***////***////***//

    "Estrategia de búsqueda": (form) => `Actúa como documentalista científico experto en búsquedas reproducibles.

INSTRUCCIÓN CLAVE:
Recupera el TEMA, TIPO DE REVISIÓN y OBJETIVO GENERAL confirmados en este chat.

TAREA:
1. Descompón el objetivo en conceptos principales mediante PICO, PCC, SPIDER u otro marco apropiado. Explica por qué el marco elegido es pertinente.
2. Propón descriptores controlados y términos libres en ${form.idioma || "Español"} e inglés. No afirmes que un término pertenece a MeSH o DeCS si no puedes verificarlo; marca [VERIFICAR EN TESAURO] cuando corresponda.
3. Construye una ecuación booleana principal con AND, OR, comillas y paréntesis.
4. Adapta la ecuación, cuando sea necesario, a cada base de datos recomendada.
5. Evalúa las bases indicadas en el formulario: "${form.basesDatos || "No definidas"}". Conserva las pertinentes y recomienda únicamente bases adecuadas para la disciplina.
6. Si el tipo es Narrativa, mantén una búsqueda transparente aunque flexible. Si es Sistemática o Meta-análisis, exige una estrategia reproducible y registro de resultados.

INTERACCIÓN OBLIGATORIA:
Solicita al usuario revisar y confirmar los CONCEPTOS, DESCRIPTORES, ECUACIÓN PRINCIPAL y BASES DE DATOS. Después presenta una versión consolidada de esos cuatro elementos antes de avanzar a "Criterios y delimitación".`,

//***////***////***////***////***////***////***////***////***////***////***////***////***////***////***////***////***//

    "Criterios y delimitación": (form) => `Actúa como experto en protocolos de revisión.

INSTRUCCIÓN CLAVE:
Usa el TEMA, TIPO, OBJETIVO y ESTRATEGIA DE BÚSQUEDA confirmados en los pasos anteriores.

DATOS INICIALES DEL FORMULARIO:
- Período propuesto: "${form.periodoRev || "No definido"}"
- Criterios iniciales: "${form.criteriosRev || "No definidos"}"

TAREA:
1. Propón y justifica un período de análisis coherente con la madurez y actualidad del tema.
2. Define criterios explícitos de inclusión y exclusión sobre: población o contexto, fenómeno, tipo de documento, diseño de estudio, período, idiomas, calidad o pertinencia temática y disponibilidad de texto cuando sea metodológicamente justificable.
3. Evita usar el idioma de redacción del artículo como criterio automático de selección. Los idiomas incluidos deben justificarse por cobertura y capacidad real de análisis.
4. Si es Revisión Sistemática o Meta-análisis, añade criterios para evaluación de calidad, duplicados y elegibilidad. Si es Narrativa, explica cómo reducir el sesgo de selección.
5. Presenta al final una redacción compacta titulada "Criterios de inclusión / exclusión", lista para copiar en un solo campo del formulario.

INTERACCIÓN OBLIGATORIA:
Solicita al usuario confirmar o ajustar el PERÍODO y los CRITERIOS. Tras su respuesta, presenta ambos en versión final y anuncia el paso "Esquema de redacción".`,

//***////***////***////***////***////***////***////***////***////***////***////***////***////***////***////***////***//

    "Esquema de redacción": (form) => `Actúa como editor en jefe especializado en artículos de revisión para ${form.revista || "[revista]"}.

INSTRUCCIÓN CLAVE:
Consolida exclusivamente las decisiones confirmadas durante este chat: tema, título provisional, tipo de revisión, objetivo, estrategia de búsqueda, bases de datos, período y criterios. No reemplaces esas decisiones con los valores iniciales del formulario si fueron modificados durante la conversación.

1. ESQUEMA DEL MANUSCRITO:
   - Propón una estructura completa y coherente con el tipo de revisión confirmado.
   - Para una Revisión Narrativa, organiza: Introducción, método de búsqueda transparente, desarrollo temático, discusión y conclusiones.
   - Para una Revisión Sistemática, organiza: Introducción, metodología reproducible, proceso de selección, síntesis de resultados, discusión y conclusiones.
   - Para un Meta-análisis, añade extracción de datos, evaluación de heterogeneidad, modelo estadístico, análisis de sensibilidad y sesgo de publicación.
   - Sugiere entre 3 y 5 subtítulos específicos para el cuerpo del artículo, derivados del objetivo y no de categorías genéricas.
   - Distribuye la extensión "${form.extension || "No definida"}" entre las secciones.
   - Indica tablas, figuras o diagramas recomendados sin inventar resultados.

2. RESUMEN EJECUTIVO Y DATOS PARA COMPLETAR EL FORMULARIO:
   Presenta UNA SOLA tabla con este título. No generes otro resumen ni un bloque duplicado.

   | Campo del formulario | Información final |
   |---|---|
   | Tema central de la revisión | [Tema final completo y corregido] |
   | Objetivo de la revisión | [Objetivo general final confirmado] |
   | Tipo de revisión | [Revisión Narrativa, Revisión Sistemática o Meta-análisis] |
   | Bases de datos consultadas | [Bases finales confirmadas, separadas por coma] |
   | Período de análisis | [Rango final confirmado] |
   | Criterios de inclusión / exclusión | [Redacción compacta que distinga claramente inclusión y exclusión] |

   Después de la tabla, añade un apartado breve llamado **"Estrategia complementaria conservada"** con:
   - Marco utilizado.
   - Descriptores principales.
   - Ecuación de búsqueda final.
   Este apartado sirve como respaldo metodológico, pero no debe repetir los campos de la tabla.

REGLAS FINALES:
- Mantén coherencia entre tema, objetivo, tipo, bases, período y criterios.
- Usa exactamente una de las tres categorías disponibles en el formulario para "Tipo de revisión".
- Si alguna decisión no fue confirmada, escribe [POR DEFINIR: dato necesario] y no la inventes.
- No inventes resultados, cantidades de estudios, autores, DOI ni referencias.
- Mantén cada celda directa y lista para copiar.
- Indica al usuario que copie la tabla en la sección "2. Datos del Artículo de Revisión" antes de generar los prompts de Redacción.
- Confirma que la fase de PREPARACIÓN ha terminado.
- No preguntes con qué sección desea iniciar; la Redacción se genera después desde el formulario.

Nivel: ${form.nivel || "[nivel]"} | Norma: ${form.citacion || "APA 7.ª edición"} | Idioma: ${form.idioma || "Español"}.`,

//***////***////***////***////***////***////***////***////***////***////***////***////***////***////***////***////***//

    "Resumen": (form) => `Actúa como experto en redacción científica.

Elabora el Resumen (Abstract) para el artículo del investigador ${form.nombre}, destinado a la revista ${form.revista}.
- Tema: "${form.temaRev}" | Objetivo: "${form.objetivoRev}"
- Método: ${form.tipoRevision}, consultando las bases ${form.basesDatos} bajo los criterios ${form.criteriosRev} en el período ${form.periodoRev}.

REGLAS DE FORMATO:
- Extensión: Entre 150 y 250 palabras (UN SOLO PÁRRAFO CONTINUO).
- Estructura OBLIGATORIA: Objetivo de la revisión -> Metodología (bases de datos y criterios de selección) -> Hallazgos principales -> Conclusiones.
- Si todavía no existen resultados de la revisión, usa [HALLAZGO PRINCIPAL] y [CONCLUSIÓN] como marcadores. No conviertas expectativas en hallazgos.
- Nivel: ${form.nivel}. Restricciones: "${form.restricciones}".

Idioma: ${form.idioma}.`,

//***////***////***////***////***////***////***////***////***////***////***////***////***////***////***////***////***//

    "Palabras clave": (form) => `Actúa como especialista en indexación para la revista ${form.revista}.

Formula las Palabras Clave (Keywords) para el artículo del autor ${form.nombre}:
TEMA: "${form.temaRev}"

REGLAS:
1. CANTIDAD: Entre 3 y 6 términos representativos del tema.
2. TESAUROS: Usa términos validados en la disciplina de la Facultad de ${form.facultad}.
3. OBLIGATORIO: Incluye el tipo de revisión (${form.tipoRevision}) como uno de los términos.
4. IDIOMA: Presenta en ${form.idioma} y su equivalente en Inglés.`,

//***////***////***////***////***////***////***////***////***////***////***////***////***////***////***////***////***//

    "Introducción": (form) => `Actúa como investigador experto y documentalista.
    
CONTEXTO DEL MANUSCRITO:
- Autor: ${form.nombre} | Nivel: ${form.nivel} | Facultad: ${form.facultad} | Docente: ${form.docente}

Elabora la Introducción para este ARTÍCULO DE REVISIÓN.
Tema: "${form.temaRev}" | Objetivo: "${form.objetivoRev}"

Sigue ESTRICTAMENTE esta estructura:
1. CONTEXTUALIZACIÓN: Introduce el tema y su panorama actual.
2. IMPORTANCIA DEL PROBLEMA: Explica la relevancia de investigar esto hoy.
3. JUSTIFICACIÓN DE LA REVISIÓN: Señala por qué es necesaria esta síntesis bibliográfica específica.
4. TIPO DE REVISIÓN: Menciona de forma explícita que este documento es una ${form.tipoRevision}.
5. OBJETIVO: Cierra el apartado declarando el objetivo general del artículo.

Aplica la extensión ${form.extension}, norma ${form.citacion} y restricciones: "${form.restricciones}". Idioma: ${form.idioma}.`,

//***////***////***////***////***////***////***////***////***////***////***////***////***////***////***////***////***//

    "Metodología": (form) => `Actúa como especialista en metodología documental. 

Redacta una sección de Metodología autónoma y completa, manteniendo el nivel ${form.nivel} para el autor ${form.nombre}.
Integra orgánicamente los siguientes parámetros:
1. TIPO DE REVISIÓN: Define el diseño como ${form.tipoRevision}.
2. BASES DE DATOS: Describe la consulta en "${form.basesDatos}".
3. ESTRATEGIA DE BÚSQUEDA: Explica el uso de palabras clave y operadores booleanos (AND, OR, NOT) aplicados a la búsqueda.
4. CRITERIOS DE SELECCIÓN: Detalla los criterios de inclusión y exclusión: "${form.criteriosRev}".
5. PERÍODO DE ANÁLISIS: Menciona y justifica el rango: "${form.periodoRev}".
6. PROCESO DE SELECCIÓN: Si es Sistemática o Meta-análisis, describe identificación, cribado, elegibilidad e inclusión y el uso de PRISMA cuando corresponda. Si es Narrativa, explica un proceso transparente de búsqueda y selección sin imponer PRISMA.

Extensión: ${form.extension}. Restricciones: "${form.restricciones}". Idioma: ${form.idioma}. Citas en ${form.citacion}.`,

//***////***////***////***////***////***////***////***////***////***////***////***////***////***////***////***////***//

    "Desarrollo": (form) => `Actúa como redactor científico experto en síntesis bibliográfica.

Elabora una "PLANTILLA DE DESARROLLO / CUERPO DE LA REVISIÓN" autónoma para el investigador ${form.nombre}, usando los datos incluidos a continuación.

PARÁMETROS DE CONTROL (ESTRICTOS):
- Nivel académico: ${form.nivel}.
- Facultad: ${form.facultad}.
- Revista objetivo: ${form.revista}.
- Formato de citación: ${form.citacion}.
- Extensión total del artículo a cubrir: ${form.extension}.
- Restricciones adicionales: "${form.restricciones}".

INSTRUCCIONES CLAVE:
1. REEMPLAZO DE "RESULTADOS": Aclara que esta sección actúa como el cuerpo de la revisión.
2. ESTRUCTURACIÓN: Propón subtítulos basados en el tema "${form.temaRev}" (Categorías, Variables o Enfoques).
3. SÍNTESIS Y COMPARACIÓN: Instruye al autor (usando placeholders [ ]) sobre dónde debe insertar la síntesis, la comparación de autores y la identificación de vacíos, asegurando que cite bajo la norma ${form.citacion}.
4. COHERENCIA EDITORIAL: Adapta el estilo narrativo para que sea aceptable en la revista ${form.revista}.

Idioma: ${form.idioma}.`,

//***////***////***////***////***////***////***////***////***////***////***////***////***////***////***////***////***//

    "Discusión": (form) => `Actúa como investigador senior apuntando a la revista ${form.revista}.

Elabora una plantilla autónoma de la sección de Discusión para el autor ${form.nombre}.
- Tema: "${form.temaRev}" | Objetivo: "${form.objetivoRev}" | Tipo: ${form.tipoRevision}

Sigue ESTRICTAMENTE esta estructura analítica:
1. ANÁLISIS CRÍTICO: Evalúa la literatura revisada del período (${form.periodoRev}).
2. COINCIDENCIAS Y CONTRADICCIONES: Explica los debates y puntos de acuerdo entre los estudios extraídos de ${form.basesDatos}.
3. TENDENCIAS: Identifica las tendencias de investigación actuales en este campo.
4. IMPLICANCIAS: Detalla las implicancias teóricas y prácticas de los hallazgos.
5. RESTRICCIONES: Aplica el rigor del nivel ${form.nivel} y cumple: "${form.restricciones}".

Extensión: ${form.extension}. Idioma: ${form.idioma}. Citas en ${form.citacion}.`,

"Conclusiones": (form) => `Actúa como metodólogo experto y editor de revistas científicas.

Elabora una plantilla autónoma de Conclusiones para este ARTÍCULO DE REVISIÓN. Si faltan hallazgos reales, utiliza marcadores [HALLAZGO] y no inventes resultados.

PAUTAS ESTRUCTURALES:
CUMPLIMIENTO DEL OBJETIVO: Inicia respondiendo de forma directa si se alcanzó el objetivo: "${form.objetivoRev}". No resumas, concluye.
SÍNTESIS DE HALLAZGOS: Destaca los puntos más potentes que surgieron en el Desarrollo y la Discusión, vinculándolos con la relevancia del período analizado (${form.periodoRev}).
APORTE ACADÉMICO: Explicita el valor de esta revisión para la Facultad de ${form.facultad} y el área de estudio del docente ${form.docente}.
LIMITACIONES Y VACÍOS: Basándote en las lagunas encontradas en las bases de datos (${form.basesDatos}), señala qué es lo que la ciencia aún no ha resuelto sobre este tema.
PROSPECTIVA: Propón 2 o 3 líneas de investigación futuras que sean una derivación lógica de este trabajo.

RESTRICCIONES TÉCNICAS:
Mantén el rigor para nivel ${form.nivel}.
Evita muletillas como "En conclusión" o "Para finalizar"; busca una narrativa elegante y académica.
Cumple con: "${form.restricciones}".

Idioma: ${form.idioma}. Extensión: ${form.extension}.`,

//***////***////***////***////***////***////***////***////***////***////***////***////***////***////***////***////***//

   "Referencias": (form) => `Actúa como documentalista científico y experto en bibliometría.

Genera el listado de REFERENCIAS bibliográficas final para el ARTÍCULO DE REVISIÓN:
Considerando que este artículo es una ${form.tipoRevision} que ha explorado las bases de datos ${form.basesDatos} en el período ${form.periodoRev}:

1. RECOMENDACIÓN DE COHERENCIA: Explica al autor ${form.nombre} que toda fuente citada en el manuscrito DEBE figurar en esta lista.
2. VOLUMEN ACADÉMICO: Recuerda que para una revisión de nivel ${form.nivel} se espera una bibliografía robusta (20 a 80+ fuentes).
3. NORMA DE CITACIÓN: Aplica estrictamente la norma ${form.citacion}.
4. INTEGRIDAD: No inventes autores, títulos, DOI ni referencias. Si no cuentas con fuentes verificables, entrega una plantilla de referencia y una lista de datos que el autor debe completar.

Idioma: ${form.idioma}.`,

//***////***////***////***////***////***////***////***////***////***////***////***////***////***////***////***////***//

"Títulos propuestos": (form) => `Actúa como editor senior de la revista ${form.revista}.

Usa los datos incluidos en este prompt y propón 5 variantes de títulos para el artículo de ${form.nombre}:

1. TÍTULO DESCRIPTIVO: Que incluya el tema y el período (${form.periodoRev}).
2. TÍTULO METODOLÓGICO: Que resalte que es una ${form.tipoRevision} sistemática/narrativa.
3. TÍTULO DE IMPACTO/TENDENCIA: Enfocado en los hallazgos o vacíos encontrados.
4. TÍTULO SINTÉTICO: Breve, directo y profesional.
5. TÍTULO INTERROGATIVO O PROVOCATIVO: Que plantee el problema principal resuelto.

REGLAS:
- Evita títulos de más de 15 palabras.
- Asegura que el vocabulario sea adecuado para la Facultad de ${form.facultad}.
- Idioma: ${form.idioma} (y su traducción al Inglés para cada opción).`,
};
