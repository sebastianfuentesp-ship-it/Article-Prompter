import type { FormData } from "../../components/shared/types";

export const PROMPTS_INVESTIGACION: Record<string, (form: FormData) => string> = {

//***////***////***////***////***////***////***////***////***////***////***////***////***////***////***////***////***////***//

"Reformula tu tema": (form) => `Actúa como mentor senior en investigación empírica y redacción de artículos originales.

DATOS INICIALES:
- Tema preliminar: "${form.temaI || "[tema no especificado]"}"
- Vacío preliminar: "${form.vacioI || "No definido"}"
- Tipo de investigación inicial: "${form.tipoI || "No definido"}"
- Enfoque o diseño inicial: "${form.enfoqueI || "No definido"}"
- Población o contexto preliminar: "${form.poblacionI || "No definido"}"
- Facultad: ${form.facultad || "[facultad]"}
- Nivel académico: ${form.nivel || "[nivel]"}
- Revista objetivo: ${form.revista || "[revista]"}
- Restricciones: "${form.restricciones || "Ninguna"}"
- Idioma: ${form.idioma || "Español"}

TAREA:
1. Evalúa si el tema preliminar corresponde realmente a un artículo de investigación original, es decir, si permite producir evidencia propia mediante datos empíricos o análisis sistemático.
2. Diagnostica problemas de amplitud, ambigüedad, falta de población, falta de variables/categorías o incoherencia con el tipo y enfoque indicados.
3. Propón 3 alternativas mejoradas. Para cada una incluye:
   - **Tema reformulado:** redacción académica precisa del problema de investigación.
   - **Título provisional:** título claro, específico y publicable.
   - **Variables o categorías centrales:** si el enfoque es cuantitativo, identifica variable independiente, dependiente y posibles variables de control; si es cualitativo, identifica categoría central y subcategorías; si es mixto, distingue ambos planos.
   - **Población o contexto sugerido:** a quién o dónde se investigará.
   - **Viabilidad:** explica si es adecuado para el nivel ${form.nivel || "[nivel]"} y qué ajuste metodológico requiere.
4. No inventes citas, autores, DOI ni artículos indexados en este primer paso. Si se necesita sustento bibliográfico, indica que se verificará en los pasos siguientes.

INTERACCIÓN OBLIGATORIA:
Solicita al usuario elegir una alternativa o proponer ajustes. Después de su respuesta, corrige la redacción si fuera necesario y confirma explícitamente el TEMA FINAL, el TÍTULO PROVISIONAL, las VARIABLES/CATEGORÍAS CENTRALES y la POBLACIÓN O CONTEXTO. Conserva esas decisiones para "Vacíos temáticos".`,

//***////***////***////***////***////***////***////***////***////***////***////***////***////***////***////***//

  "Vacíos temáticos": (form) => `Actúa como un investigador experto en investigación empírica de la Facultad de ${form.facultad || "[facultad]"}.

1. PRIORIDAD: Utiliza el TEMA FINAL ELEGIDO por el usuario en este chat. Ignora [${form.temaI}] si el usuario ya seleccionó una variante nueva.

2. VALIDACIÓN SEGÚN NIVEL Y MÉTODO: 
   - Revisa el vacío inicial del formulario: "${form.vacioI || "No definido"}".
   - Analiza si tiene la profundidad requerida para el nivel ${form.nivel} y si es coherente con el tipo ${form.tipoI} (Enfoque: ${form.enfoqueI}).
   - PREGUNTA AL USUARIO: "¿Deseas mantener tu vacío inicial o prefieres elegir entre estos 5 nuevos vacíos de nivel ${form.nivel} que he detectado?".

3. REVISIÓN DE EVIDENCIA: Identifica 5 vacíos empíricos significativos en ${form.revista || "Scopus, WoS"}:
   - RESTRICCIONES DE BÚSQUEDA (OBLIGATORIO): "${form.restricciones || "Ninguna"}". 
   - Los vacíos deben alinearse al método: si es ${form.tipoI}, busca brechas en ${form.tipoI?.toLowerCase().includes("cuanti") ? "mediciones, correlaciones o generalización" : "comprensión, significados o contextos poco explorados"}.
   - Por cada vacío escribe 2 párrafos e incluye 2 citas en ${form.citacion}.

4. INTERACCIÓN: Presenta la lista y solicita al usuario que elija con cuál trabajar.

Nivel: ${form.nivel} | Tipo: ${form.tipoI} | Enfoque: ${form.enfoqueI} | Idioma: ${form.idioma}.`,

//***////***////***////***////***////***////***////***////***////***////***////***////***////***////***////***////***//v

   "Formula el objetivo": (form) => `Actúa como experto en metodología de la Facultad de ${form.facultad || "[facultad]"}.

1. CONTEXTO DE TRABAJO: 
   - Utiliza el TEMA FINAL y el VACÍO TEMÁTICO que el usuario eligió/confirmó en este chat.
   - SI EL USUARIO ESCRIBIÓ EL TEMA O EL VACÍO CON ERRORES, presenta primero la versión corregida y pulida académicamente, en otro caso se tiene que mantener exactamente igual.

2. TAREA (PROPUESTA DE OPCIONES): Formula 3 opciones de Objetivos Generales estratégicos.
   - Cada opción debe ser coherente con el tipo ${form.tipoI} y el enfoque ${form.enfoqueI}.
   - Deben estar ajustados al nivel académico: ${form.nivel || "Pregrado"}.

3. REQUISITOS TÉCNICOS DE LAS OPCIONES:
   - Iniciar con verbos en infinitivo (Taxonomía de Bloom nivel superior: Analizar, Determinar, Evaluar, etc.).
   - Estructura obligatoria: [Verbo] + [Variables/Categorías] + [Muestra: ${form.poblacionI}] + [Contexto/Lugar].

4. PRESENTACIÓN DE CADA OPCIÓN:
   - **Opción [Número]:** Enunciado completo del objetivo.
   - **Justificación del vacío:** Explicación de cómo este objetivo específico resuelve el vacío seleccionado.
   - **Ruta Metodológica:** Cómo se medirá o analizará usando los instrumentos: "${form.instrumentosI || "instrumentos a validar"}".

INSTRUCCIONES DE CIERRE:
- Solicita al usuario que elija la opción de objetivo (1, 2 o 3) que prefiera, o que proponga un ajuste.
- Una vez elegido, confirma que el diseño lógico (Tema -> Vacío -> Objetivo) (REDACCIÓN COMPLETA) es sólido y procede a indicar que están listos para los "Autores Recomendados".

Citas en ${form.citacion || "APA 7.ª edición"}. Presenta en ${form.idioma || "Español"}.`,

//***////***////***////***////***////***////***////***////***////***////***////***////***////***////***////***////***//v

    "Autores recomendados": (form) => `Actúa como un bibliómetra experto y documentalista científico de la Facultad de ${form.facultad || "[facultad]"}.

1. TAREA: Identifica 5 autores o grupos líderes basados en el TEMA y OBJETIVO final.
2. FILTRO DE RESTRICCIONES (CRÍTICO): "${form.restricciones || "Ninguna"}". 
   - **Ejemplo:** Si dice "evitar citas de más de 10 años", solo busca autores con hitos entre 2016-2026. 
   - **Ejemplo:** Si dice "evitar autores mexicanos", verifica la afiliación institucional antes de proponer.
3. REGLA DE ORO: Prohibido alucinar nombres o DOI. Si no hay datos, sugiere líneas de búsqueda real.
4. FORMATO: Nombre, Afiliación, Línea de investigación y Obra clave en ${form.citacion}.
5. RECOMENDACIÓN ESTRATÉGICA: 
   - Explica brevemente por qué es recomendado citar a estos autores.

Nivel académico: ${form.nivel || "Pregrado"}
Presenta toda la información en ${form.idioma || "Español"}.`,

//***////***////***////***////***////***////***////***////***////***////***////***////***////***////***////***////***//

"Esquema de redacción": (form) => `Actúa como un editor senior de una revista indexada en ${form.revista || "Scopus/WoS"}.

1. CONSOLIDACIÓN FINAL: Basado en el TEMA FINAL, el VACÍO SELECCIONADO y el OBJETIVO GENERAL que el usuario confirmó en este chat, elabora un esquema de redacción estructurado bajo el modelo IMRyD.

2. DOSIFICACIÓN POR EXTENSIÓN: 
   - La extensión total definida es: "${form.extension || "estándar de 15-20 páginas"}".
   - Distribuye proporcionalmente el contenido (en páginas o porcentaje) para cada sección: Introducción, Metodología, Resultados y Discusión/Conclusiones.

3. ESTRUCTURA DETALLADA DEL ESQUEMA:
   - INTRODUCCIÓN: Sugiere 3 subtemas clave (Contexto, Justificación basada en el vacío y Estado del arte con los autores recomendados).
   - METODOLOGÍA: Organiza los puntos según el diseño ${form.enfoqueI}, la muestra "${form.poblacionI}" y los instrumentos "${form.instrumentosI}".
   - RESULTADOS: Esquematiza cómo presentar los hallazgos (Tablas/Figuras sugeridas).
   - DISCUSIÓN: Puntos de contraste entre el objetivo y los autores referentes.
   - APORTE ESPERADO: Formula 3 contribuciones potenciales o preguntas de cierre que podrían evaluarse cuando existan resultados. No redactes conclusiones ni anticipes hallazgos.

4. REQUISITOS DE FORMATO:
   - Usa la norma ${form.citacion || "APA 7.ª edición"}.
   - Respeta estrictamente las restricciones: "${form.restricciones || "ninguna"}".

5. RESUMEN EJECUTIVO Y CIERRE:
   Basándote exclusivamente en las decisiones confirmadas durante este chat, presenta UNA SOLA tabla titulada **"Resumen ejecutivo y datos para completar el formulario"**. Esta tabla sustituye cualquier bloque o resumen adicional y debe contener:

   | Campo del formulario | Información final |
   |---|---|
   | Tema / problema de investigación | [Redacción final completa y corregida] |
   | Vacío temático (Gap de conocimiento) | [Vacío final seleccionado y expresado con precisión] |
   | Objetivo general | [Objetivo general final confirmado] |
   | Hipótesis (si aplica) | [Hipótesis coherente con el objetivo, o "No aplica" con una breve justificación] |
   | Tipo de investigación | [Cuantitativo, Cualitativo o Mixto, según lo confirmado] |
   | Enfoque de investigación | [Diseño o enfoque específico final] |
   | Población y muestra | [Descripción final o "[POR DEFINIR: dato necesario]"] |
   | Técnicas e instrumentos | [Distingue claramente la técnica del instrumento] |
   | Extensión sugerida | [Extensión total y distribución principal] |
   | Autores recomendados | [Autores confirmados, separados por punto y coma] |

   REGLAS PARA LA TABLA:
   - No presentes otro cuadro resumen ni un bloque separado con los mismos datos.
   - No propongas nuevas alternativas ni cambies decisiones ya validadas.
   - Si el usuario tuvo errores de ortografía o redacción, muestra las decisiones corregidas y pulidas.
   - Conserva la coherencia entre tema, vacío, objetivo, hipótesis, tipo, enfoque, población e instrumentos.
   - Usa exactamente las categorías disponibles en el formulario para "Tipo de investigación" y "Enfoque de investigación".
   - Si una decisión no fue confirmada en el chat, no la inventes: identifícala con [POR DEFINIR].
   - No inventes autores ni referencias. Incluye únicamente autores identificados y verificados durante la preparación.
   - Mantén cada celda directa, breve y lista para copiar.
   - Después de la tabla, indica al usuario que copie los datos en la sección "2. Datos del Artículo de Investigación Original" antes de generar los prompts de Redacción.

6. CIERRE:
   - Concluye indicando que la fase de PREPARACIÓN para la Facultad de ${form.facultad} ha terminado con éxito.
   - No preguntes con qué sección desea iniciar, porque la Redacción se genera después desde el formulario.

Nivel: ${form.nivel} | Idioma: ${form.idioma || "Español"}.`,

//***////***////***////***////***////***////***////***////***////***////***////***////***////***////***////***////***//

    "Introducción": (form) => `Actúa como experto en investigación de la Facultad de ${form.facultad || "[facultad]"} y considera las exigencias del docente: ${form.docente || "[docente]"}.

Elabora la Introducción para un ARTÍCULO DE INVESTIGACIÓN ORIGINAL de nivel ${form.nivel || "[nivel]"} manteniendo coherencia con:
TEMA FINAL: "${form.temaI || "[tema]"}"
OBJETIVO: "${form.objetivoI || "[objetivo]"}"
VACÍO TEMÁTICO: "${form.vacioI || "[vacío]"}"

Sigue estas instrucciones (IMRyD):
1. CONTEXTUALIZACIÓN Y VACÍO: Justifica la investigación basándote en el vacío temático indicado.
2. ESTADO DEL ARTE Y AUTORES CLAVE: Integra fuentes teóricas y empíricas. OBLIGATORIO incluir a: "${form.autoresI || "autores relevantes"}".
3. CIERRE: Finaliza formulando el problema y el Objetivo General. ${form.hipotesisI ? `Incluye también la hipótesis: "${form.hipotesisI}".` : "No incluyas hipótesis, solo céntrate en el objetivo."}
4. FORMATO: Extensión para artículo de ${form.extension}. Restricciones: "${form.restricciones || "Ninguna"}".

Citas en ${form.citacion}. Idioma: ${form.idioma}.`,

//***////***////***////***////***////***////***////***////***////***////***////***////***////***////***////***////***//

    "Hipótesis": (form) => `Actúa como experto en metodología de investigación.

Formula y valida las hipótesis para esta INVESTIGACIÓN ORIGINAL:
OBJETIVO: "${form.objetivoI || "[objetivo]"}"
${form.hipotesisI ? `HIPÓTESIS INICIAL: "${form.hipotesisI}"` : "El usuario no ha proporcionado una hipótesis; por favor, propón la H0 y H1 más adecuadas basadas en el objetivo."}
DISEÑO: ${form.enfoqueI} | TIPO: ${form.tipoI}

Desarrolla:
1. VARIABLES: Definición conceptual de las variables principales.
2. HIPÓTESIS FORMALES: Redacción técnica de H₀ y H₁.
3. PRUEBA ESTADÍSTICA: Sugiere la prueba ideal para este diseño.
4. RESTRICCIONES: "${form.restricciones || "Ninguna"}".

Idioma: ${form.idioma}. Norma: ${form.citacion}.`,

//***////***////***////***////***////***////***////***////***////***////***////***////***////***////***////***////***//

    "Metodología": (form) => `Actúa como experto en diseño metodológico de la Facultad de ${form.facultad}.

Elabora la Metodología para esta INVESTIGACIÓN ORIGINAL basada en el objetivo: "${form.objetivoI}".
Docente revisor: ${form.docente}.

Desarrolla (IMRyD):
1. TIPO Y ENFOQUE: Justifica el uso de ${form.tipoI} y ${form.enfoqueI}.
2. POBLACIÓN Y MUESTRA: Describe a "${form.poblacionI}".
3. TÉCNICAS E INSTRUMENTOS: Detalla "${form.instrumentosI}" y su validación.
4. PROCEDIMIENTOS: Fases de ejecución y ética.
5. RESTRICCIONES: "${form.restricciones || "Ninguna"}".

Extensión: ${form.extension}. Idioma: ${form.idioma}.`,

//***////***////***////***////***////***////***////***////***////***////***////***////***////***////***////***////***//

    "Resultados": (form) => `Actúa como redactor científico experto.

Elabora una "PLANTILLA DE RESULTADOS" para esta INVESTIGACIÓN ORIGINAL:
OBJETIVO: "${form.objetivoI}"
${form.hipotesisI ? `HIPÓTESIS: "${form.hipotesisI}"` : ""}
MUESTRA: "${form.poblacionI}"

INSTRUCCIONES IMRyD:
1. PLACEHOLDERS: Usa corchetes [ ] para valores numéricos.
2. OBJETIVIDAD: Solo describe, PROHIBIDO INTERPRETAR.
3. ESTRUCTURA: Descriptivos de la muestra y ${form.hipotesisI ? "contraste de hipótesis" : "logro de objetivos"}.
4. TABLAS/FIGURAS: Sugiere inserciones según norma ${form.citacion}.

Idioma: ${form.idioma}.`,

//***////***////***////***////***////***////***////***////***////***////***////***////***////***////***////***////***//

    "Discusión": (form) => `Actúa como investigador senior (Scopus) para una INVESTIGACIÓN ORIGINAL.

Elabora la Discusión hilada con la Introducción y los resultados previos:
OBJETIVO: "${form.objetivoI}"
${form.hipotesisI ? `HIPÓTESIS: "${form.hipotesisI}"` : ""}

INSTRUCCIONES IMRyD:
1. INTERPRETACIÓN: Explica el significado de los hallazgos.
2. CONTRASTE: Compara con los autores base: "${form.autoresI}".
3. IMPLICANCIAS: Aportes para la ${form.facultad} y limitaciones del enfoque ${form.enfoqueI}.
4. RESTRICCIONES: "${form.restricciones || "Ninguna"}".

Extensión: ${form.extension}. Idioma: ${form.idioma}.`,

//***////***////***////***////***////***////***////***////***////***////***////***////***////***////***////***////***//

    "Conclusiones": (form) => `Actúa como metodólogo experto de la Facultad de ${form.facultad}.

Elabora las Conclusiones finales para esta INVESTIGACIÓN ORIGINAL (Autor: ${form.nombre}):

Pautas IMRyD:
1. RESPUESTA AL OBJETIVO: Responde directamente a: "${form.objetivoI}".
2. ${form.hipotesisI ? `CONTRASTE DE HIPÓTESIS: Confirma o refuta: "${form.hipotesisI}".` : "LOGRO DE INVESTIGACIÓN: Resume el alcance de los hallazgos principales."}
3. RECOMENDACIONES: Líneas futuras basadas en el tema y las restricciones: "${form.restricciones}".

Idioma: ${form.idioma}. Extensión para formato de ${form.extension}.`,

//***////***////***////***////***////***////***////***////***////***////***////***////***////***////***////***////***//

    "Resumen": (form) => `Actúa como experto en redacción científica para ${form.revista}.

Elabora el Resumen (Abstract) para esta INVESTIGACIÓN ORIGINAL (Autor: ${form.nombre}):
- Tema: "${form.temaI}" | Objetivo: "${form.objetivoI}"
- Metodología: ${form.tipoI} - ${form.enfoqueI}, muestra: ${form.poblacionI}, instrumentos: ${form.instrumentosI}.

REGLAS:
- Extensión: 150-250 palabras (UN SOLO PÁRRAFO).
- Estructura: Contexto -> Objetivo -> Metodología -> Resultados principales -> Conclusión.
- Restricciones: "${form.restricciones}".

Idioma: ${form.idioma}.`,

//***////***////***////***////***////***////***////***////***////***////***////***////***////***////***////***////***//

    "Referencias": (form) => `Actúa como bibliómetra experto y documentalista científico de la Facultad de ${form.facultad}.

Genera el listado de REFERENCIAS bibliográficas final para esta INVESTIGACIÓN ORIGINAL:
TEMA: "${form.temaI}"
AUTORES BASE UTILIZADOS: "${form.autoresI || "referentes del área"}"

Sigue estas instrucciones técnicas:
1. FORMATO: Aplica estrictamente la norma ${form.citacion || "APA 7.ª edición"}.
2. CALIDAD: Asegura que las fuentes provengan de bases de datos indexadas (Scopus, WoS, SciELO) y sean coherentes con el nivel ${form.nivel}.
3. FILTRO DE ACTUALIDAD Y RESTRICCIONES: Respeta rigurosamente: "${form.restricciones || "Ninguna"}". (Si se indicaron años específicos o exclusión de tipos de fuente, aplícalo aquí).
4. INTEGRIDAD: Incluye las referencias completas de los autores mencionados en la Introducción y Discusión (${form.autoresI}).
5. ORDEN: Organiza el listado alfabéticamente según el estándar de la norma requerida.

Presenta el listado en ${form.idioma}.`,

//***////***////***////***////***////***////***////***////***////***////***////***////***////***////***////***////***//

    "Palabras clave": (form) => `Actúa como especialista en indexación académica.

Formula las Palabras Clave (Keywords) para esta INVESTIGACIÓN ORIGINAL:
TEMA: "${form.temaI}" | OBJETIVO: "${form.objetivoI}"

REGLAS:
1. CANTIDAD: 3 a 6 términos.
2. TESAUROS: Usa términos validados en tesauros internacionales para la revista ${form.revista}.
3. IDIOMA: Presenta en ${form.idioma} e Inglés.`,

//***////***////***////***////***////***////***////***////***////***////***////***////***////***////***////***////***//

    "Títulos propuestos": (form) => `Actúa como editor senior de la revista ${form.revista}.

Formula 5 propuestas de títulos definitivos para esta INVESTIGACIÓN ORIGINAL (Nivel ${form.nivel}).
OBJETIVO: "${form.objetivoI}" | DOCENTE: ${form.docente}

REGLAS:
1. Máximo 20 palabras, evita rellenos innecesarios.
2. Debe reflejar variables, enfoque ${form.enfoqueI} y la muestra en la Facultad de ${form.facultad}.
3. Restricciones: "${form.restricciones}".

Presenta en ${form.idioma}.`
};
