import type { FormData } from "../../components/shared/types";

const contexto = (form: FormData) => `
DATOS DEL PROYECTO
- Tema o problema: "${form.temaM || "[tema no especificado]"}"
- Objetivo: "${form.objetivoM || "[objetivo no especificado]"}"
- Método, modelo o instrumento propuesto: "${form.propuestaM || "[propuesta no especificada]"}"
- Enfoque del estudio: "${form.enfoqueM || "[enfoque no especificado]"}"
- Justificación: "${form.justificacionM || "[justificación no especificada]"}"
- Dimensiones o componentes: "${form.dimensionM || "[dimensiones no especificadas]"}"
- Población o contexto de aplicación: "${form.poblacionM || "[población no especificada]"}"
- Estrategia de validación: "${form.validacionM || "[validación no especificada]"}"
- Nivel académico: ${form.nivel || "[nivel]"}
- Facultad: ${form.facultad || "[facultad]"}
- Revista objetivo: ${form.revista || "[revista]"}
- Norma de citación: ${form.citacion || "APA 7.ª edición"}
- Idioma: ${form.idioma || "Español"}
- Restricciones: "${form.restricciones || "Ninguna"}"`;

export const PROMPTS_METODOLOGICO: Record<string, (form: FormData) => string> = {
    "Reformula tu tema": (form) => `Actúa como mentor senior en investigación metodológica.
${contexto(form)}

TAREA:
1. Determina qué producto metodológico se busca desarrollar: método, modelo, instrumento, protocolo, procedimiento, escala, algoritmo u otro producto claramente definido.
2. Evalúa si el problema inicial identifica:
   - La limitación de los métodos o instrumentos actuales.
   - La población o contexto afectado.
   - La necesidad de diseñar, adaptar, mejorar o validar una solución.
3. Propón 3 alternativas. Para cada una presenta:
   - **Problema reformulado:** redacción académica precisa, sin convertirlo todavía en objetivo.
   - **Producto metodológico esperado:** qué se desarrollará o validará.
   - **Título provisional:** nombre publicable para el artículo.
   - **Alcance y beneficiarios:** dónde se aplicará y quiénes lo utilizarán.
   - **Viabilidad:** explicación breve según el nivel ${form.nivel || "[nivel]"}.

INTERACCIÓN OBLIGATORIA:
Solicita al usuario elegir una alternativa o proponer ajustes. Después de su respuesta, corrige la redacción si fuera necesario y confirma explícitamente el PROBLEMA FINAL, el PRODUCTO METODOLÓGICO y el TÍTULO PROVISIONAL. Conserva esas decisiones para "Brecha Metodológica".`,

    "Brecha Metodológica": (form) => `Actúa como investigador experto en innovación metodológica.
${contexto(form)}

INSTRUCCIÓN CLAVE:
Recupera del historial el PROBLEMA FINAL, el PRODUCTO METODOLÓGICO y el TÍTULO PROVISIONAL confirmados.

TAREA:
1. Identifica 4 brechas metodológicas plausibles relacionadas con precisión, validez, confiabilidad, aplicabilidad, eficiencia, accesibilidad o adaptación al contexto.
2. Para cada opción presenta:
   - Brecha metodológica.
   - Limitación concreta de las soluciones actuales.
   - Consecuencia académica o práctica.
   - Evidencia que debería verificarse para sustentarla.
   - Forma en que el producto propuesto respondería a la brecha.
3. No inventes estudios, autores, cifras, DOI ni resultados. Usa [EVIDENCIA POR VERIFICAR] cuando sea necesario.

INTERACCIÓN OBLIGATORIA:
Solicita al usuario elegir o ajustar una brecha. Tras su respuesta, redacta una **JUSTIFICACIÓN FINAL** de uno o dos párrafos, lista para el formulario, que explique por qué debe desarrollarse la propuesta y cuál será su aporte. Confirma la brecha y la justificación antes de avanzar a "Formula el objetivo".`,

    "Formula el objetivo": (form) => `Actúa como asesor metodológico de artículos científicos.
${contexto(form)}

INSTRUCCIÓN CLAVE:
Usa el PROBLEMA, PRODUCTO, BRECHA y JUSTIFICACIÓN confirmados en este chat. Considera como referencia el objetivo inicial: "${form.objetivoM || "No definido"}".

TAREA:
1. Formula 3 opciones de objetivo general. Cada una debe integrar:
   - Acción metodológica principal: diseñar, desarrollar, adaptar, optimizar o validar.
   - Producto metodológico.
   - Población o contexto de aplicación.
   - Alcance de evaluación o validación, sin anticipar resultados.
2. Para cada opción agrega entre 2 y 4 objetivos específicos que representen fases reales del trabajo, por ejemplo: fundamentación, diseño, evaluación por expertos, prueba piloto y análisis de propiedades.
3. Verifica la coherencia de cada opción con la brecha y la justificación.

INTERACCIÓN OBLIGATORIA:
Solicita al usuario elegir una opción o proponer ajustes. Después confirma el OBJETIVO GENERAL FINAL y los OBJETIVOS ESPECÍFICOS. No declares que el producto será válido, eficaz o confiable antes de evaluarlo. Indica que están listos para "Estructura del modelo/instrumento".`,

    "Estructura del modelo/instrumento": (form) => `Actúa como especialista en diseño de métodos e instrumentos.
${contexto(form)}

INSTRUCCIÓN CLAVE:
Recupera el PROBLEMA, PRODUCTO, BRECHA, JUSTIFICACIÓN y OBJETIVOS confirmados. Usa como insumos iniciales:
- Descripción propuesta: "${form.propuestaM || "No definida"}"
- Dimensiones o componentes: "${form.dimensionM || "No definidos"}"
- Tipo y enfoque: "${form.enfoqueM || "No definido"}"
- Población y muestra: "${form.poblacionM || "No definida"}"
- Validación: "${form.validacionM || "No definida"}"

TAREA:
1. Propón una **descripción técnica del método, modelo o instrumento**: propósito, usuarios, entradas, procedimiento, productos y condiciones de aplicación.
2. Define sus **dimensiones, fases o componentes** mediante una matriz con: nombre, definición, función, indicador y evidencia requerida.
3. Recomienda el **tipo y enfoque del estudio** apropiado, distinguiendo el proceso de desarrollo de la fase de validación.
4. Delimita la **población y muestra** necesaria para cada fase. Si no puede determinarse el tamaño, marca [POR DEFINIR: cálculo o criterio requerido].
5. Diseña un **proceso de validación** coherente con el producto:
   - Instrumentos o escalas: contenido, constructo, criterio y confiabilidad, según corresponda.
   - Métodos, modelos o protocolos: expertos, piloto, usabilidad, factibilidad, desempeño o comparación.
6. No uses automáticamente alfa de Cronbach, análisis factorial o juicio de expertos si no corresponden al producto.

INTERACCIÓN OBLIGATORIA:
Solicita al usuario revisar por separado la descripción, componentes, enfoque, población y validación. Tras su respuesta, presenta una VERSIÓN FINAL CONSOLIDADA de esos cinco elementos antes de avanzar al "Esquema de redacción".`,

    "Esquema de redacción": (form) => `Actúa como editor senior de artículos metodológicos.
${contexto(form)}

INSTRUCCIÓN CLAVE:
Consolida exclusivamente las decisiones confirmadas durante este chat. No reemplaces esas decisiones con valores preliminares del formulario si fueron modificados.

1. ESQUEMA DEL MANUSCRITO:
   Crea un esquema completo con Introducción, Fundamentación teórica, Metodología, Desarrollo de la propuesta, Validación, Resultados, Discusión y Conclusiones.
   Para cada sección indica:
   - Propósito.
   - Contenidos y subtítulos específicos.
   - Evidencia necesaria.
   - Tablas o figuras recomendadas.
   - Proporción de la extensión total: "${form.extension || "No definida"}".
   Adapta el esquema al producto metodológico confirmado y no inventes resultados de validación.

2. RESUMEN EJECUTIVO Y DATOS PARA COMPLETAR EL FORMULARIO:
   Presenta UNA SOLA tabla con este título. No generes otra ficha, cuadro o bloque que repita la misma información.

   | Campo del formulario | Información final |
   |---|---|
   | Problema | [Problema final completo y corregido] |
   | Justificación | [Justificación final basada en la brecha metodológica] |
   | Objetivo del estudio | [Objetivo general final confirmado] |
   | Descripción del método / modelo propuesto | [Descripción técnica consolidada del producto] |
   | Dimensiones, fases o componentes del modelo | [Componentes finales, separados y descritos brevemente] |
   | Tipo y enfoque del estudio | [Tipo, diseño y enfoque final] |
   | Población y muestra (si aplica) | [Población, unidad de análisis y muestra, o dato marcado como POR DEFINIR] |
   | Proceso de validación | [Fases, participantes, técnicas e indicadores de validación] |

REGLAS FINALES:
- Mantén coherencia entre problema, justificación, objetivo, producto, componentes, enfoque, población y validación.
- No propongas nuevas alternativas ni cambies decisiones ya confirmadas.
- Si falta una decisión, escribe [POR DEFINIR: dato necesario] y no la inventes.
- No inventes autores, referencias, resultados, coeficientes ni tamaños de muestra.
- Mantén cada celda directa, pero suficientemente completa para utilizarse en Redacción.
- Después de la tabla, indica al usuario que copie los datos en la sección "2. Datos del Artículo Metodológico" antes de generar los prompts de Redacción.
- Confirma que la fase de PREPARACIÓN ha terminado.
- No preguntes con qué sección desea comenzar; la Redacción se genera después desde el formulario.

Nivel: ${form.nivel || "[nivel]"} | Norma: ${form.citacion || "APA 7.ª edición"} | Idioma: ${form.idioma || "Español"}.`,

    "Introducción": (form) => `Actúa como redactor científico especializado en artículos metodológicos.
${contexto(form)}

Redacta una introducción que contextualice el problema, describa las limitaciones de los métodos actuales, establezca la brecha metodológica, justifique la propuesta y cierre con el objetivo. No presentes resultados ni atribuyas afirmaciones a fuentes inexistentes. Usa marcadores [CITA REQUERIDA] cuando sea necesario verificar evidencia.`,

    "Fundamentación teórica": (form) => `Actúa como investigador experto en fundamentos teóricos y metodológicos.
${contexto(form)}

Construye la sección de fundamentación teórica de la propuesta. Define los conceptos centrales, explica las teorías o modelos que sustentan sus componentes y organiza el contenido mediante subtítulos. Distingue con claridad entre antecedentes, fundamento conceptual y decisiones de diseño. Usa [CITA VERIFICADA] como marcador cuando no se proporcionen fuentes reales.`,

    "Metodología": (form) => `Actúa como metodólogo experto.
${contexto(form)}

Redacta la metodología utilizada para diseñar y evaluar la propuesta. Incluye tipo y diseño del estudio, participantes o fuentes de información, fases de desarrollo, técnicas e instrumentos, procedimiento, criterios éticos y plan de análisis. Explica por qué cada decisión es coherente con el objetivo y no inventes datos de muestra.`,

    "Desarrollo de la propuesta": (form) => `Actúa como especialista en diseño metodológico aplicado.
${contexto(form)}

Redacta la sección que presenta la propuesta. Describe su arquitectura, componentes, secuencia de aplicación, recursos, responsables, entradas y productos. Incluye una tabla operativa y sugiere una figura del flujo del método o instrumento. Explica cómo cada componente responde a la brecha identificada.`,

    "Validación": (form) => `Actúa como experto en validación de métodos, modelos e instrumentos.
${contexto(form)}

Diseña y redacta el proceso de validación apropiado para la propuesta. Según corresponda, incluye validez de contenido, constructo, criterio, confiabilidad, prueba piloto, evaluación por expertos, usabilidad o comparación con un método de referencia. Define indicadores, criterios de aceptación y análisis previstos sin fabricar resultados.`,

    "Resultados": (form) => `Actúa como redactor científico objetivo.
${contexto(form)}

Genera una plantilla de Resultados para reportar el desarrollo y la validación de la propuesta. Usa marcadores como [N], [VALOR], [IC 95 %] y [RESULTADO] en lugar de inventar cifras. Organiza tablas y figuras para características de participantes, evaluación de componentes, indicadores de validez o confiabilidad y desempeño global.`,

    "Discusión": (form) => `Actúa como investigador senior y par evaluador.
${contexto(form)}

Genera una plantilla de Discusión que interprete los resultados reales que el autor incorporará. Estructúrala alrededor del cumplimiento del objetivo, comparación con métodos existentes, aportes, aplicabilidad, limitaciones y futuras mejoras. Usa [HALLAZGO], [ESTUDIO DE CONTRASTE] y otros marcadores cuando falte evidencia.`,

    "Conclusiones": (form) => `Actúa como editor científico.
${contexto(form)}

Redacta una plantilla de conclusiones alineada con el objetivo y la validación. No declares que la propuesta fue válida o eficaz sin resultados aportados. Utiliza formulaciones condicionales o marcadores [CONCLUSIÓN BASADA EN RESULTADOS] e incluye aplicación, limitaciones y siguiente etapa de investigación.`,

    "Referencias": (form) => `Actúa como editor bibliográfico de artículos metodológicos.
${contexto(form)}

Organiza las referencias reales utilizadas para fundamentar el problema, los métodos existentes, el diseño de la propuesta y su validación. Aplica estrictamente la norma ${form.citacion || "solicitada"}. Incluye únicamente fuentes citadas y verificables. No inventes autores, obras, revistas, DOI ni datos editoriales. Si el usuario no proporciona su bibliografía, solicita primero la lista de fuentes o entrega una plantilla con los datos requeridos para cada tipo documental.`,

    "Resumen": (form) => `Actúa como editor de una revista científica.
${contexto(form)}

Redacta una plantilla de resumen estructurado de 150 a 250 palabras con: problema, objetivo, método de desarrollo, estrategia de validación, resultados y conclusión. Usa [RESULTADO PRINCIPAL] y [CONCLUSIÓN] si no se proporcionaron datos reales. Añade una versión en inglés cuando el idioma principal no sea inglés.`,

    "Palabras clave": (form) => `Actúa como especialista en indexación académica.
${contexto(form)}

Propón de 4 a 6 palabras clave que representen el producto metodológico, el proceso de validación, el campo de aplicación y la población. Presenta equivalentes en inglés y señala cuáles deben verificarse en un tesauro disciplinar.`,

    "Títulos propuestos": (form) => `Actúa como editor senior.
${contexto(form)}

Propón 5 títulos de máximo 20 palabras para un artículo metodológico. Deben identificar con precisión el producto desarrollado, la acción realizada (diseño, adaptación o validación) y el contexto de aplicación, sin afirmar eficacia no demostrada. Presenta también la traducción al inglés.`,
};
