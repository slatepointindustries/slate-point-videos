import {Audio, staticFile, registerRoot, Composition, AbsoluteFill, useCurrentFrame, interpolate, spring, useVideoConfig} from 'remotion';
import React from 'react';
const Test = () => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  const s = spring({frame: f, fps, config:{damping:12}});
  const n = Math.round(interpolate(f,[0,60],[0,1000],{extrapolateRight:'clamp'}));
  return <AbsoluteFill style={{background:'#07080a',alignItems:'center',justifyContent:'center',
    backgroundImage:'radial-gradient(#1c1f24 1.5px, transparent 1.5px)',backgroundSize:'28px 28px'}}>
    <Audio src={staticFile('test.mp3')}/>
    <div style={{fontFamily:'sans-serif',fontWeight:800,fontSize:160,color:'#3dff8a',
      textShadow:'0 0 30px #3dff8a',transform:`scale(${s})`}}>+${n.toLocaleString()}</div>
  </AbsoluteFill>;
};
registerRoot(() => <Composition id="Test" component={Test} durationInFrames={120} fps={30} width={1920} height={1080}/>);
