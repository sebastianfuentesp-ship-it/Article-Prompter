"use client";
import React from "react";
import { BsStars } from "react-icons/bs";
import { MdOutlineRoute, MdOutlineDescription } from "react-icons/md";
import Bloque from "../../ui/Bloque";
import { SECCIONES_POR_TIPO } from "../../shared/constants";
import type { PromptMode } from "../../shared/types";

interface Props {
    tipoActivo: string;
    faseActiva: PromptMode;
    secciones: string[];
    color: string;
    onToggleSeccion: (s: string) => void;
    onCambiarFase: (fase: PromptMode) => void;
    onGenerar: () => void;
}

const FASES: Record<PromptMode, {
    titulo: string;
    subtitulo: string;
    aviso: string;
    color: string;
    icono: React.ReactNode;
}> = {
    preparacion: {
        titulo: "Preparación guiada",
        subtitulo: "Una secuencia conectada",
        aviso: "Usa los pasos en orden y dentro del mismo chat de IA. Cada respuesta alimenta el siguiente paso.",
        color: "#7c3aed",
        icono: <MdOutlineRoute size={22} />,
    },
    redaccion: {
        titulo: "Redacción por secciones",
        subtitulo: "Completa o parcial",
        aviso: "Si usas todas las secciones, continúa en un mismo chat de IA para mantener el hilo. Si eliges solo algunas, cada prompt solicitará tu avance y lo mejorará.",
        color: "#0369a1",
        icono: <MdOutlineDescription size={22} />,
    },
};

export default function BloqueSecciones({
    tipoActivo,
    faseActiva,
    secciones,
    color,
    onToggleSeccion,
    onCambiarFase,
    onGenerar,
}: Props) {
    const grupos = SECCIONES_POR_TIPO[tipoActivo];
    if (!grupos) return null;

    const items = grupos[faseActiva];
    const seleccionadas = secciones.filter((seccion) => items.includes(seccion));
    const total = faseActiva === "preparacion" ? items.length : seleccionadas.length;
    const fase = FASES[faseActiva];

    const toggleAll = () => {
        const todasSeleccionadas = items.every((item) => seleccionadas.includes(item));

        if (todasSeleccionadas) {
            items.slice(1).forEach((item) => onToggleSeccion(item));
            return;
        }

        items.forEach((item) => {
            const seleccionada = seleccionadas.includes(item);
            if (!seleccionada) onToggleSeccion(item);
        });
    };

    return (
        <>
            <Bloque titulo="4. Elige cómo trabajar" color="#8e44ad">
                <p style={{ fontSize: 13, color: "#64748b", margin: "0 0 16px", lineHeight: 1.6 }}>
                    Preparación construye las decisiones del artículo. Redacción puede generar el artículo completo en secuencia o mejorar secciones específicas a partir de tu avance.
                </p>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 12 }}>
                    {(Object.keys(FASES) as PromptMode[]).map((id) => {
                        const item = FASES[id];
                        const activa = id === faseActiva;
                        return (
                            <button
                                key={id}
                                type="button"
                                onClick={() => onCambiarFase(id)}
                                aria-pressed={activa}
                                style={{
                                    padding: 16,
                                    borderRadius: 12,
                                    border: `2px solid ${activa ? item.color : "#e2e8f0"}`,
                                    background: activa ? `${item.color}0d` : "#fff",
                                    color: activa ? item.color : "#475569",
                                    textAlign: "left",
                                    cursor: "pointer",
                                    fontFamily: "inherit",
                                    boxShadow: activa ? `0 4px 14px ${item.color}1f` : "none",
                                }}
                            >
                                <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
                                    {item.icono}
                                    <span>
                                        <strong style={{ display: "block", fontSize: 15 }}>{item.titulo}</strong>
                                        <span style={{ display: "block", marginTop: 3, fontSize: 11 }}>{item.subtitulo}</span>
                                    </span>
                                </span>
                            </button>
                        );
                    })}
                </div>

                <div style={{
                    marginTop: 16,
                    padding: "12px 14px",
                    borderRadius: 10,
                    borderLeft: `4px solid ${fase.color}`,
                    background: `${fase.color}0b`,
                    color: "#475569",
                    fontSize: 12.5,
                    lineHeight: 1.6,
                }}>
                    <strong style={{ color: fase.color }}>{fase.titulo}:</strong> {fase.aviso}
                </div>

                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, margin: "22px 0 10px" }}>
                    <strong style={{ fontSize: 12, color: "#475569", textTransform: "uppercase", letterSpacing: 0.8 }}>
                        {faseActiva === "preparacion" ? "Pasos de la secuencia" : "Secciones disponibles"}
                    </strong>
                    {faseActiva === "redaccion" && (
                        <button
                            type="button"
                            onClick={toggleAll}
                            style={{
                                border: 0,
                                background: "transparent",
                                color: fase.color,
                                fontWeight: 700,
                                cursor: "pointer",
                                fontFamily: "inherit",
                                fontSize: 12,
                            }}
                        >
                            {items.every((item) => seleccionadas.includes(item)) ? "Deseleccionar todas" : "Seleccionar todas"}
                        </button>
                    )}
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    {items.map((seccion, index) => {
                        const activa = faseActiva === "preparacion" || seleccionadas.includes(seccion);
                        return (
                            <button
                                key={seccion}
                                type="button"
                                onClick={() => {
                                    if (faseActiva === "redaccion") onToggleSeccion(seccion);
                                }}
                                disabled={faseActiva === "preparacion"}
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 12,
                                    width: "100%",
                                    padding: "11px 13px",
                                    borderRadius: 9,
                                    border: `1.5px solid ${activa ? fase.color : "#e2e8f0"}`,
                                    background: activa ? `${fase.color}0d` : "#fff",
                                    color: activa ? fase.color : "#475569",
                                    textAlign: "left",
                                    cursor: faseActiva === "preparacion" ? "default" : "pointer",
                                    fontFamily: "inherit",
                                }}
                            >
                                <span style={{
                                    width: 24,
                                    height: 24,
                                    borderRadius: "50%",
                                    background: activa ? fase.color : "#f1f5f9",
                                    color: activa ? "#fff" : "#64748b",
                                    display: "inline-flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    fontSize: 11,
                                    fontWeight: 800,
                                    flexShrink: 0,
                                }}>
                                    {faseActiva === "preparacion" ? index + 1 : activa ? "✓" : ""}
                                </span>
                                <span style={{ fontSize: 13.5, fontWeight: activa ? 700 : 500 }}>{seccion}</span>
                            </button>
                        );
                    })}
                </div>
            </Bloque>

            <div style={{ textAlign: "center", marginTop: 10 }}>
                <button
                    type="button"
                    onClick={onGenerar}
                    style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 10,
                        padding: "14px 34px",
                        border: 0,
                        borderRadius: 10,
                        background: `linear-gradient(135deg, ${color}, ${color}cc)`,
                        color: "#fff",
                        boxShadow: `0 4px 14px ${color}55`,
                        fontSize: 15,
                        fontWeight: 700,
                        cursor: "pointer",
                        fontFamily: "inherit",
                    }}
                >
                    <BsStars size={19} />
                    Generar {faseActiva === "preparacion" ? "ruta de preparación" : "prompts de redacción"}
                </button>
                <p style={{ fontSize: 11.5, color: "#94a3b8", marginTop: 10 }}>
                    {total} {faseActiva === "preparacion" ? "pasos obligatorios y conectados" : "secciones de redacción"}
                    {faseActiva === "redaccion" && seleccionadas.length === items.length
                        ? " (flujo completo en un mismo chat)"
                        : faseActiva === "redaccion"
                        ? " (solicitarán y mejorarán tu avance)"
                        : ""}
                </p>
            </div>
        </>
    );
}
