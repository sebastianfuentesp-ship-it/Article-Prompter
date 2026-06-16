"use client";
import React, { useEffect, useRef, useState } from "react";

import { TopHeader } from "../layout/Header";
import { FooterGenerador } from "../layout/Footer";
import Sidebar from "../layout/Sidebar";

import FormularioSection from "../form/FormularioSection";
import PromptOutput from "./PromptOutput";
import GuiaUsoAnimada from "../animation/GuiaAnimada";
import { buildPrompts } from "../../lib/buildPrompts";
import { SECCIONES_POR_TIPO } from "../shared/constants";
import type { FormData, PromptCard, PromptMode } from "../shared/types";

const STORAGE_KEY = "article-prompter:drafts:v1";
const TIPOS_ARTICULO = [
    "investigación_original",
    "revisión",
    "metodológico",
    "caso",
    "reflexión",
] as const;

const FORM_INICIAL: FormData = {
    // Datos del autor
    nombre: "", facultad: "", nivel: "", docente: "",
    // Formato y estilo
    extension: "", citacion: "", revista: "", idioma: "", restricciones: "",
    // Investigación Original
    temaI: "", objetivoI: "", hipotesisI: "", tipoI: "", enfoqueI: "", poblacionI: "", instrumentosI: "", vacioI:"", autoresI:"",
    // Artículo de Revisión
    temaRev: "", objetivoRev: "", tipoRevision: "", basesDatos: "", periodoRev: "", criteriosRev: "",
    // Artículo Metodológico
    temaM: "", objetivoM: "", propuestaM: "", enfoqueM: "", justificacionM:"", dimensionM:"", poblacionM: "", validacionM: "",
    // Estudio de Caso
    temaC: "", objetivoC: "", preguntaCaso: "", unidadAnalisis: "", evidencia: "", tipoEstudioC: "",disenoCaso: "",tecnicasRecoleccion: [], 
    // Artículo de Reflexión
    temaRf: "", objetivoRf: "", preguntaRf: "", enfoqueRf: "", autoresRf: "",
};

const CAMPOS_COMUNES: (keyof FormData)[] = [
    "nombre", "facultad", "nivel", "docente",
    "extension", "citacion", "revista", "idioma", "restricciones",
];

interface BorradorTipo {
    form: FormData;
    fase: PromptMode;
    secciones: string[];
}

interface CacheBorradores {
    tipoActivo: string;
    borradores: Record<string, BorradorTipo>;
}

const CACHE_INICIAL: CacheBorradores = {
    tipoActivo: "investigación_original",
    borradores: {},
};

function esTipoArticulo(value: unknown): value is typeof TIPOS_ARTICULO[number] {
    return typeof value === "string" && TIPOS_ARTICULO.includes(value as typeof TIPOS_ARTICULO[number]);
}

function completarForm(value: unknown): FormData {
    const completo = { ...FORM_INICIAL };
    if (!value || typeof value !== "object" || Array.isArray(value)) return completo;

    const candidato = value as Record<string, unknown>;
    (Object.keys(FORM_INICIAL) as (keyof FormData)[]).forEach((campo) => {
        if (campo === "tecnicasRecoleccion") {
            completo.tecnicasRecoleccion = Array.isArray(candidato[campo])
                ? candidato[campo].filter((item): item is string => typeof item === "string")
                : [];
            return;
        }

        const dato = candidato[campo];
        if (typeof dato === "string") {
            (completo as unknown as Record<string, string>)[campo] = dato;
        }
    });
    return completo;
}

function normalizarBorradores(value: unknown): Record<string, BorradorTipo> {
    if (!value || typeof value !== "object" || Array.isArray(value)) return {};

    return Object.fromEntries(
        TIPOS_ARTICULO.flatMap((tipo) => {
            const candidato = (value as Record<string, unknown>)[tipo];
            if (!candidato || typeof candidato !== "object" || Array.isArray(candidato)) return [];

            const raw = candidato as Partial<BorradorTipo>;
            const fase: PromptMode = raw.fase === "redaccion" ? "redaccion" : "preparacion";
            const validas = SECCIONES_POR_TIPO[tipo]?.[fase] ?? [];
            const seccionesGuardadas = Array.isArray(raw.secciones)
                ? raw.secciones.filter((item): item is string =>
                    typeof item === "string" && validas.includes(item)
                )
                : [];
            const secciones = fase === "redaccion" && seccionesGuardadas.length === 0
                ? validas
                : seccionesGuardadas;

            return [[tipo, {
                form: completarForm(raw.form),
                fase,
                secciones,
            }]];
        })
    );
}

function copiarCamposComunes(origen: FormData, destino: FormData): FormData {
    const resultado = { ...destino };
    CAMPOS_COMUNES.forEach((campo) => {
        (resultado as unknown as Record<string, string>)[campo] = origen[campo] as string;
    });
    return resultado;
}

export default function PromptGenerator() {
    const [tipoActivo, setTipoActivo] = useState("investigación_original");
    const [faseActiva, setFaseActiva] = useState<PromptMode>("preparacion");
    const [secciones, setSecciones] = useState<string[]>([]);
    const [form, setForm] = useState<FormData>(FORM_INICIAL);
    const [prompts, setPrompts] = useState<PromptCard[]>([]);
    const [tab, setTab] = useState<"form" | "prompt">("form");
    const [showGuide, setShowGuide] = useState(false);
    const [cacheLista, setCacheLista] = useState(false);
    const cacheRef = useRef<CacheBorradores>(CACHE_INICIAL);

    useEffect(() => {
        try {
            const raw = window.localStorage.getItem(STORAGE_KEY);
            if (raw) {
                const guardado = JSON.parse(raw) as Partial<CacheBorradores>;
                const tipoGuardado = esTipoArticulo(guardado.tipoActivo)
                    ? guardado.tipoActivo
                    : "investigación_original";
                const borradores = normalizarBorradores(guardado.borradores);
                const borrador = borradores[tipoGuardado];

                cacheRef.current = {
                    tipoActivo: tipoGuardado,
                    borradores,
                };
                setTipoActivo(tipoGuardado);

                if (borrador) {
                    setForm(completarForm(borrador.form));
                    setFaseActiva(borrador.fase === "redaccion" ? "redaccion" : "preparacion");
                    setSecciones(Array.isArray(borrador.secciones) ? borrador.secciones : []);
                }
            }
        } catch {
            try {
                window.localStorage.removeItem(STORAGE_KEY);
            } catch {
                // Algunos navegadores bloquean por completo el almacenamiento local.
            }
            cacheRef.current = CACHE_INICIAL;
        } finally {
            setCacheLista(true);
        }
    }, []);

    useEffect(() => {
        if (!cacheLista) return;

        cacheRef.current = {
            tipoActivo,
            borradores: {
                ...cacheRef.current.borradores,
                [tipoActivo]: {
                    form,
                    fase: faseActiva,
                    secciones,
                },
            },
        };
        try {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cacheRef.current));
        } catch {
            // El formulario sigue funcionando aunque el navegador bloquee el almacenamiento.
        }
    }, [cacheLista, faseActiva, form, secciones, tipoActivo]);

    const handleUpdate = (key: keyof FormData, value: string | string[]) =>
        setForm((prev) => ({ ...prev, [key]: value }));

    const handleToggleSeccion = (s: string) =>
        setSecciones((prev) => {
            if (prev.includes(s)) {
                return faseActiva === "redaccion" && prev.length === 1
                    ? prev
                    : prev.filter((x) => x !== s);
            }
            return [...prev, s];
        });

    const handleCambiarTipo = (id: string) => {
        if (!esTipoArticulo(id) || id === tipoActivo) return;

        const borradores = {
            ...cacheRef.current.borradores,
            [tipoActivo]: {
                form,
                fase: faseActiva,
                secciones,
            },
        };
        const guardado = borradores[id];
        const formDestino = copiarCamposComunes(
            form,
            completarForm(guardado?.form)
        );

        cacheRef.current = {
            tipoActivo: id,
            borradores,
        };
        setTipoActivo(id);
        setForm(formDestino);
        setFaseActiva(guardado?.fase === "redaccion" ? "redaccion" : "preparacion");
        setSecciones(Array.isArray(guardado?.secciones) ? guardado.secciones : []);
        setTab("form");
        setPrompts([]);
    };

    const handleCambiarFase = (fase: PromptMode) => {
        setFaseActiva(fase);
        setSecciones(
            fase === "redaccion"
                ? [...(SECCIONES_POR_TIPO[tipoActivo]?.redaccion ?? [])]
                : []
        );
        setPrompts([]);
        setTab("form");
    };

    const handleGenerar = () => {
        setPrompts(buildPrompts(tipoActivo, form, secciones, faseActiva));
        setTab("prompt");
    };

    const handleNuevoPrompt = () => {
        setForm(FORM_INICIAL);
        setFaseActiva("preparacion");
        setSecciones([]);
        setPrompts([]);
        setTab("form");
    };

    return (
        <div style={{
            minHeight: "100vh",
            fontFamily: "'Palatino Linotype', 'Book Antiqua', Georgia, serif",
            display: "flex",
            flexDirection: "column",
            position: "relative",
        }}>
            {/* Fondo con imagen */}
            <div style={{
                position: "fixed",
                inset: 0,
                zIndex: 0,
                backgroundImage: "url('/bib-bg.png')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundAttachment: "fixed",
            }} />
            {/* Overlay semitransparente */}
            <div style={{
                position: "fixed",
                inset: 0,
                zIndex: 1,
                background: "rgba(240, 242, 247, 0.88)",
            }} />

            {/* Contenido */}
            <div style={{ position: "relative", zIndex: 2, display: "flex", flexDirection: "column", minHeight: "100vh" }}>
                <TopHeader onGuide={() => setShowGuide(true)} />

                <div style={{ display: "flex", flex: 1 }}>
                    <Sidebar tipoActivo={tipoActivo} onCambiarTipo={handleCambiarTipo} />

                    <main style={{ flex: 1, overflowY: "auto", minHeight: 0 }}>
                        {tab === "form" ? (
                            <FormularioSection
                                tipoActivo={tipoActivo}
                                faseActiva={faseActiva}
                                form={form}
                                secciones={secciones}
                                onUpdate={handleUpdate}
                                onToggleSeccion={handleToggleSeccion}
                                onCambiarFase={handleCambiarFase}
                                onGenerar={handleGenerar}
                            />
                        ) : (
                            <PromptOutput
                                prompts={prompts}
                                tipoActivo={tipoActivo}
                                faseActiva={faseActiva}
                                facultad={form.facultad}
                                onEditarFormulario={() => setTab("form")}
                                onNuevoPrompt={handleNuevoPrompt}
                            />
                        )}
                    </main>
                </div>

                <FooterGenerador />
            </div>

            <GuiaUsoAnimada
                isOpen={showGuide}
                onClose={() => setShowGuide(false)}
            />
        </div>
    );
}
