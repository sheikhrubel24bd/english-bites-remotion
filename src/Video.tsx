import React from "react";
import {AbsoluteFill,Audio,Sequence,interpolate,useCurrentFrame,staticFile} from "remotion";
import timing from "./voiceTiming.json";

const INK="#202923", GREEN="#006A4E", RED="#E53935";
const drawings=[
  ["M115 180 Q210 90 300 180 T485 180","M180 210 L180 270 L410 270 L410 210","M215 210 L215 245 M270 210 L270 245 M325 210 L325 245"],
  ["M130 200 L270 95 L410 200","M170 190 L170 300 L370 300 L370 190","M245 145 L245 215 L305 215 L305 145"],
  ["M130 220 Q270 90 420 220","M190 210 L190 300 L360 300 L360 210","M225 240 L260 270 L325 225"],
  ["M160 140 Q270 80 380 140","M270 140 L270 280","M220 230 L270 280 L320 230"],
  ["M130 180 Q270 80 410 180","M180 190 L180 285 L360 285 L360 190","M220 230 Q270 180 320 230"],
  ["M160 120 Q270 70 380 120","M180 150 Q130 210 180 270 Q230 300 270 250 Q310 300 360 270 Q410 210 360 150","M270 110 L270 280"],
  ["M140 190 L260 90 L390 190","M180 180 L180 290 L350 290 L350 180","M220 225 L255 260 L320 205"],
  ["M150 160 Q270 70 390 160","M170 190 L170 285 L370 285 L370 190","M210 225 L250 260 L330 205"],
  ["M140 190 Q270 80 400 190","M190 190 L190 290 L350 290 L350 190","M220 230 L260 265 L325 210"],
  ["M160 150 Q270 80 380 150","M190 170 L190 290 L350 290 L350 170","M240 210 Q270 180 300 210"]
];
const DrawnArt:React.FC<{index:number;progress:number}> = ({index,progress}) => {
 const paths=drawings[index%drawings.length];
 return <svg viewBox="0 0 540 340" style={{width:"100%",height:340,overflow:"visible"}}>
  {paths.map((d,i)=><path key={i} d={d} fill="none" stroke={i===2?RED:GREEN} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1100" strokeDashoffset={1100*(1-interpolate(progress,[i*.12,i*.12+.72],[0,1],{extrapolateLeft:"clamp",extrapolateRight:"clamp"}))}/>)}
 </svg>
};
const Scene:React.FC<{scene:any;index:number;start:number;end:number}> = ({scene,index,start,end}) => {
 const frame=useCurrentFrame();
 const dur=end-start;
 const progress=interpolate(frame,[0,Math.max(24,dur*.42)],[0,1],{extrapolateRight:"clamp"});
 const reveal=interpolate(frame,[dur*.35,dur*.48],[0,1],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});
 const handX=interpolate(progress,[0,1],[150,780]);
 return <AbsoluteFill style={{background:"#fffefa",padding:"65px 62px",color:INK,fontFamily:"'Noto Sans Bengali','Hind Siliguri',sans-serif"}}>
  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
   <div style={{fontSize:36,fontWeight:900,color:GREEN}}>ENGLISH BITES</div>
   <div style={{fontSize:25,fontWeight:800,color:RED}}>{String(index+1).padStart(2,"0")} / 10</div>
  </div>
  <div style={{marginTop:65,borderBottom:"3px solid #DCE8E0",paddingBottom:22,fontSize:25,fontWeight:800,color:GREEN,letterSpacing:3}}>TODAY'S WHITEBOARD LESSON</div>
  <div style={{height:400,marginTop:45,position:"relative"}}>
   <DrawnArt index={index} progress={progress}/>
   <div style={{position:"absolute",left:handX,top:interpolate(progress,[0,1],[120,240]),fontSize:58,transform:"rotate(-22deg)"}}>✍️</div>
  </div>
  <div style={{marginTop:18,minHeight:220,display:"flex",alignItems:"center",justifyContent:"center",textAlign:"center",fontSize:54,fontWeight:850,lineHeight:1.32,clipPath:`inset(0 ${(1-reveal)*100}% 0 0)`}}>{scene.english}</div>
  <div style={{width:"80%",height:6,background:RED,margin:"10px auto 30px",transform:"scaleX("+reveal+")",transformOrigin:"left",borderRadius:9}}/>
  <div style={{fontSize:27,fontWeight:900,color:GREEN,textAlign:"center"}}>বাংলা অর্থ</div>
  <div style={{marginTop:20,minHeight:170,fontSize:43,fontWeight:700,lineHeight:1.45,textAlign:"center",opacity:reveal}}>{scene.bengali}</div>
  <div style={{position:"absolute",bottom:55,left:62,right:62,display:"flex",justifyContent:"space-between",fontSize:22,fontWeight:800,color:GREEN}}>
   <span>LISTEN • REPEAT • SPEAK</span><span>ENGLISH BITES</span>
  </div>
 </AbsoluteFill>
};
export const EnglishBitesVideo:React.FC=()=>{
 const frame=useCurrentFrame();
 const scenes=timing.scenes;
 return <AbsoluteFill style={{background:"#fffefa"}}>
  {scenes.map((s:any,i:number)=>{
   const start=Math.floor(s.start*30);
   const end=Math.floor((s.end)*30);
   return <Sequence key={i} from={start} durationInFrames={Math.max(1,end-start)}>
    <Scene scene={s} index={i} start={start} end={end}/>
   </Sequence>;
  })}
  {scenes.flatMap((s:any,i:number)=>s.audio.map((a:any,j:number)=><Sequence key={i+"-"+j} from={Math.floor(a.start*30)} durationInFrames={Math.ceil(a.duration*30)}>
   <Audio src={staticFile("audio/"+a.src)}/>
  </Sequence>))}
  {frame<55?<AbsoluteFill style={{background:"#fffefa",justifyContent:"center",alignItems:"center",fontSize:48,fontWeight:900,color:GREEN}}>ENGLISH BITES</AbsoluteFill>:null}
 </AbsoluteFill>;
};