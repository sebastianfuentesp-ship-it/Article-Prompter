"use client";

import React, { useState, useEffect, useRef } from 'react';
import { BookOpen, X, FileText, User, PenTool, Settings, Lightbulb, Sparkles, ArrowRight,
  Microscope, BarChart2, Landmark } from 'lucide-react';
import { LuIterationCw } from "react-icons/lu";


interface GuiaProps {
  isOpen: boolean;
  onClose: () => void;
}

const steps = [
  { num:"01", title:"Tipo de artículo", icon:<FileText size={13}/>, desc:"Selecciona el tipo de investigación que vas a redactar.", tags:["Teórica","Sistemática","Empírica","Caso"], color:"#185FA5", bg:"#E6F1FB", border:"#B5D4F4" },
  { num:"02", title:"Datos del autor", icon:<User size={13}/>, desc:"Ingresa nombre, facultad, nivel académico y asesor.", tags:["Nombre","Facultad","Nivel","Asesor"], color:"#A32D2D", bg:"#FCEBEB", border:"#F7C1C1" },
  { num:"03", title:"Contenido del artículo", icon:<PenTool size={13}/>, desc:"Completa tema, objetivo e hipótesis según el tipo elegido.", tags:["Tema","Objetivo","Hipótesis"], color:"#854F0B", bg:"#FAEEDA", border:"#FAC775" },
  { num:"04", title:"Formato y estilo", icon:<Settings size={13}/>, desc:"Configura extensión, norma de citación, idioma y revista.", tags:["APA","Vancouver","Scopus","Idioma"], color:"#3B6D11", bg:"#EAF3DE", border:"#C0DD97" },
  { num:"05", title:"¿Dudas sobre tu tema?", icon:<Lightbulb size={13}/>, desc:"Marca solo «Preparación» para definir tu tema. Cuando ya lo tengas claro, marca solo «Redacción».", tags:["Preparación","Redacción"], color:"#854F0B", bg:"#FAEEDA", border:"#FAC775" },
  { num:"06", title:"Genera y copia", icon:<Sparkles size={13}/>, desc:"Presiona Generar y copia el prompt para cualquier IA.", tags:["ChatGPT","Claude","Gemini","Copilot"], color:"#185FA5", bg:"#E6F1FB", border:"#B5D4F4" },
];

const Chv = () => (
  <svg width="8" height="5" viewBox="0 0 10 6" fill="none">
    <path d="M1 1L5 5L9 1" stroke="#64748B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

function FieldRow({ label, placeholder, isSelect }: { label: string; placeholder: string; isSelect?: boolean }) {
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:3 }}>
      <div style={{ fontSize:10, fontWeight:600, color:"#475569", textTransform:"uppercase", letterSpacing:0.5 }}>{label}</div>
      <div style={{ height:30, borderRadius:6, background:"#F8FAFC", border:"1px solid #CBD5E1", display:"flex", alignItems:"center", justifyContent:"space-between", padding:"0 10px" }}>
        <span style={{ fontSize:11, color:"#94A3B8" }}>{placeholder}</span>
        {isSelect && <Chv />}
      </div>
    </div>
  );
}

function InfoBox({ title, desc }: { title: string; desc: string }) {
  return (
    <div style={{ background:"#F8FAFC", border:"1px solid #E2E8F0", borderRadius:8, padding:"10px 12px", marginBottom:12 }}>
      <div style={{ fontSize:12, fontWeight:600, color:"#334155", marginBottom:3 }}>{title}</div>
      <div style={{ fontSize:11, color:"#64748B", lineHeight:1.4 }}>{desc}</div>
    </div>
  );
}

function SectionCard({ accentColor, sectionLabel, children }: { accentColor: string; sectionLabel: string; children: React.ReactNode }) {
  return (
    <div style={{ background:"#fff", border:"1px solid #E2E8F0", borderTop:`3px solid ${accentColor}`, borderRadius:8, padding:14, boxShadow:"0 2px 8px rgba(0,0,0,0.02)" }}>
      <div style={{ fontSize:12, fontWeight:700, color:accentColor, marginBottom:12 }}>{sectionLabel}</div>
      {children}
    </div>
  );
}

const previews: React.ReactNode[] = [
  // 0 — Tipo de artículo
  <div key="0" style={{ display:"flex", flexDirection:"column", gap:0 }}>
    <InfoBox title="Enfoque Metodológico" desc="Selecciona la estructura de tu documento. La IA adaptará las secciones a generar." />
    <div style={{ display:"flex", flexDirection:"column", gap:5 }}>
      {([
        { icon:<BookOpen size={15}/>, title:"Artículo de investigación original", desc:"Estudio basado en datos empíricos", active:false },
        { icon:<Microscope size={15}/>, title:"Artículo de revisión sistemática", desc:"Análisis y síntesis de literatura", active:false },
        { icon:<BarChart2 size={15}/>, title:"Artículo Metodológico", desc:"Diseño o validación de métodos", active:false },
        { icon:<Landmark size={15}/>, title:"Estudio de Caso", desc:"Análisis profundo de un caso", active:false },
        { icon:<Lightbulb size={15}/>, title:"Artículo de Reflexión", desc:"Perspectiva crítica del autor", active:true },
      ] as { icon: React.ReactNode; title: string; desc: string; active: boolean }[]).map((item, i) => (
        <div key={i} style={{ display:"flex", alignItems:"center", gap:10, padding:"7px 11px", borderRadius:10, border:item.active?"1.5px solid #F0C94F":"1px solid #F1F5F9", background:"#fff" }}>
          <div style={{ width:28, height:28, borderRadius:7, background:item.active?"#FFFBEA":"#F8FAFC", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, color:item.active?"#D4A017":"#94A3B8" }}>{item.icon}</div>
          <div>
            <div style={{ fontSize:11, fontWeight:500, color:item.active?"#D4A017":"#334155" }}>{item.title}</div>
            <div style={{ fontSize:10, color:"#94A3B8" }}>{item.desc}</div>
          </div>
        </div>
      ))}
    </div>
  </div>,

  // 1 — Datos del autor (sin breve descripción)
  <div key="1" style={{ display:"flex", flexDirection:"column", gap:0 }}>
    <InfoBox title="Información del Investigador" desc="Completa tus datos académicos. La IA adaptará el tono según tu facultad y experiencia." />
    <SectionCard accentColor="#185FA5" sectionLabel="1. DATOS DEL AUTOR">
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"10px 14px" }}>
        <FieldRow label="NOMBRE COMPLETO" placeholder="Ej: María García López" />
        <FieldRow label="FACULTAD" placeholder="— Seleccionar —" isSelect />
        <FieldRow label="NIVEL ACADÉMICO" placeholder="— Seleccionar —" isSelect />
        <FieldRow label="DOCENTE / ASESOR" placeholder="Nombre del docente..." />
        <FieldRow label="CORREO INSTITUCIONAL" placeholder="ejemplo@universidad.edu" />
        <FieldRow label="PAÍS / CIUDAD" placeholder="— Seleccionar —" isSelect />
      </div>
    </SectionCard>
  </div>,

  // 2 — Contenido del artículo (sin objetivos específicos)
  <div key="2" style={{ display:"flex", flexDirection:"column", gap:0 }}>
    <InfoBox title="Contenido del Artículo" desc="Define el problema, objetivos y metodología para estructurar el marco teórico." />
    <SectionCard accentColor="#D97706" sectionLabel="2. DATOS DEL ARTÍCULO">
      <div style={{ display:"flex", flexDirection:"column", gap:3, marginBottom:10 }}>
        <div style={{ fontSize:10, fontWeight:600, color:"#475569", textTransform:"uppercase", letterSpacing:0.5 }}>TEMA / VACÍO TEMÁTICO</div>
        <div style={{ height:42, borderRadius:6, background:"#F8FAFC", border:"1px solid #CBD5E1", padding:"6px 10px", display:"flex", alignItems:"flex-start" }}>
          <span style={{ fontSize:11, color:"#94A3B8", lineHeight:1.3 }}>Ej: Impacto de la inteligencia artificial...<br/>¿Qué falta investigar en tu contexto?</span>
        </div>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"10px 14px" }}>
        <FieldRow label="OBJETIVO GENERAL" placeholder="Ej: Determinar la..." />
        <FieldRow label="HIPÓTESIS" placeholder="Ej: El uso de IA..." />
        <FieldRow label="TIPO DE INV." placeholder="Seleccionar" isSelect />
        <FieldRow label="ENFOQUE" placeholder="Seleccionar" isSelect />
        <FieldRow label="MUESTRA / POBLACIÓN" placeholder="Ej: 120 estudiantes..." />
        <FieldRow label="PERÍODO DE ESTUDIO" placeholder="Ej: 2020–2024" />
      </div>
    </SectionCard>
  </div>,

  // 3 — Formato y estilo (sin estilo de redacción)
  <div key="3" style={{ display:"flex", flexDirection:"column", gap:0 }}>
    <InfoBox title="Formato y Estilo" desc="Configura extensión, citación e idioma para cumplir con los requisitos de tu revista objetivo." />
    <SectionCard accentColor="#059669" sectionLabel="3. FORMATO Y ESTILO">
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"10px 14px", marginBottom:10 }}>
        <FieldRow label="EXTENSIÓN" placeholder="Seleccionar" isSelect />
        <FieldRow label="NORMA DE CITACIÓN" placeholder="Seleccionar" isSelect />
        <FieldRow label="IDIOMA" placeholder="Seleccionar" isSelect />
        <FieldRow label="REVISTA / CONGRESO" placeholder="Seleccionar" isSelect />
        <FieldRow label="N.º REFERENCIAS MÍN." placeholder="Ej: 20" />
        <FieldRow label="TIPO DE FUENTES" placeholder="— Seleccionar —" isSelect />
      </div>
      <div style={{ display:"flex", flexDirection:"column", gap:3 }}>
        <div style={{ fontSize:10, fontWeight:600, color:"#475569", textTransform:"uppercase", letterSpacing:0.5 }}>INSTRUCCIONES ESPECIALES</div>
        <div style={{ height:42, borderRadius:6, background:"#F8FAFC", border:"1px solid #CBD5E1", padding:"6px 10px", display:"flex", alignItems:"flex-start" }}>
          <span style={{ fontSize:11, color:"#94A3B8", lineHeight:1.3 }}>Ej: Solo fuentes post 2018, incluir estadísticas actuales...</span>
        </div>
      </div>
    </SectionCard>
  </div>,

  // 4 — Secciones / Dudas
  <div key="4" style={{ display:"flex", flexDirection:"column", gap:0 }}>
    <InfoBox title="Secciones del Documento" desc="Elige qué necesitas generar: apoyo previo para tu investigación o redacción de apartados." />
    <SectionCard accentColor="#7C3AED" sectionLabel="4. SECCIONES DEL DOCUMENTO">
      <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
        <div>
          <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:7 }}>
            <span style={{ fontSize:10, fontWeight:700, color:"#475569", textTransform:"uppercase", letterSpacing:0.5 }}>Preparación</span>
            <div style={{ flex:1, height:1, background:"#E2E8F0" }} />
          </div>
          <div style={{ display:"flex", flexWrap:"wrap", gap:5, marginBottom:7 }}>
            {["Reformula tu tema","Vacíos temáticos","Formula el objetivo","Autores recomendados"].map((p, i) => (
              <span key={p} style={{ padding:"3px 9px", borderRadius:20, fontSize:9, fontWeight:700, background:i===0?"#FFFBEA":"#F8FAFC", color:i===0?"#D4A017":"#64748B", border:`1px solid ${i===0?"#F0C94F":"#CBD5E1"}` }}>{p}</span>
            ))}
          </div>
          <div style={{ padding:"7px 10px", borderRadius:7, background:"#FFFBEA", border:"1px solid #FEF08A", fontSize:10, color:"#92400E", lineHeight:1.5 }}>
            <strong>Tip:</strong> Usa «Preparación» cuando aún estás definiendo tu tema.
          </div>
        </div>
        <div>
          <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:7 }}>
            <span style={{ fontSize:10, fontWeight:700, color:"#475569", textTransform:"uppercase", letterSpacing:0.5 }}>Redacción</span>
            <div style={{ flex:1, height:1, background:"#E2E8F0" }} />
          </div>
          <div style={{ display:"flex", flexWrap:"wrap", gap:5, marginBottom:7 }}>
            {["Introducción","Marco Teórico","Metodología","Resultados","Discusión","Conclusiones","Abstract"].map(p => (
              <span key={p} style={{ padding:"3px 9px", borderRadius:20, fontSize:9, fontWeight:700, background:"#F8FAFC", color:"#64748B", border:"1px solid #CBD5E1" }}>{p}</span>
            ))}
          </div>
          <div style={{ padding:"7px 10px", borderRadius:7, background:"#EEF2FF", border:"1px solid #C7D2FE", fontSize:10, color:"#3730A3", lineHeight:1.5 }}>
            <strong>Tip:</strong> Cuando tengas tu tema claro, selecciona «Redacción» para generar secciones específicas.
          </div>
        </div>
      </div>
    </SectionCard>
  </div>,

  // 5 — Genera y copia
  <div key="5" style={{ display:"flex", flexDirection:"column", gap:0 }}>
    <InfoBox title="Generar y Copiar Prompt" desc="Selecciona tu IA preferida y copia el prompt estructurado listo para usar." />
    <SectionCard accentColor="#4F46E5" sectionLabel="5. GENERAR PROMPT">
      <div style={{ marginBottom:12 }}>
        <div style={{ fontSize:10, fontWeight:600, color:"#475569", textTransform:"uppercase", letterSpacing:0.5, marginBottom:6 }}>INTELIGENCIA ARTIFICIAL</div>
        <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
          {["ChatGPT","Claude","Gemini","Copilot"].map((t, i) => (
            <div key={t} style={{ padding:"5px 12px", borderRadius:20, fontSize:10, fontWeight:600, background:i===1?"#EEF2FF":"#F8FAFC", color:i===1?"#4F46E5":"#64748B", border:`1px solid ${i===1?"#C7D2FE":"#CBD5E1"}` }}>{t}</div>
          ))}
        </div>
      </div>
      <div style={{ marginBottom:12 }}>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:6 }}>
          <div style={{ fontSize:10, fontWeight:600, color:"#475569", textTransform:"uppercase", letterSpacing:0.5 }}>VISTA PREVIA DEL PROMPT</div>
          <span style={{ fontSize:9, color:"#94A3B8", background:"#F1F5F9", padding:"2px 6px", borderRadius:4 }}>~380 palabras</span>
        </div>
        <div style={{ padding:12, borderRadius:6, background:"#F8FAFC", border:"1px dashed #CBD5E1" }}>
          {[92,78,85,70,55].map((w, i) => (
            <div key={i} style={{ display:"flex", alignItems:"center", gap:6, marginBottom:i<4?7:0 }}>
              <div style={{ width:4, height:4, borderRadius:"50%", background:"#C7D2FE", flexShrink:0 }} />
              <div style={{ height:6, width:`${w}%`, borderRadius:4, background:i===0?"#C7D2FE":"#E2E8F0" }} />
            </div>
          ))}
        </div>
      </div>
      <div style={{ display:"flex", flexDirection:"column", gap:7 }}>
        <div style={{ padding:"10px 14px", borderRadius:6, background:"#4F46E5", color:"#fff", fontSize:12, fontWeight:700, textAlign:"center", cursor:"pointer" }}>
          Generar y copiar prompt →
        </div>
        <div style={{ padding:"8px 14px", borderRadius:6, background:"#F8FAFC", color:"#475569", fontSize:11, fontWeight:600, textAlign:"center", cursor:"pointer", border:"1px solid #E2E8F0",display: "flex",alignItems: "center",justifyContent: "center",gap: "6px",whiteSpace: "nowrap"}}>
           <LuIterationCw size={14} />Editar formulario
        </div>
      </div>
    </SectionCard>
  </div>,
];

const GuiaUsoAnimada: React.FC<GuiaProps> = ({ isOpen, onClose }) => {
  const [active, setActive] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const pauseRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const startAutoPlay = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setActive(p => (p + 1) % 6);
    }, 3500);
  };

  useEffect(() => {
    if (!isOpen) return;
    startAutoPlay();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (pauseRef.current) clearTimeout(pauseRef.current);
    };
  }, [isOpen]);

  const handleStepClick = (i: number) => {
    // Pause auto-play
    if (timerRef.current) clearInterval(timerRef.current);
    if (pauseRef.current) clearTimeout(pauseRef.current);
    setActive(i);
    // Resume after 5 seconds
    pauseRef.current = setTimeout(() => {
      startAutoPlay();
    }, 5000);
  };

  if (!isOpen) return null;

  const s = steps[active];

  return (
    <div
      onClick={onClose}
      style={{ position:"fixed", inset:0, zIndex:200, display:"flex", alignItems:"center", justifyContent:"center", padding:16, background:"rgba(4,8,20,0.82)", backdropFilter:"blur(8px)" }}
    >
      <div
        onClick={(e: React.MouseEvent) => e.stopPropagation()}
        style={{ width:"100%", maxWidth:780, borderRadius:20, background:"#fff", border:"1px solid #e2e8f0", boxShadow:"0 32px 80px rgba(0,0,0,0.35)", overflow:"hidden", display:"flex", flexDirection:"column", fontFamily:"'Palatino Linotype', Georgia, serif" }}
      >
        {/* Header */}
        <div style={{ background:"linear-gradient(164deg,#634812,#000 36%,#302613 120%)", padding:"14px 20px", display:"flex", justifyContent:"space-between", alignItems:"center", borderBottom:"2px solid #C9A84C" }}>
          <div>
            <h2 style={{ margin:0, fontSize:18, fontWeight:900, color:"#fff", display:"flex", alignItems:"center", gap:8 }}>
              <BookOpen size={20} color="#C9A84C" /> Guía de uso
            </h2>
            <p style={{ margin:"2px 0 0", fontSize:11, color:"rgba(255,255,255,0.5)" }}>
              Genera prompts académicos en <strong style={{ color:"#C9A84C" }}>6 pasos</strong>
            </p>
          </div>
          <button onClick={onClose} style={{ width:30, height:30, borderRadius:7, background:"rgba(255,255,255,0.1)", border:"1px solid rgba(255,255,255,0.2)", color:"rgba(255,255,255,0.7)", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
            <X size={16} />
          </button>
        </div>

        {/* Body */}
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14, padding:"16px 20px 20px", background:"#f8fafc" }}>

          {/* Steps list */}
          <div style={{ display:"flex", flexDirection:"column", gap:5 }}>
            {steps.map((step, i) => (
              <div
                key={step.num}
                onClick={() => handleStepClick(i)}
                style={{
                  borderRadius:10, padding:"9px 12px", cursor:"pointer",
                  background:i===active?step.bg:"#fff",
                  transition:"all 0.2s",
                  borderStyle:"solid",
                  borderTopWidth:1, borderRightWidth:1, borderBottomWidth:1, borderLeftWidth:3,
                  borderTopColor:i===active?step.border:"#e2e8f0",
                  borderRightColor:i===active?step.border:"#e2e8f0",
                  borderBottomColor:i===active?step.border:"#e2e8f0",
                  borderLeftColor:step.color,
                }}
              >
                <div style={{ display:"flex", alignItems:"center", gap:7, marginBottom:3 }}>
                  <div style={{ width:22, height:22, borderRadius:6, background:step.bg, border:`1px solid ${step.border}`, display:"flex", alignItems:"center", justifyContent:"center", color:step.color, flexShrink:0 }}>
                    {step.icon}
                  </div>
                  <span style={{ fontSize:11, fontWeight:800, color:"#1a202c" }}>{step.title}</span>
                </div>
                <p style={{ margin:"0 0 4px 29px", fontSize:10, color:"#718096", lineHeight:1.45 }}>{step.desc}</p>
                <div style={{ marginLeft:29, display:"flex", flexWrap:"wrap", gap:3 }}>
                  {step.tags.map(tag => (
                    <span key={tag} style={{ padding:"1px 6px", borderRadius:20, background:step.bg, border:`1px solid ${step.border}`, fontSize:9, fontWeight:700, color:step.color }}>{tag}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Right panel */}
          <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
            {/* Preview — altura fija */}
            <div style={{ borderRadius:12, border:"1px solid #e2e8f0", background:"#fff", boxShadow:"0 2px 12px rgba(0,0,0,0.06)", height:420, overflow:"hidden", display:"flex", flexDirection:"column" }}>
              <div style={{ background:"#f8fafc", borderBottom:"1px solid #e2e8f0", padding:"8px 12px", display:"flex", alignItems:"center", gap:6, flexShrink:0 }}>
                {["#E24B4A","#EF9F27","#639922"].map(c => <div key={c} style={{ width:7, height:7, borderRadius:"50%", background:c }} />)}
                <span style={{ fontSize:10, color:"#94a3b8", marginLeft:4, fontWeight:600 }}>{s.title}</span>
              </div>
              <div style={{ flex:1, overflowY:"auto", padding:14 }}>
                {previews[active]}
              </div>
            </div>

            {/* Progress */}
            <div style={{ display:"flex", alignItems:"center", gap:8 }}>
              <div style={{ flex:1, height:3, background:"#e2e8f0", borderRadius:2, overflow:"hidden" }}>
                <div style={{ width:`${((active+1)/6)*100}%`, height:"100%", background:s.color, borderRadius:2, transition:"width 0.4s ease" }} />
              </div>
              <span style={{ fontSize:10, color:"#94a3b8", fontWeight:600 }}>{active+1} / 6</span>
            </div>

            {/* CTA */}
            <button
              onClick={onClose}
              style={{ width:"100%", padding:"11px 0", borderRadius:9, border:"none", background:"linear-gradient(135deg,#003087,#0055cc)", color:"#fff", fontSize:13, fontWeight:800, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", gap:7, letterSpacing:0.2, fontFamily:"inherit" }}
            >
              ¡Entendido, comenzar! <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GuiaUsoAnimada;