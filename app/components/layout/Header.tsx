"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { MdMenuBook, MdAutoAwesome } from "react-icons/md";

const PRIMARY_GOLD = "#C9A84C";

export function TopHeader({ onGuide }: { onGuide?: () => void }) {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 10);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <header style={{
                width: "100%", 
                position: "sticky", 
                top: 0, 
                zIndex: 100,
                height: "95px",
                display: "flex", 
                alignItems: "center",
                // CORRECCIÓN 1: Usar backgroundColor sólido en lugar de mezclar con gradientes
                backgroundColor: scrolled ? "#050505" : "#000000",
                borderBottom: "none",
                // Transición específica al color de fondo
                transition: "background-color 0.4s ease",
                padding: "0 45px",
            }}>
            
            {/* EFECTO DE DESINTEGRACIÓN / DIFUMINADO INFERIOR */}
            <div style={{
                position: "absolute",
                bottom: "-10px", 
                left: 0,
                width: "100%",
                height: "14px",
                // CORRECCIÓN 2: Usar estrictamente rgba() en ambos lados para evitar el flash de CSS
                background: scrolled 
                    ? "linear-gradient(to bottom, rgba(5,5,5,1) 0%, rgba(5,5,5,0) 100%)"
                    : "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 100%)",
                pointerEvents: "none", 
                transition: "background 0.4s ease",
            }} />

            <div style={{
                width: "100%", maxWidth: "1550px", margin: "0 auto",
                display: "flex", alignItems: "center", justifyContent: "space-between",
                position: "relative", 
                zIndex: 2
            }}>

                {/* IZQUIERDA: Logo UNMSM */}
                <div style={{ width: "28%" }}>
                    <Link href="https://sisbib.unmsm.edu.pe/" style={{ display: "block" }}>
                        <Image
                            src="/bib-h-logo.png"
                            alt="Logo UNMSM" height={150} width={320}
                            style={{ 
                                objectFit: "contain",
                            }}
                            priority
                        />
                    </Link>
                </div>

                {/* CENTRO: El "Core" */}
                <div style={{
                    flex: 1, display: "flex", flexDirection: "column", alignItems: "center",
                }}>
                    <div style={{
                        display: "flex", alignItems: "center", gap: 6,
                        background: "rgba(201, 168, 76, 0.1)",
                        padding: "3px 12px", borderRadius: "100px",
                        border: "1px solid rgba(201, 168, 76, 0.2)",
                        marginBottom: "4px"
                    }}>
                        <MdAutoAwesome color={PRIMARY_GOLD} size={11} />
                        <span style={{
                            fontSize: "9px", fontWeight: 700, color: PRIMARY_GOLD,
                            letterSpacing: "2.5px", textTransform: "uppercase"
                        }}>
                            Apoyo a la Investigación
                        </span>
                    </div>

                    <h1 style={{
                        margin: 0, fontSize: "28px", fontWeight: 800, color: "#fff",
                        letterSpacing: "-0.5px", lineHeight: 1.1,
                    }}>
                        Generador de <span style={{ color: PRIMARY_GOLD }}>Prompts</span>
                    </h1>

                    <p style={{
                        margin: "4px 0 0", fontSize: "11px", 
                        color: "rgba(255,255,255,0.5)",
                        letterSpacing: "1.2px", textTransform: "uppercase", fontWeight: 500
                    }}>
                        Estructura de <span style={{ color: "#fff" }}>Artículos Científicos</span>
                    </p>
                </div>

                {/* DERECHA: Botón Sólido */}
                <div style={{
                    width: "28%", display: "flex", alignItems: "center", 
                    justifyContent: "flex-end", gap: "25px"
                }}>
                    <button 
                        onClick={onGuide} 
                        style={{
                            display: "flex", alignItems: "center", gap: "8px",
                            padding: "10px 22px", borderRadius: "8px",
                            background: "#1a1a1a", 
                            border: "1px solid rgba(255, 255, 255, 0.2)",
                            color: "white", fontSize: "13px", fontWeight: 600,
                            cursor: "pointer", transition: "all 0.3s ease",
                        }}
                        onMouseEnter={e => {
                            e.currentTarget.style.background = "#2a2a2a";
                            e.currentTarget.style.borderColor = PRIMARY_GOLD;
                        }}
                        onMouseLeave={e => {
                            e.currentTarget.style.background = "#1a1a1a";
                            e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.2)";
                        }}
                    >
                        <MdMenuBook size={18} color={PRIMARY_GOLD} />
                        Guía de Uso
                    </button>

                    <div style={{ position: "relative" }}>
                        <Image
                            src="/logo-unmsm.svg"
                            alt="UNMSM" width={150} height={150}
                        />
                    </div>
                </div>
            </div>
        </header>
    );
}

export default TopHeader;