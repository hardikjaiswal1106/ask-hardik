export default function MarioBackground() {
  const Cloud = ({ scale = 1 }: { scale?: number }) => (
    <div style={{ transform: `scale(${scale})` }}>
      <div style={{display:"grid",gridTemplateColumns:"repeat(9,12px)",gridTemplateRows:"repeat(4,12px)"}}>
        {[
          0,0,0,1,1,0,0,0,0,
          0,0,1,1,1,1,1,0,0,
          0,1,1,1,1,1,1,1,0,
          1,1,1,1,1,1,1,1,1,
        ].map((v,i) => (
          <div key={i} style={{width:12,height:12,background: v ? (i>=27 ? "#C8C8C8" : "#FFFFFF") : "transparent"}} />
        ))}
      </div>
    </div>
  );

  const QBlock = () => (
    <div className="w-14 h-14 flex items-center justify-center" style={{background:"#E8A000",boxShadow:"inset -4px -4px 0px #8B5000, inset 4px 4px 0px #FFD000, 3px 3px 0px #000"}}>
      <span className="text-white font-black text-xl" style={{textShadow:"2px 2px 0px #000"}}>?</span>
    </div>
  );

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
      <div className="absolute inset-0 bg-[#5C94FC]" />

      <div className="absolute top-[18%] left-[4%]"><Cloud scale={1.1} /></div>
      <div className="absolute top-[42%] left-[60%]"><Cloud scale={0.9} /></div>
      <div className="absolute top-[30%] right-[6%]"><Cloud scale={1} /></div>

      <div className="absolute top-[30%] left-[16%]"><QBlock /></div>
      <div className="absolute top-[34%] right-[22%]"><QBlock /></div>
      <div className="absolute top-[20%] left-[42%]"><QBlock /></div>

      <div className="absolute bottom-[12%] left-[-1%]">
        <div style={{width:220,height:110,background:"#00A800",borderRadius:"50% 50% 0 0",boxShadow:"inset -8px 0px 0px #006800, inset 8px 0px 0px #00CC00"}} />
        <div style={{width:220,height:16,background:"#006800"}} />
      </div>
      <div className="absolute bottom-[12%] left-[12%]">
        <div style={{width:140,height:70,background:"#00A800",borderRadius:"50% 50% 0 0",boxShadow:"inset -6px 0px 0px #006800, inset 6px 0px 0px #00CC00"}} />
      </div>

      <div className="absolute bottom-[12%] right-[-1%]">
        <div style={{width:260,height:130,background:"#00A800",borderRadius:"50% 50% 0 0",boxShadow:"inset -8px 0px 0px #006800, inset 8px 0px 0px #00CC00"}} />
        <div style={{width:260,height:16,background:"#006800"}} />
      </div>
      <div className="absolute bottom-[12%] right-[14%]">
        <div style={{width:160,height:80,background:"#00A800",borderRadius:"50% 50% 0 0",boxShadow:"inset -6px 0px 0px #006800, inset 6px 0px 0px #00CC00"}} />
      </div>

      <div className="absolute bottom-[11%] left-[16%]">
        <div style={{width:80,height:32,background:"#00A800",boxShadow:"inset -4px 0px 0px #006800, inset 4px 0px 0px #00CC00, inset 0px 4px 0px #00CC00, 3px 3px 0px #000",marginLeft:-4}} />
        <div style={{width:64,height:96,background:"#00A800",boxShadow:"inset -4px 0px 0px #006800, inset 4px 0px 0px #00CC00",margin:"0 auto"}} />
      </div>

      <div className="absolute bottom-[11%] right-[16%]">
        <div style={{width:80,height:32,background:"#00A800",boxShadow:"inset -4px 0px 0px #006800, inset 4px 0px 0px #00CC00, inset 0px 4px 0px #00CC00, 3px 3px 0px #000",marginLeft:-4}} />
        <div style={{width:64,height:72,background:"#00A800",boxShadow:"inset -4px 0px 0px #006800, inset 4px 0px 0px #00CC00",margin:"0 auto"}} />
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <div className="flex overflow-hidden" style={{height:32}}>
          {Array.from({length:60}).map((_,i) => (
            <div key={i} style={{minWidth:48,height:32,background: i%2===0 ? "#C87020" : "#B86010",boxShadow:"inset -2px -2px 0px #8B4000, inset 2px 2px 0px #E89040",borderRight:"1px solid #8B4000"}} />
          ))}
        </div>
        <div style={{height:80,background:"#C87020",boxShadow:"inset 0px 4px 0px #E89040"}} />
      </div>
    </div>
  )
}
