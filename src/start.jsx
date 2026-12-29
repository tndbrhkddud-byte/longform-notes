// 처음 시작할 때 이 파일을 복사해서 고친다. 장면 셋을 잇는 가장 작은 예.
// 보기: npx remotion studio src/start.jsx      뽑기: npm run render  → out/start.mp4
import React from 'react';
import {AbsoluteFill, Composition, registerRoot, useCurrentFrame, useVideoConfig} from 'remotion';
import {PushUp, Rise, StackPress, Whip} from './index';

const Page = ({color, children}) => <AbsoluteFill style={{background: color, color: '#fff', fontFamily: 'sans-serif', fontWeight: 900, fontSize: 160, alignItems: 'center', justifyContent: 'center'}}>{children}</AbsoluteFill>;

const Movie = () => {
  const {fps} = useVideoConfig(), t = useCurrentFrame() / fps;        // 지금 몇 초인가
  const one = <Page color="#3d5afe"><div><Rise q={t} text="첫 장면" /></div></Page>;
  const two = <Page color="#1d2333"><StackPress q={t - 2.5} n={5} w={500} h={90} x={710} floor={900} item={() => <div style={{height: 82, background: '#2a9d8f', borderRadius: 10}} />} /></Page>;
  const three = <Page color="#e4572e">끝</Page>;
  // 넘기기 하나가 장면 둘을 잇는다. 다음 넘기기가 시작되기 전에 갈아탄다
  return t < 4 ? <Whip q={t - 2} a={one} b={two} /> : <PushUp q={t - 5} a={two} b={three} />;
};

registerRoot(() => <Composition id="start" component={Movie} width={1920} height={1080} fps={30} durationInFrames={7 * 30} />);
