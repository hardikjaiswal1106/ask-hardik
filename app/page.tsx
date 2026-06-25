"use client";
import { useState, useCallback } from "react";
import MarioBackground from "@/components/MarioBackground";
import LoadingScreen from "@/components/LoadingScreen";

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [question, setQuestion] = useState("");
  const [bubbleOpen, setBubbleOpen] = useState(false);

  const handleLoadComplete = useCallback(() => {
    setLoading(false);
  }, []);

  const boxStyle = {
    background: "#E8A000",
    border: "3px solid #000",
    boxShadow: "3px 3px 0px #000",
  };
  const labelStyle = { fontFamily: "var(--font-press-start)" };

  return (
    <>
      {loading && <LoadingScreen onComplete={handleLoadComplete} />}

      <main className="relative min-h-screen w-full overflow-hidden flex flex-col justify-between py-6 px-8" style={{opacity: loading ? 0 : 1, transition:"opacity 0.5s ease"}}>

        <MarioBackground />

        <div className="relative z-20 flex justify-between items-start">

          <div className="flex flex-col gap-1.5">
            <span className="text-white text-[9px]" style={{fontFamily:"var(--font-press-start)",textShadow:"2px 2px 0px #000"}}>HARDIK</span>
            <span className="text-white text-[9px]" style={{fontFamily:"var(--font-press-start)",textShadow:"2px 2px 0px #000"}}>000000</span>
          </div>

          <div className="flex flex-col items-center gap-1.5">
            <div className="flex gap-1.5">
              <span style={{color:"#E52222",fontSize:"14px",textShadow:"1px 1px 0px #000"}}>♥</span>
              <span style={{color:"#E52222",fontSize:"14px",textShadow:"1px 1px 0px #000"}}>♥</span>
              <span style={{color:"#E52222",fontSize:"14px",textShadow:"1px 1px 0px #000"}}>♥</span>
            </div>
            <span className="text-white text-[9px]" style={{fontFamily:"var(--font-press-start)",textShadow:"2px 2px 0px #000"}}>WORLD 1-1</span>
          </div>

          <div className="flex flex-col items-end gap-2">
            <a href="https://linkedin.com/in/hardikjaiswal1106" target="_blank" rel="noreferrer" className="px-3 py-1.5 hover:-translate-x-0.5 hover:-translate-y-0.5 transition-transform" style={boxStyle}>
              <span className="text-black text-[8px]" style={labelStyle}>LINKEDIN</span>
            </a>
            <a href="mailto:hardikjaiswal@email.com" className="px-3 py-1.5 hover:-translate-x-0.5 hover:-translate-y-0.5 transition-transform" style={boxStyle}>
              <span className="text-black text-[8px]" style={labelStyle}>MAIL</span>
            </a>
            <a href="tel:+91XXXXXXXXXX" className="px-3 py-1.5 hover:-translate-x-0.5 hover:-translate-y-0.5 transition-transform" style={boxStyle}>
              <span className="text-black text-[8px]" style={labelStyle}>CALL</span>
            </a>
            <a href="#" className="px-3 py-1.5 hover:-translate-x-0.5 hover:-translate-y-0.5 transition-transform" style={boxStyle}>
              <span className="text-black text-[8px]" style={labelStyle}>MEET</span>
            </a>
          </div>

        </div>

        <div className="relative z-10 flex-1 flex items-center justify-center">

          <h1 className="absolute leading-none select-none pointer-events-none text-center w-full" style={{top:"50%",fontSize:"clamp(20px,3.5vw,52px)",fontFamily:"var(--font-press-start)",color:"rgba(255,255,255,0.22)",textShadow:"2px 2px 0px rgba(0,0,0,0.15)",letterSpacing:"0.15em"}}>
            HARDIK JAISWAL
          </h1>

          <div className="relative z-10 flex flex-col items-center">

            {bubbleOpen && (
              <div className="relative mb-3">
                <div className="px-5 py-4" style={{background:"#FFFFFF",border:"4px solid #000",boxShadow:"4px 4px 0px #000",minWidth:320}}>
                  <input autoFocus type="text" value={question} onChange={(e) => setQuestion(e.target.value)} onKeyDown={(e) => { if (e.key === "Escape") setBubbleOpen(false); }} placeholder="ask me anything..." className="w-full outline-none text-black text-[9px] tracking-wide bg-transparent" style={{fontFamily:"var(--font-press-start)"}} />
                </div>
                <div className="flex justify-center">
                  <div style={{width:0,height:0,borderLeft:"10px solid transparent",borderRight:"10px solid transparent",borderTop:"12px solid #000"}} />
                </div>
              </div>
            )}

            <div className="cursor-pointer flex flex-col items-center gap-3 group" onClick={() => setBubbleOpen(!bubbleOpen)}>
              <div className="w-28 h-28 flex items-center justify-center transition-transform duration-150 group-hover:scale-110 group-active:scale-95" style={{background:"rgba(0,0,0,0.2)",border:"4px solid #FFD700",boxShadow:"4px 4px 0px #000"}}>
                <span className="text-6xl">👾</span>
              </div>
              {!bubbleOpen && (
                <div className="px-3 py-1 animate-bounce" style={{background:"#FFD700",border:"3px solid #000",boxShadow:"3px 3px 0px #000"}}>
                  <span className="text-black text-[7px]" style={{fontFamily:"var(--font-press-start)"}}>CLICK ME!</span>
                </div>
              )}
            </div>

          </div>

        </div>

        <div className="relative z-20 flex justify-between items-center">
          <span className="text-[8px]" style={{fontFamily:"var(--font-press-start)",color:"#FFFFFF",textShadow:"2px 2px 0px #000",opacity:0.7}}>
            v1.0
          </span>
          <span className="text-[8px] animate-pulse" style={{fontFamily:"var(--font-press-start)",color:"#00FF00",textShadow:"2px 2px 0px #000"}}>
            AVAILABLE FOR HIRE
          </span>
        </div>

      </main>
    </>
  );
}
