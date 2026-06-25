"use client";
import { useEffect, useState, useRef } from "react";

type Stage = "scroll" | "terminal" | "redflash" | "glitch" | "shatter" | "transfer" | "minimize";

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [stage, setStage] = useState<Stage>("scroll");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [terminalLines, setTerminalLines] = useState<string[]>([]);
  const [typingText, setTypingText] = useState("");
  const [fadingOut, setFadingOut] = useState(false);
  const [dialogY, setDialogY] = useState(60);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const scrollMessages = [
    "Resolving dependencies...",
    "Compiling modules...",
    "Building runtime...",
    "Establishing connection...",
    "Initialization complete...",
  ];

  const terminalCommands = [
    "FIREWALL BYPASSED...",
    "ENCRYPTING TRACE...",
    "ACCESS GRANTED",
  ];

  const getCurrentMessage = () => {
    const percent = (scrollProgress / 5000) * 100;
    if (percent < 20) return scrollMessages[0];
    if (percent < 40) return scrollMessages[1];
    if (percent < 60) return scrollMessages[2];
    if (percent < 80) return scrollMessages[3];
    return scrollMessages[4];
  };

  const playShatterSound = () => {
    try {
      const ctx = new AudioContext();
      audioCtxRef.current = ctx;
      const bufferSize = ctx.sampleRate * 0.8;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.1));
      }
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      const gainNode = ctx.createGain();
      gainNode.gain.setValueAtTime(0.3, ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.8);
      source.connect(gainNode);
      gainNode.connect(ctx.destination);
      source.start();
    } catch (e) {}
  };

  // Scroll handler
  useEffect(() => {
    if (stage !== "scroll") return;
    const handleWheel = (e: WheelEvent) => {
      setScrollProgress((prev) => {
        const next = Math.min(prev + Math.abs(e.deltaY), 5000);
        if (next >= 5000) setStage("terminal");
        return next;
      });
    };
    window.addEventListener("wheel", handleWheel);
    return () => window.removeEventListener("wheel", handleWheel);
  }, [stage]);

  // Terminal lines typing effect
  useEffect(() => {
    if (stage !== "terminal") return;
    let lineIndex = 0;
    let charIndex = 0;
    setTerminalLines([]);
    setTypingText("");

    const typeInterval = setInterval(() => {
      const currentLine = terminalCommands[lineIndex];
      if (charIndex < currentLine.length) {
        setTypingText(currentLine.slice(0, charIndex + 1));
        charIndex++;
      } else {
        setTerminalLines((prev) => [...prev, currentLine]);
        setTypingText("");
        charIndex = 0;
        lineIndex++;
        if (lineIndex >= terminalCommands.length) {
          clearInterval(typeInterval);
          setTimeout(() => setStage("redflash"), 400);
        }
      }
    }, 40);

    return () => clearInterval(typeInterval);
  }, [stage]);

  // Red flash
  useEffect(() => {
    if (stage !== "redflash") return;
    const t = setTimeout(() => setStage("glitch"), 500);
    return () => clearTimeout(t);
  }, [stage]);

  // Glitch
  useEffect(() => {
    if (stage !== "glitch") return;
    const t = setTimeout(() => {
      playShatterSound();
      setStage("shatter");
    }, 900);
    return () => clearTimeout(t);
  }, [stage]);

  // Shatter to transfer
  useEffect(() => {
    if (stage !== "shatter") return;
    const t = setTimeout(() => setStage("transfer"), 1200);
    return () => clearTimeout(t);
  }, [stage]);

  // Transfer to minimize
  useEffect(() => {
    if (stage !== "transfer") return;
    const t = setTimeout(() => setStage("minimize"), 4000);
    return () => clearTimeout(t);
  }, [stage]);

  // Minimize animation
  useEffect(() => {
    if (stage !== "minimize") return;
    let y = 0;
    const interval = setInterval(() => {
      y += 8;
      setDialogY(y);
      if (y >= 120) {
        clearInterval(interval);
        setFadingOut(true);
        setTimeout(() => onComplete(), 800);
      }
    }, 16);
    return () => clearInterval(interval);
  }, [stage, onComplete]);

  const percent = Math.round((scrollProgress / 5000) * 100);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
      style={{
        background: stage === "redflash" ? "#8B0000" : "#000000",
        opacity: fadingOut ? 0 : 1,
        transition: fadingOut ? "opacity 0.8s ease-in-out" : "background 0.1s",
      }}
    >
      <style>{`
        @keyframes flyArc {
          0%   { left:28px;  top:30px;  opacity:0;   transform:rotate(-10deg) scale(0.7); }
          10%  { left:40px;  top:14px;  opacity:1;   transform:rotate(-5deg)  scale(0.85); }
          30%  { left:100px; top:2px;   opacity:1;   transform:rotate(0deg)   scale(1); }
          50%  { left:180px; top:0px;   opacity:1;   transform:rotate(5deg)   scale(1); }
          70%  { left:280px; top:8px;   opacity:1;   transform:rotate(12deg)  scale(0.9); }
          88%  { left:340px; top:28px;  opacity:1;   transform:rotate(18deg)  scale(0.8); }
          95%  { left:358px; top:36px;  opacity:0.4; transform:rotate(20deg)  scale(0.7); }
          100% { left:358px; top:40px;  opacity:0;   transform:rotate(20deg)  scale(0.6); }
        }
        .paper { position:absolute; width:22px; height:26px; animation:flyArc 1.4s ease-in-out infinite; }

        @keyframes blockFill { 0%{opacity:1;} 95%{opacity:1;} 100%{opacity:0;} }
        .progress-block { height:100%; width:12px; background:#000080; flex-shrink:0; animation:blockFill 2.8s steps(1,end) infinite; opacity:0; }
        .progress-block:nth-child(1){animation-delay:0s;}
        .progress-block:nth-child(2){animation-delay:0.2s;}
        .progress-block:nth-child(3){animation-delay:0.4s;}
        .progress-block:nth-child(4){animation-delay:0.6s;}
        .progress-block:nth-child(5){animation-delay:0.8s;}
        .progress-block:nth-child(6){animation-delay:1.0s;}
        .progress-block:nth-child(7){animation-delay:1.2s;}
        .progress-block:nth-child(8){animation-delay:1.4s;}
        .progress-block:nth-child(9){animation-delay:1.6s;}
        .progress-block:nth-child(10){animation-delay:1.8s;}
        .progress-block:nth-child(11){animation-delay:2.0s;}
        .progress-block:nth-child(12){animation-delay:2.2s;}
        .progress-block:nth-child(13){animation-delay:2.4s;}
        .progress-block:nth-child(14){animation-delay:2.6s;}

        @keyframes glitchShift {
          0%   { transform:translate(0,0) skew(0deg); filter:none; }
          10%  { transform:translate(-4px,2px) skew(-2deg); filter:hue-rotate(90deg) brightness(1.5); }
          20%  { transform:translate(4px,-2px) skew(2deg); filter:hue-rotate(180deg) brightness(0.8); }
          30%  { transform:translate(-2px,4px) skew(1deg); filter:hue-rotate(270deg) brightness(1.8); }
          40%  { transform:translate(6px,-4px) skew(-3deg); filter:hue-rotate(0deg) brightness(0.5); }
          50%  { transform:translate(-6px,2px) skew(3deg); filter:hue-rotate(90deg) brightness(2); }
          60%  { transform:translate(2px,-6px) skew(-1deg); filter:hue-rotate(180deg) brightness(1.2); }
          70%  { transform:translate(-4px,4px) skew(2deg); filter:hue-rotate(270deg) brightness(0.7); }
          80%  { transform:translate(4px,2px) skew(-2deg); filter:hue-rotate(0deg) brightness(1.5); }
          90%  { transform:translate(-2px,-2px) skew(1deg); filter:hue-rotate(90deg) brightness(1); }
          100% { transform:translate(0,0) skew(0deg); filter:none; }
        }
        .glitch { animation:glitchShift 0.1s infinite; }

        @keyframes crackDraw {
          from { stroke-dashoffset: 300; }
          to   { stroke-dashoffset: 0; }
        }
        .crack { stroke-dasharray:300; stroke-dashoffset:300; animation:crackDraw 0.6s ease-out forwards; }

        @keyframes blink { 0%,100%{opacity:1;} 50%{opacity:0;} }
        .cursor { animation:blink 0.7s infinite; }

        @keyframes scanline {
          0% { transform:translateY(-100%); }
          100% { transform:translateY(100vh); }
        }
        .scanline {
          position:absolute;
          left:0;right:0;height:2px;
          background:rgba(0,255,0,0.05);
          animation:scanline 3s linear infinite;
        }
      `}</style>

      {/* Scanlines */}
      <div className="scanline" />

      {/* SCROLL STAGE */}
      {(stage === "scroll" || stage === "terminal") && (
        <div style={{
          width:500,
          fontFamily:"'Courier New', monospace",
          color:"#00FF00",
        }}>
          {/* Terminal output */}
          <div style={{marginBottom:24,minHeight:120}}>
            {scrollMessages.map((msg, i) => {
              const msgPercent = i * 20;
              const visible = percent >= msgPercent;
              return visible ? (
                <div key={i} style={{
                  fontSize:13,
                  marginBottom:6,
                  color: i === 4 ? "#FFFFFF" : "#00FF00",
                  fontWeight: i === 4 ? "bold" : "normal",
                }}>
                  {msg}
                </div>
              ) : null;
            })}

            {/* Terminal hacking lines */}
            {stage === "terminal" && (
              <div style={{marginTop:16}}>
                {terminalLines.map((line, i) => (
                  <div key={i} style={{
                    fontSize:13,
                    marginBottom:6,
                    color: line === "ACCESS GRANTED" ? "#FF0000" : "#FF6600",
                    fontWeight:"bold",
                  }}>
                    {line}
                  </div>
                ))}
                {typingText && (
                  <div style={{fontSize:13,color:"#FF6600",fontWeight:"bold"}}>
                    {typingText}<span className="cursor">_</span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Progress bar */}
          {stage === "scroll" && (
            <>
              <div style={{
                width:"100%",
                height:16,
                background:"#111",
                border:"1px solid #00FF00",
                overflow:"hidden",
                marginBottom:8,
              }}>
                <div style={{
                  height:"100%",
                  width:`${percent}%`,
                  background:"#00FF00",
                  transition:"width 0.05s linear",
                  boxShadow:"0 0 8px #00FF00",
                }} />
              </div>
              <div style={{fontSize:11,color:"#00FF00",textAlign:"right"}}>
                {percent}% — scroll to continue
              </div>
            </>
          )}
        </div>
      )}

      {/* GLITCH STAGE */}
      {stage === "glitch" && (
        <div className="glitch" style={{
          width:"100%",height:"100%",
          background:"#000",
          display:"flex",
          alignItems:"center",
          justifyContent:"center",
        }}>
          <div style={{
            fontFamily:"'Courier New', monospace",
            color:"#FF0000",
            fontSize:32,
            fontWeight:"bold",
            textShadow:"4px 0 #00FF00, -4px 0 #0000FF",
            letterSpacing:"0.2em",
          }}>
            ACCESS GRANTED
          </div>
        </div>
      )}

      {/* SHATTER STAGE */}
      {stage === "shatter" && (
        <div style={{position:"relative",width:"100%",height:"100%",background:"#000"}}>
          <svg
            style={{position:"absolute",inset:0,width:"100%",height:"100%"}}
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Cracks spreading from centre */}
            <line className="crack" x1="50%" y1="50%" x2="15%" y2="10%" stroke="white" strokeWidth="1.5" style={{animationDelay:"0s"}}/>
            <line className="crack" x1="50%" y1="50%" x2="80%" y2="5%" stroke="white" strokeWidth="1" style={{animationDelay:"0.05s"}}/>
            <line className="crack" x1="50%" y1="50%" x2="95%" y2="35%" stroke="white" strokeWidth="1.5" style={{animationDelay:"0.1s"}}/>
            <line className="crack" x1="50%" y1="50%" x2="100%" y2="70%" stroke="white" strokeWidth="1" style={{animationDelay:"0.15s"}}/>
            <line className="crack" x1="50%" y1="50%" x2="75%" y2="100%" stroke="white" strokeWidth="1.5" style={{animationDelay:"0.2s"}}/>
            <line className="crack" x1="50%" y1="50%" x2="40%" y2="100%" stroke="white" strokeWidth="1" style={{animationDelay:"0.08s"}}/>
            <line className="crack" x1="50%" y1="50%" x2="10%" y2="80%" stroke="white" strokeWidth="1.5" style={{animationDelay:"0.12s"}}/>
            <line className="crack" x1="50%" y1="50%" x2="0%" y2="40%" stroke="white" strokeWidth="1" style={{animationDelay:"0.18s"}}/>
            <line className="crack" x1="50%" y1="50%" x2="20%" y2="0%" stroke="white" strokeWidth="1.5" style={{animationDelay:"0.22s"}}/>
            <line className="crack" x1="30%" y1="20%" x2="60%" y2="10%" stroke="white" strokeWidth="0.8" style={{animationDelay:"0.3s"}}/>
            <line className="crack" x1="70%" y1="30%" x2="90%" y2="60%" stroke="white" strokeWidth="0.8" style={{animationDelay:"0.35s"}}/>
            <line className="crack" x1="20%" y1="70%" x2="50%" y2="90%" stroke="white" strokeWidth="0.8" style={{animationDelay:"0.25s"}}/>
            <line className="crack" x1="60%" y1="70%" x2="80%" y2="95%" stroke="white" strokeWidth="0.8" style={{animationDelay:"0.4s"}}/>
          </svg>
          <div style={{
            position:"absolute",inset:0,
            background:"rgba(255,0,0,0.05)",
          }} />
        </div>
      )}

      {/* TRANSFER STAGE */}
      {(stage === "transfer" || stage === "minimize") && (
        <div style={{
          transform:`translateY(${dialogY}px)`,
          transition: stage === "minimize" ? "none" : "transform 0.4s cubic-bezier(0.34,1.56,0.64,1)",
        }}>
          <div style={{
            background:"#D4D0C8",
            borderTop:"2px solid #FFFFFF",
            borderLeft:"2px solid #FFFFFF",
            borderRight:"2px solid #808080",
            borderBottom:"2px solid #808080",
            width:420,
            boxShadow:"2px 2px 8px rgba(0,0,0,0.8)",
            fontFamily:"Tahoma, Arial, sans-serif",
            fontSize:13,
          }}>
            {/* Title bar */}
            <div style={{
              background:"linear-gradient(to right, #000080, #1084d0)",
              color:"white",
              padding:"4px 6px",
              display:"flex",
              justifyContent:"space-between",
              alignItems:"center",
              fontWeight:"bold",
              fontSize:12,
            }}>
              <div style={{display:"flex",alignItems:"center",gap:6}}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <rect x="2" y="4" width="9" height="11" fill="white" stroke="#aaa" strokeWidth="0.5"/>
                  <rect x="5" y="1" width="9" height="11" fill="white" stroke="#aaa" strokeWidth="0.5"/>
                </svg>
                System Breach Detected
              </div>
              <div style={{
                background:"#D4D0C8",
                borderTop:"1px solid #FFF",
                borderLeft:"1px solid #FFF",
                borderRight:"1px solid #808080",
                borderBottom:"1px solid #808080",
                width:18,height:18,fontSize:10,
                display:"flex",alignItems:"center",justifyContent:"center",color:"#000",
              }}>✕</div>
            </div>

            {/* Body */}
            <div style={{padding:"16px 20px 14px 20px"}}>

              {/* Folders */}
              <div style={{position:"relative",height:90,display:"flex",alignItems:"flex-end",justifyContent:"space-between",marginBottom:12}}>
                <div style={{width:72,height:60,flexShrink:0}}>
                  <svg viewBox="0 0 72 60" width="72" height="60">
                    <path d="M4 16 H28 L34 10 H68 V20 H4 Z" fill="#F5C542" stroke="#A06B00" strokeWidth="1.5"/>
                    <rect x="4" y="20" width="64" height="34" rx="2" fill="#FFD54A" stroke="#A06B00" strokeWidth="1.5"/>
                    <rect x="8" y="24" width="56" height="4" fill="rgba(255,255,255,0.35)"/>
                    <rect x="14" y="4" width="14" height="16" fill="white" stroke="#ccc" strokeWidth="0.5"/>
                    <line x1="16" y1="8" x2="26" y2="8" stroke="#bbb" strokeWidth="1"/>
                    <line x1="16" y1="11" x2="26" y2="11" stroke="#bbb" strokeWidth="1"/>
                  </svg>
                </div>

                <div className="paper">
                  <svg viewBox="0 0 22 26" width="22" height="26">
                    <polygon points="0,0 15,0 22,7 22,26 0,26" fill="white" stroke="#999" strokeWidth="1"/>
                    <polygon points="15,0 15,7 22,7" fill="#D0D0D0" stroke="#999" strokeWidth="0.5"/>
                    <line x1="3" y1="10" x2="16" y2="10" stroke="#bbb" strokeWidth="1.2"/>
                    <line x1="3" y1="14" x2="16" y2="14" stroke="#bbb" strokeWidth="1.2"/>
                    <line x1="3" y1="18" x2="12" y2="18" stroke="#bbb" strokeWidth="1.2"/>
                  </svg>
                </div>

                <div style={{width:72,height:60,flexShrink:0}}>
                  <svg viewBox="0 0 72 60" width="72" height="60">
                    <path d="M4 16 H28 L34 10 H68 V20 H4 Z" fill="#F5C542" stroke="#A06B00" strokeWidth="1.5"/>
                    <rect x="4" y="20" width="64" height="34" rx="2" fill="#FFD54A" stroke="#A06B00" strokeWidth="1.5"/>
                    <rect x="8" y="24" width="56" height="4" fill="rgba(255,255,255,0.35)"/>
                  </svg>
                </div>
              </div>

              {/* Text */}
              <div style={{color:"#000",fontSize:12,marginBottom:12,lineHeight:1.6}}>
                <div style={{fontWeight:"bold"}}>Accessing your system...</div>
                <div style={{color:"#444"}}>From 'Your Computer' to 'My Server'</div>
              </div>

              {/* Progress */}
              <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:8}}>
                <div style={{flex:1,height:16,background:"#FFFFFF",borderTop:"1px solid #808080",borderLeft:"1px solid #808080",borderRight:"1px solid #FFFFFF",borderBottom:"1px solid #FFFFFF",padding:2,overflow:"hidden"}}>
                  <div style={{height:"100%",display:"flex",gap:2,alignItems:"center"}}>
                    {Array.from({length:14}).map((_,i) => (
                      <div key={i} className="progress-block" />
                    ))}
                  </div>
                </div>
                <span style={{fontSize:12,color:"#000",whiteSpace:"nowrap"}}>Stealing focus...</span>
              </div>

              {/* Cancel button */}
              <div style={{display:"flex",justifyContent:"flex-end",marginTop:10}}>
                <div style={{
                  background:"#D4D0C8",
                  borderTop:"2px solid #FFFFFF",
                  borderLeft:"2px solid #FFFFFF",
                  borderRight:"2px solid #808080",
                  borderBottom:"2px solid #808080",
                  padding:"4px 20px",
                  fontSize:12,
                  cursor:"default",
                  minWidth:75,
                  textAlign:"center",
                }}>Too Late</div>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}
