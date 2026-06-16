import type { FormData, PromptCard, PromptMode } from "../../components/shared/types";
import { SECCIONES_POR_TIPO } from "../../components/shared/constants";
import { PROMPTS_INVESTIGACION } from "./investigacion";
import { PROMPTS_METODOLOGICO } from "./metodologico";
import { PROMPTS_REFLEXION } from "./reflexion";
import { PROMPTS_REVISION } from "./revision";
import { PROMPTS_CASO } from "./caso";

const BUILDERS: Record<string, Record<string, (form: FormData) => string>> = {
    investigación_original: PROMPTS_INVESTIGACION,
    revisión: PROMPTS_REVISION,
    metodológico: PROMPTS_METODOLOGICO,
    caso: PROMPTS_CASO,
    reflexión: PROMPTS_REFLEXION,
};

const COLORES_SECCION: Record<string, string> = {
    "Resumen": "#0abf8a",
    "Resumen Estructurado": "#0abf8a",
    "Introducción": "#e74c3c",
    "Metodología de Búsqueda": "#2980b9",
    "Metodología": "#2980b9",
    "Criterios de Inclusión": "#2980b9",
    "Estrategia de Búsqueda": "#8e44ad",
    "Desarrollo Temático": "#e67e22",
    "Síntesis": "#16a085",
    "Discusión": "#f39c12",
    "Hipótesis": "#e67e22",
    "Resultados": "#27ae60",
    "Análisis Estadístico": "#c0392b",
    "Marco Teórico": "#e67e22",
    "Contexto del Caso": "#2980b9",
    "Análisis": "#8e44ad",
    "Hallazgos": "#27ae60",
    "Lecciones Aprendidas": "#16a085",
    "Conclusiones": "#16a085",
    "Referencias": "#718096",
    "Reformula tu tema": "#003087",
    "Vacíos temáticos": "#003087",
    "Formula el objetivo": "#003087",
    "Autores recomendados": "#003087",
    "Esquema de redacción": "#003087",
    "Síntesis de Resultados": "#16a085",
    "Palabras clave": "#718096",
    "Títulos propuestos": "#718096",
    "Criterios de Exclusión": "#c0392b",
};

const valor = (dato: string | string[]) => {
    if (Array.isArray(dato)) return dato.length > 0 ? dato.join(", ") : "[NO ESPECIFICADO]";
    return dato.trim() || "[NO ESPECIFICADO]";
};

function contextoCompleto(tipo: string, form: FormData): string {
    const comun = `DATOS COMUNES DEL ARTÍCULO
- Autor: ${valor(form.nombre)}
- Facultad o área académica: ${valor(form.facultad)}
- Nivel académico: ${valor(form.nivel)}
- Docente o revisor: ${valor(form.docente)}
- Extensión total prevista: ${valor(form.extension)}
- Norma de citación: ${valor(form.citacion)}
- Revista objetivo: ${valor(form.revista)}
- Idioma de redacción: ${valor(form.idioma)}
- Restricciones adicionales: ${valor(form.restricciones)}`;

    const especifico: Record<string, string> = {
        investigación_original: `DATOS ESPECÍFICOS DE INVESTIGACIÓN ORIGINAL
- Tema o problema: ${valor(form.temaI)}
- Vacío temático: ${valor(form.vacioI)}
- Objetivo general: ${valor(form.objetivoI)}
- Hipótesis: ${valor(form.hipotesisI)}
- Tipo de investigación: ${valor(form.tipoI)}
- Enfoque o diseño: ${valor(form.enfoqueI)}
- Población y muestra: ${valor(form.poblacionI)}
- Técnicas e instrumentos: ${valor(form.instrumentosI)}
- Autores recomendados: ${valor(form.autoresI)}`,
        revisión: `DATOS ESPECÍFICOS DEL ARTÍCULO DE REVISIÓN
- Tema central: ${valor(form.temaRev)}
- Objetivo de la revisión: ${valor(form.objetivoRev)}
- Tipo de revisión: ${valor(form.tipoRevision)}
- Bases de datos: ${valor(form.basesDatos)}
- Período de análisis: ${valor(form.periodoRev)}
- Criterios de inclusión y exclusión: ${valor(form.criteriosRev)}`,
        metodológico: `DATOS ESPECÍFICOS DEL ARTÍCULO METODOLÓGICO
- Problema: ${valor(form.temaM)}
- Justificación: ${valor(form.justificacionM)}
- Objetivo del estudio: ${valor(form.objetivoM)}
- Método, modelo o instrumento propuesto: ${valor(form.propuestaM)}
- Dimensiones, fases o componentes: ${valor(form.dimensionM)}
- Tipo y enfoque del estudio: ${valor(form.enfoqueM)}
- Población y muestra: ${valor(form.poblacionM)}
- Proceso de validación: ${valor(form.validacionM)}`,
        caso: `DATOS ESPECÍFICOS DEL ESTUDIO DE CASO
- Descripción del caso: ${valor(form.temaC)}
- Objetivo del estudio: ${valor(form.objetivoC)}
- Pregunta central: ${valor(form.preguntaCaso)}
- Unidad de análisis y contexto: ${valor(form.unidadAnalisis)}
- Diseño del caso: ${valor(form.disenoCaso)}
- Tipo de estudio: ${valor(form.tipoEstudioC)}
- Técnicas de recolección o análisis: ${valor(form.tecnicasRecoleccion)}
- Otras fuentes de evidencia: ${valor(form.evidencia)}`,
        reflexión: `DATOS ESPECÍFICOS DEL ARTÍCULO DE REFLEXIÓN
- Tema central y postura: ${valor(form.temaRf)}
- Objetivo del artículo: ${valor(form.objetivoRf)}
- Pregunta de reflexión: ${valor(form.preguntaRf)}
- Enfoque o perspectiva teórica: ${valor(form.enfoqueRf)}
- Autores o teorías de referencia: ${valor(form.autoresRf)}`,
    };

    return `${comun}\n\n${especifico[tipo] ?? ""}`;
}

const ESQUEMA_SECCION: Record<string, Record<string, string>> = {
    investigación_original: {
        "Introducción": "Contextualiza el problema, presenta antecedentes y estado del arte, justifica el estudio, explicita el vacío, formula el objetivo y añade la hipótesis solo si aplica.",
        "Metodología": "Incluye tipo, enfoque y diseño; población y muestra; técnicas e instrumentos; procedimiento; consideraciones éticas; y método de análisis de datos.",
        "Resultados": "Presenta hallazgos objetivamente mediante texto, tablas o figuras. No interpretes. Si no hay datos reales, entrega una plantilla con marcadores.",
        "Discusión": "Interpreta los hallazgos, contrástalos con estudios previos y desarrolla implicancias teóricas y prácticas, limitaciones y alcance.",
        "Conclusiones": "Responde al objetivo, sintetiza hallazgos sin repetirlos literalmente y añade recomendaciones solo cuando se desprendan de los resultados.",
        "Referencias": "Incluye únicamente fuentes realmente citadas y verificables, con la norma solicitada. No inventes datos bibliográficos.",
        "Resumen": "Un solo párrafo de 150 a 250 palabras: problema u objetivo, metodología, resultados principales y conclusión.",
        "Palabras clave": "Propón entre 3 y 6 términos que representen los conceptos centrales y señala cuáles deben verificarse en un tesauro.",
        "Títulos propuestos": "Formula títulos claros y específicos que reflejen tema, variables o categorías y, cuando corresponda, población o contexto.",
    },
    revisión: {
        "Introducción": "Contextualiza el tema, explica su importancia, justifica la revisión, declara el objetivo y especifica el tipo de revisión.",
        "Metodología": "Incluye tipo de revisión, bases de datos, estrategia de búsqueda, criterios de inclusión y exclusión, período y proceso de selección; usa PRISMA solo cuando corresponda.",
        "Desarrollo": "Organiza por categorías, variables, enfoques o tendencias; sintetiza y compara estudios e identifica vacíos. No te limites a enumerar fuentes.",
        "Discusión": "Realiza análisis crítico, explica coincidencias y contradicciones y desarrolla tendencias, debates e implicancias.",
        "Conclusiones": "Ofrece síntesis global, aporte de la revisión, vacíos identificados y futuras líneas de investigación.",
        "Referencias": "Incluye únicamente las fuentes revisadas y citadas, en formato normalizado. No inventes referencias.",
        "Resumen": "Un solo párrafo de 150 a 250 palabras: objetivo, metodología de búsqueda y selección, hallazgos principales y conclusiones.",
        "Palabras clave": "Propón entre 3 y 6 términos representativos del tema y del tipo de revisión.",
        "Títulos propuestos": "Formula títulos precisos y representativos; puede indicarse el tipo de revisión cuando aporte claridad.",
    },
    metodológico: {
        "Introducción": "Presenta contexto, limitaciones de métodos existentes, justificación de la propuesta y objetivo.",
        "Fundamentación teórica": "Expone bases conceptuales, modelos o enfoques previos y define variables, dimensiones o componentes.",
        "Metodología": "Incluye tipo y enfoque, etapas de desarrollo, técnicas, población y muestra cuando aplique, procedimiento y análisis.",
        "Desarrollo de la propuesta": "Describe detalladamente el método, modelo, procedimiento o instrumento, sus fases, componentes, diagramas e instrumentos.",
        "Validación": "Explica las pruebas pertinentes al producto: contenido, constructo, criterio, confiabilidad, piloto, usabilidad o desempeño, sin aplicar pruebas por defecto.",
        "Resultados": "Reporta resultados reales de la validación mediante tablas, gráficos o indicadores. Si faltan datos, usa marcadores y no inventes eficacia.",
        "Discusión": "Compara con otros métodos, analiza ventajas, limitaciones e implicancias prácticas.",
        "Conclusiones": "Explica aporte, utilidad, posibles aplicaciones y recomendaciones sustentadas.",
        "Referencias": "Incluye únicamente fuentes citadas y verificables, con la norma solicitada. No inventes autores, títulos, DOI ni datos editoriales.",
        "Resumen": "Un solo párrafo de 150 a 250 palabras: problema, objetivo, propuesta, validación, resultados y conclusión.",
        "Palabras clave": "Propón entre 3 y 6 términos sobre el producto, validación y campo de aplicación.",
        "Títulos propuestos": "Formula títulos precisos centrados en diseño, propuesta, modelo o validación, sin afirmar eficacia no demostrada.",
    },
    caso: {
        "Introducción": "Presenta contexto general, importancia, justificación del caso y objetivo.",
        "Descripción del caso": "Describe institución o entorno, situación inicial, actores, unidad de análisis y alcance temporal y contextual.",
        "Metodología": "Incluye tipo, diseño único o múltiple, técnicas de recolección, fuentes, instrumentos, procedimiento y método de análisis.",
        "Desarrollo": "Expone acciones, etapas, estrategias y herramientas del caso sin inventar acontecimientos.",
        "Resultados / Impacto": "Presenta hallazgos e impacto mediante indicadores, cambios observados y resultados cualitativos o cuantitativos reales; si faltan, usa marcadores.",
        "Discusión": "Interpreta resultados, compara con otros estudios o experiencias y desarrolla lecciones aprendidas y limitaciones.",
        "Conclusiones": "Sintetiza hallazgos, aportes, recomendaciones y posibilidades razonables de transferencia o replicación.",
        "Referencias": "Incluye únicamente las fuentes citadas y verificables, aplicando la norma solicitada.",
        "Resumen": "Un solo párrafo de 150 a 250 palabras: objetivo, descripción del caso, metodología, resultados y conclusiones.",
        "Palabras clave": "Propón entre 3 y 6 términos sobre fenómeno, contexto y diseño de caso.",
        "Títulos propuestos": "Formula títulos específicos y descriptivos que incluyan el fenómeno y el contexto o unidad del caso.",
    },
    reflexión: {
        "Introducción": "Presenta el tema, justifica su relevancia, plantea la problemática o pregunta y declara el objetivo y la postura.",
        "Desarrollo argumentativo": "Organiza subtítulos temáticos con análisis crítico, discusión de teorías, interpretación de autores, argumentos propios y contraste de ideas.",
        "Discusión": "Profundiza el análisis, desarrolla implicancias y relaciona la reflexión con el contexto actual.",
        "Conclusiones": "Sintetiza ideas, explicita el aporte reflexivo y posicionamiento final y propone líneas futuras.",
        "Referencias": "Incluye sustento teórico variado, actual y verificable con la norma solicitada. No inventes referencias.",
        "Resumen": "Un solo párrafo de 150 a 250 palabras: tema, enfoque, argumento principal y conclusión general.",
        "Palabras clave": "Propón entre 3 y 6 términos representativos del tema, enfoque y postura.",
        "Títulos propuestos": "Formula títulos claros, atractivos y sugerentes que reflejen la postura o enfoque crítico.",
    },
};

export function buildPrompts(
    tipo: string,
    form: FormData,
    secciones: string[],
    fase: PromptMode
): PromptCard[] {
    const builder = BUILDERS[tipo];
    if (!builder) return [];

    const grupos = SECCIONES_POR_TIPO[tipo];
    const seccionesDeFase = grupos?.[fase] ?? [];
    const secc = fase === "preparacion"
        ? seccionesDeFase
        : seccionesDeFase.filter((seccion) => secciones.includes(seccion));
    const redaccionCompleta = fase === "redaccion" && secc.length === seccionesDeFase.length;

    return secc.map((seccion, i) => {
        const generarTexto = builder[seccion];
        const textoBase = generarTexto
            ? generarTexto(form)
            : `[Prompt para "${seccion}" no disponible aún]`;
        const instruccionDeFlujo = fase === "preparacion"
            ? `FLUJO DE PREPARACIÓN - PASO ${i + 1} DE ${secc.length}
Este prompt pertenece a una secuencia. Úsalo en el mismo chat de IA que los demás pasos y conserva todas las decisiones confirmadas anteriormente.

`
            : redaccionCompleta
            ? `FLUJO DE REDACCIÓN COMPLETA - SECCIÓN ${i + 1} DE ${secc.length}
Usa este prompt y los demás en el orden mostrado, dentro del MISMO CHAT de IA. Antes de redactar, revisa las secciones producidas anteriormente y conserva terminología, objetivo, método, datos, resultados, citas y estilo. No repitas contenido innecesariamente. Si detectas una contradicción, señálala y propón una corrección antes de continuar.

`
            : `FLUJO DE REDACCIÓN PARCIAL - MEJORA DE "${seccion.toUpperCase()}"
ESTAS INSTRUCCIONES DE FLUJO PREVALECEN SOBRE CUALQUIER ORDEN POSTERIOR DE REDACTAR INMEDIATAMENTE.
Este prompt se usará de forma independiente. NO redactes inmediatamente.
1. Solicita al usuario que pegue su avance actual de esta sección y, cuando sea necesario para mantener coherencia, los fragmentos previos relacionados.
2. Pregunta solo por la información indispensable que falte y no esté contenida en los datos del formulario.
3. Cuando el usuario entregue el avance, diagnostica brevemente problemas de estructura, coherencia, rigor, citas y estilo.
4. Después entrega una VERSIÓN MEJORADA Y COMPLETA de la sección, respetando la intención y los datos reales del usuario.
5. Si el usuario indica que aún no tiene avance, ofrece una plantilla guiada con marcadores [POR COMPLETAR] en vez de inventar contenido.

`;

        const reglasDeSeccion = fase === "redaccion"
            ? `ESQUEMA OBLIGATORIO DE LA SECCIÓN
${ESQUEMA_SECCION[tipo]?.[seccion] ?? "Desarrolla la sección según las convenciones académicas del tipo de artículo."}

${contextoCompleto(tipo, form)}

REGLAS TRANSVERSALES
- Utiliza todos los datos anteriores cuando sean pertinentes para esta sección y mantén coherencia con los que no deban aparecer de forma explícita.
- Usa nombre y facultad como contexto de autoría, afiliación y pertinencia disciplinar; no los repitas innecesariamente dentro del cuerpo.
- Usa el docente o revisor para calibrar exigencia y observaciones, pero no lo menciones en el manuscrito salvo instrucción expresa.
- Usa extensión, revista, idioma, citación y restricciones como controles obligatorios de formato y estilo.
- Ajusta la longitud de esta sección proporcionalmente a la extensión total del artículo.
- Respeta la revista, idioma, norma de citación, nivel académico y restricciones indicadas.
- No inventes datos, resultados, participantes, citas, autores, DOI ni referencias.
- Diferencia claramente información confirmada, inferencias justificadas y marcadores pendientes.

`
            : "";

        return {
            id: `${tipo}-${seccion.toLowerCase().replace(/\s+/g, "-")}-${i}`,
            titulo: fase === "preparacion" ? `Paso ${i + 1}: ${seccion}` : seccion,
            descripcion: fase === "preparacion"
                ? "Continúa en el mismo chat de IA"
                : redaccionCompleta
                ? "Continúa en el mismo chat de IA"
                : "Solicita tu avance y lo mejora",
            color: COLORES_SECCION[seccion] ?? "#4a5568",
            texto: instruccionDeFlujo + reglasDeSeccion + textoBase,
            fase,
            orden: i + 1,
            flujoRedaccion: fase === "redaccion"
                ? redaccionCompleta ? "secuencial" : "parcial"
                : undefined,
        };
    });
}
