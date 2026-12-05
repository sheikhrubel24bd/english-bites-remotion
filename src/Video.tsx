import React from "react";
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame, useVideoConfig} from "remotion";
import {lessonLines, lessonTitle} from "./lesson";

const GREEN="#006A4E";
const RED="#E53935";
const INK="#17211D";

const DrawLine: React.FC<{d:string; frame:number; delay?:number; color?:string; width?:number}> = ({d,frame,delay=0,color=INK,width=7}) => {
  const progress=interpolate(frame,[delay,delay+22],[1,0],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});
  return <path d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1200" strokeDashoffset={1200*progress}/>;
};

export const EnglishBitesVideo: React.FC = () => {
  const frame=useCurrentFrame();
  const {fps}=useVideoConfig();
  const intro=interpolate(frame,[0,20],[0,1],{extrapolateRight:"clamp"});
  const outro=interpolate(frame,[fps*84,fps*90],[1,0],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});
  const sceneFrames=fps*7.8;
  const activeIndex=Math.min(lessonLines.length-1,Math.max(0,Math.floor(Math.max(0,frame-fps*9)/sceneFrames)));
  const local=frame-fps*9-activeIndex*sceneFrames;
  const active=lessonLines[activeIndex];
  const appear=interpolate(local,[0,18],[0,1],{extrapolateRight:"clamp"});
  const titleAppear=interpolate(frame,[fps*2,fps*4],[0,1],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});
  const {width,height}=useVideoConfig();
  const markerX=interpolate(local,[0,28,60,95],[170,810,260,820],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});
  const markerY=interpolate(local,[0,28,60,95],[900,850,1160,1110],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});

  return <AbsoluteFill style={{backgroundColor:"#FDFDFB",color:INK,fontFamily:"'Noto Sans Bengali','Hind Siliguri',Arial,sans-serif",opacity:outro}}>
    <Audio src={staticFile("voiceover.mp3")} volume={1}/>
    <AbsoluteFill style={{padding:"76px 64px 64px"}}>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",opacity:intro}}>
        <div style={{display:"flex",alignItems:"center",gap:18}}>
          <div style={{width:64,height:64,border:"5px solid "+GREEN,borderRadius:18,display:"grid",placeItems:"center",fontSize:40,fontWeight:900,color:GREEN}}>E</div>
          <div style={{fontSize:38,fontWeight:900,letterSpacing:1}}>ENGLISH <span style={{color:GREEN}}>BITES</span></div>
        </div>
        <div style={{fontSize:22,fontWeight:800,color:GREEN,letterSpacing:2}}>LEARN DAILY</div>
      </div>
      <div style={{marginTop:95,textAlign:"center",opacity:titleAppear,transform:"translateY("+(1-titleAppear)*24+"px)"}}>
        <div style={{fontSize:25,color:GREEN,fontWeight:900,letterSpacing:5}}>SPEAK ENGLISH NATURALLY</div>
        <div style={{fontSize:58,fontWeight:900,lineHeight:1.2,marginTop:24}}>{lessonTitle}</div>
        <svg viewBox="0 0 500 36" style={{width:500,height:36,marginTop:18}}>
          <DrawLine d="M12 18 Q120 4 245 18 T488 18" frame={frame-fps*2} color={RED} width={8}/>
        </svg>
      </div>
      <div style={{flex:1,display:"flex",flexDirection:"column",justifyContent:"center",marginTop:15}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:30}}>
          <div style={{fontSize:24,color:GREEN,fontWeight:900,letterSpacing:3}}>TODAY'S SENTENCE</div>
          <div style={{fontSize:24,fontWeight:900,color:RED}}>{String(activeIndex+1).padStart(2,"0")} / 10</div>
        </div>
        <div style={{border:"3px solid #1D2923",borderRadius:34,padding:"54px 38px 58px",minHeight:570,boxShadow:"9px 10px 0 #E8F5EE",position:"relative",opacity:appear,transform:"translateY("+(1-appear)*28+"px)"}}>
          <svg viewBox="0 0 820 110" style={{width:"100%",height:110,overflow:"visible"}}>
            <DrawLine d="M18 55 Q200 8 400 55 T800 50" frame={local} color={GREEN} width={6}/>
          </svg>
          <div style={{fontSize:52,fontWeight:850,lineHeight:1.35,textAlign:"center",minHeight:205,display:"grid",placeItems:"center"}}>{active.english}</div>
          <svg viewBox="0 0 820 46" style={{width:"100%",height:46,marginTop:5}}>
            <DrawLine d="M40 22 Q210 35 410 20 T780 22" frame={local-18} color={RED} width={5}/>
          </svg>
          <div style={{textAlign:"center",fontSize:25,fontWeight:900,color:GREEN,marginTop:25}}>বাংলা অর্থ</div>
          <div style={{fontSize:42,fontWeight:700,lineHeight:1.5,textAlign:"center",marginTop:20,minHeight:125}}>{active.bengali}</div>
          <div style={{position:"absolute",right:28,bottom:22,fontSize:19,color:"#738078",fontWeight:700}}>ENGLISH BITES</div>
        </div>
        <div style={{display:"flex",justifyContent:"center",gap:12,marginTop:34}}>
          {lessonLines.map((_,i)=><div key={i} style={{width:i===activeIndex?42:14,height:14,borderRadius:12,background:i===activeIndex?RED:"#C8D5CE"}}/>)}
        </div>
      </div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",fontSize:23,fontWeight:800,color:GREEN}}>
        <span>LISTEN • REPEAT • REMEMBER</span><span style={{color:RED}}>PRACTICE EVERY DAY</span>
      </div>
    </AbsoluteFill>
  </AbsoluteFill>;
};