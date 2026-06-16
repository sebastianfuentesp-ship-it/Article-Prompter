"use client";
import React from "react";
import Bloque from "../../ui/Bloque";
import Campo from "../../ui/Campo";
import { inp, grid2 } from "../../shared/constants";
import type { FormData } from "../../shared/types";
import { MdDeleteOutline } from "react-icons/md";

interface Props {
    form: FormData;
    onUpdate: (key: keyof FormData, value: string) => void;
}

const COLOR = "#27ae60"; 
const ta: React.CSSProperties = { ...inp, resize: "vertical", minHeight: 80 };

// Lista de campos para la función de limpieza y validación
const CAMPOS: (keyof FormData)[] = [
    "temaM", "justificacionM", "objetivoM", "propuestaM",
    "dimensionM", "enfoqueM", "poblacionM", "validacionM"
];

export default function FormMetodologico({ form, onUpdate }: Props) {
    const tieneDatos = CAMPOS.some(k => form[k] !== "");
    const limpiar = () => CAMPOS.forEach(k => onUpdate(k, ""));

    return (
        <Bloque titulo="2. DATOS DEL ARTÍCULO METODOLÓGICO" color={COLOR}>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>

                {/* SEPARACIÓN: Problema vs Justificación */}
                <Campo label="Problema" required>
                    <textarea
                        value={form.temaM}
                        onChange={e => onUpdate("temaM", e.target.value)}
                        rows={2}
                        placeholder="Ej: Los instrumentos actuales no miden el impacto emocional en el aprendizaje remoto..."
                        style={ta}
                    />
                </Campo>

                <Campo label="Justificación" required>
                    <textarea
                        value={form.justificacionM}
                        onChange={e => onUpdate("justificacionM", e.target.value)}
                        rows={2}
                        placeholder="Ej: Permitirá a las instituciones ajustar sus currículos basándose en datos de bienestar docente..."
                        style={ta}
                    />
                </Campo>

                <div style={grid2}>
                    <Campo label="Objetivo del estudio" required>
                        <textarea
                            value={form.objetivoM}
                            onChange={e => onUpdate("objetivoM", e.target.value)}
                            rows={2}
                            placeholder="Ej: Diseñar y validar una escala de bienestar docente..."
                            style={ta}
                        />
                    </Campo>
                    <Campo label="Descripción del método / modelo propuesto" required>
                        <textarea
                            value={form.propuestaM}
                            onChange={e => onUpdate("propuestaM", e.target.value)}
                            rows={2}
                            placeholder="Ej: Modelo de 4 fases basado en diseño centrado en el usuario..."
                            style={ta}
                        />
                    </Campo>
                </div>

                {/* VARIABLE CLAVE PARA EL DESARROLLO */}
                <Campo label="Dimensiones, fases o componentes del modelo" required>
                    <input
                        value={form.dimensionM}
                        onChange={e => onUpdate("dimensionM", e.target.value)}
                        placeholder="Ej: Dimensión pedagógica, Dimensión tecnológica, Dimensión ética..."
                        style={inp}
                    />
                </Campo>

                <div style={grid2}>
                    <Campo label="Tipo y enfoque del estudio">
                        <input
                            value={form.enfoqueM}
                            onChange={e => onUpdate("enfoqueM", e.target.value)}
                            placeholder="Ej: Aplicado, tecnológico, enfoque mixto"
                            style={inp}
                        />
                    </Campo>
                    <Campo label="Población y muestra (si aplica)">
                        <input
                            value={form.poblacionM}
                            onChange={e => onUpdate("poblacionM", e.target.value)}
                            placeholder="Ej: 50 expertos en educación, 200 estudiantes..."
                            style={inp}
                        />
                    </Campo>
                </div>

                <Campo label="Proceso de validación (Juicio de expertos, piloto, etc.)">
                    <input
                        value={form.validacionM}
                        onChange={e => onUpdate("validacionM", e.target.value)}
                        placeholder="Ej: Validación por 3 jueces expertos y prueba de consistencia interna..."
                        style={inp}
                    />
                </Campo>

            </div>

            {/* BOTÓN LIMPIAR */}
            <div className={`expandable-container ${tieneDatos ? "is-expanded" : ""}`}>
                <div className="expandable-content">
                    <button type="button" onClick={limpiar} className="btn-limpiar">
                        <MdDeleteOutline size={18} />
                        Limpiar sección metodológica
                    </button>
                </div>
            </div>
        </Bloque>
    );
}