"use client";
import React, { useState } from "react";
import { REVISIONES } from "../shared/constants";
import type { RevisionTipo } from "../shared/types";
import { MdOutlineAutoStories } from "react-icons/md";
import { FaLayerGroup } from "react-icons/fa";
import { BsTranslate } from "react-icons/bs";
import { RiAiGenerate } from "react-icons/ri";

const GOLD = "#C9A84C";

interface SidebarProps {
    tipoActivo: string;
    onCambiarTipo: (id: string) => void;
}

const STATS = [
    { label: "Tipos de artículo", value: "5",  icon: <FaLayerGroup size={14} color={GOLD} /> },
    { label: "Idiomas",           value: "10", icon: <BsTranslate size={14} color={GOLD} /> },
    { label: "IAs compatibles",   value: "6",  icon: <RiAiGenerate size={14} color={GOLD} /> },
];

export default function Sidebar({ tipoActivo, onCambiarTipo }: SidebarProps) {
    const [hovered, setHovered] = useState<string | null>(null);

    return (
        <aside style={{
            width: 300, flexShrink: 0,
            position: "sticky",
            top: 64,
            height: "calc(100vh - 64px)",
            background: "#ffffff",
            borderRight: "1px solid #e8ecf0",
            padding: "26px 16px",
            display: "flex", flexDirection: "column", gap: 4,
            overflowY: "auto",
        }}>

            {/* ── Encabezado ── */}
            <div style={{
                display: "flex", alignItems: "center", gap: 10,
                padding: "4px 8px 18px",
                borderBottom: "1px solid #f0f0f0",
                marginBottom: 8,
            }}>
                <div style={{
                    width: 36, height: 36, borderRadius: 9,
                    background: `linear-gradient(135deg, ${GOLD}, ${GOLD}99)`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    flexShrink: 0,
                }}>
                    <MdOutlineAutoStories size={18} color="#fff" />
                </div>
                <div>
                    <div style={{
                        fontSize: 12, fontWeight: 800, letterSpacing: 1.5,
                        color: "#2d3748", textTransform: "uppercase",
                    }}>
                        Tipo de Artículo
                    </div>
                    <div style={{ fontSize: 11, color: "#a0aec0", letterSpacing: 0.3 }}>
                        Selecciona el formato
                    </div>
                </div>
            </div>

            {/* ── Botones de tipo ── */}
            {REVISIONES.map((rev: RevisionTipo) => {
                const activo = tipoActivo === rev.id;
                const isHovered = hovered === rev.id;
                const Icon = rev.icon;

                return (
                    <button
                        key={rev.id}
                        onClick={() => onCambiarTipo(rev.id)}
                        onMouseEnter={() => setHovered(rev.id)}
                        onMouseLeave={() => setHovered(null)}
                        style={{
                            display: "flex", alignItems: "center",
                            gap: 12, padding: "13px 12px", borderRadius: 12,
                            border: `1px solid ${activo ? rev.color + "35" : isHovered ? rev.color + "20" : "transparent"}`,
                            cursor: "pointer", textAlign: "left",
                            background: activo
                                ? rev.color + "12"
                                : isHovered ? rev.color + "08" : "transparent",
                            borderLeft: `3px solid ${activo ? rev.color : isHovered ? rev.color + "50" : "transparent"}`,
                            transition: "all 0.15s", width: "100%",
                            fontFamily: "inherit",
                        }}
                    >
                        {/* Ícono */}
                        <div style={{
                            width: 40, height: 40, borderRadius: 10, flexShrink: 0,
                            background: activo ? rev.color + "18" : isHovered ? rev.color + "10" : "#f7f8fa",
                            border: `1px solid ${activo ? rev.color + "30" : "#edf0f4"}`,
                            display: "flex", alignItems: "center", justifyContent: "center",
                            transition: "all 0.15s",
                        }}>
                            <Icon size={19} color={activo ? rev.color : isHovered ? rev.color : "#94a3b8"} />
                        </div>

                        {/* Texto */}
                        <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{
                                fontSize: 14, fontWeight: activo ? 700 : 500,
                                color: activo ? rev.color : isHovered ? "#2d3748" : "#4a5568",
                                lineHeight: 1.3, transition: "color 0.15s",
                            }}>
                                {rev.label}
                            </div>
                            <div style={{
                                fontSize: 11.5, color: "#b0bac8",
                                marginTop: 2, lineHeight: 1.4,
                                whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
                            }}>
                                {rev.desc}
                            </div>
                        </div>
                    </button>
                );
            })}

            {/* ── Separador ── */}
            <div style={{
                margin: "18px 8px 12px", height: 1,
                background: "linear-gradient(90deg, transparent, #e2e8f0, transparent)",
            }} />

            {/* ── Estadísticas ── */}
            <div style={{
                borderRadius: 12, background: "#f8fafc",
                border: "1px solid #edf0f4", padding: "14px 14px 10px",
            }}>
                <div style={{
                    fontSize: 11, fontWeight: 800, letterSpacing: 1.5,
                    color: "#a0aec0", textTransform: "uppercase", marginBottom: 12,
                }}>
                    Estadísticas
                </div>
                {STATS.map(({ label, value, icon }) => (
                    <div key={label} style={{
                        display: "flex", justifyContent: "space-between", alignItems: "center",
                        fontSize: 13, color: "#718096", padding: "7px 0",
                        borderBottom: "1px solid #f0f2f5",
                    }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                            {icon}
                            <span>{label}</span>
                        </div>
                        <span style={{ fontWeight: 800, color: "#2d3748", fontSize: 14 }}>
                            {value}
                        </span>
                    </div>
                ))}
            </div>

            {/* ── Footer institucional ── */}
            <div style={{ marginTop: "auto", paddingTop: 20, textAlign: "center" }}>
                <div style={{
                    fontSize: 10, color: "#c0cad8",
                    letterSpacing: 0.8, textTransform: "uppercase", lineHeight: 1.8,
                }}>
                    Biblioteca Central<br />
                    <span style={{ color: GOLD + "99" }}>Pedro Zulen · UNMSM</span>
                </div>
            </div>

        </aside>
    );
}
