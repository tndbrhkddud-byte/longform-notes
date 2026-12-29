// 예시. 도형과 가짜 글만 쓴다. 이름 = 부품 이름. 보기: npm run studio
import React from 'react';
import {AbsoluteFill, Composition, registerRoot, useCurrentFrame} from 'remotion';
import * as M from './index';
const A = 'absolute', {full, p01, rn, spr} = M, K = ['#3d5afe', '#2a9d8f', '#e4572e', '#f4a261', '#7b2cbf', '#0081a7', '#ef476f', '#588157'];
const F = {fontFamily: 'sans-serif', fontWeight: 900};
const Box = ({c = K[0], w = '100%', h = '100%', r = 24, px = 80, fg = '#fff', children}) => <div style={{width: w, height: h, background: c, borderRadius: r, display: 'flex', alignItems: 'center', justifyContent: 'center', color: fg, fontSize: px, boxSizing: 'border-box', ...F}}>{children}</div>;
const Pg = ({c = '#f4f4f2', children}) => <AbsoluteFill style={{background: c, overflow: 'hidden', ...F}}>{children}</AbsoluteFill>;
const Scene = ({i, t}) => <Pg c={K[i]}>{[0, 1, 2, 3].map((k) => <div key={k} style={{position: A, left: 200 + k * 420, top: 260 + 160 * rn(i * 7 + k), width: 260, height: 260, borderRadius: (i + k) % 2 ? 140 : 30, background: 'rgba(255,255,255,.28)'}} />)}<div style={{position: A, left: 0, right: 0, bottom: 120, textAlign: 'center', fontSize: 170, color: '#fff'}}>{t}</div></Pg>;
const a = <Scene i={0} t="A" />, b = <Scene i={2} t="B" />, NIGHT = '#1d2333';
const cards = (n, px) => Array.from({length: n}, (_, i) => <Box key={i} c={K[i % 8]} px={px}>{i + 1}</Box>);
const Big = ({children, c = '#1d2333', px = 200}) => <div style={{...full, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: px, color: c, ...F}}><div>{children}</div></div>;
const hill = (c, y, s) => <svg width="3400" height="1080" style={{position: A}}><path fill={c} d={`M0 1080V${y}` + Array.from({length: 17}, (_, i) => `Q${i * 200 + 100} ${y - 110 * (1 + rn(i + s))} ${i * 200 + 200} ${y}`).join('') + 'V1080Z'} /></svg>;
const LINES = [{text: '오른쪽으로 옮겨 간 뒤 다가갑니다', start: .3, end: 3.2, caps: [{text: '오른쪽으로 옮겨 간 뒤', start: .3}, {text: '다가갑니다', start: 2.2}]}], at = M.makeAt(LINES);
// 이름: [길이(초), 그리기(q)]
const D = {
  Ink: [3, (q) => <M.Ink q={q - .5} a={a} b={b} />], LineCarry: [3.4, (q) => <M.LineCarry q={q - .3} a={a} b={b} />], Barn: [2.8, (q) => <M.Barn q={q - .4} a={a} b={b} />],
  Iris: [3, (q) => <M.Iris q={q - .3} x={960} y={500} r={200} a={<Pg><div style={{position: A, left: 760, top: 300, width: 400, height: 400, borderRadius: 200, background: K[1]}} /></Pg>} b={b} />],
  PassBy: [2.2, (q) => <M.PassBy q={q - .5} a={a} b={b} />], Versus: [3, (q) => <M.Versus q={q - .2} l={<Scene i={0} t="" />} r={<Scene i={2} t="" />} b={<Scene i={1} t="결과" />} />],
  WarmLeak: [3, (q) => <M.WarmLeak q={q - .3} a={a} b={b} />], Whip: [2.2, (q) => <M.Whip q={q - .5} a={a} b={b} />], PushUp: [2, (q) => <M.PushUp q={q - .5} a={a} b={b} />], Blinds: [3, (q) => <M.Blinds q={q - .4} a={a} b={b} />],
  BgShift: [4.4, (q) => <M.BgShift q={q} at={[.3, 2, 3.8]} skies={[['#9fd0ea', '#eaf5f0'], ['#f2a65e', '#fbe0b0'], ['#1f2a52', '#4a4a7c']]}>{hill('#3b4a3a', 900, 2)}</M.BgShift>],
  DarkFlip: [4, (q) => <M.DarkFlip q={q} a={<Big>밝을 때</Big>} b={<Big c="#fff">어두울 때</Big>} />],
  TableDrop: [4.2, (q) => <M.TableDrop q={q} iw={1200} ih={675} items={cards(4, 300)} />],
  PullBack: [4.5, (q) => <M.PullBack q={q} main={<Box w={240} h={240} c={K[2]} px={60}>하나</Box>} others={[[-420, 0], [420, 0], [-700, 60], [700, 60]].map(([x, y], i) => ({x, y, n: <Box w={200} h={200} c={K[i + 3]} />}))} />],
  Layers: [4.5, (q) => <M.Layers q={q} layers={[{k: 0, n: <Pg c="#dcecf5" />}, {k: .3, n: hill('#a9c3b4', 700, 1)}, {k: .7, n: hill('#6f9a86', 850, 7)}, {k: 1.4, blur: 4, n: hill('#34594b', 1040, 4)}]} />],
  CrashZoom: [2.4, (q) => <M.CrashZoom q={q} x={1440} y={760}><Pg>{cards(8, 120).map((n, i) => <div key={i} style={{position: A, left: 60 + (i % 4) * 460, top: 60 + (i >> 2) * 500, width: 420, height: 440}}>{n}</div>)}</Pg></M.CrashZoom>],
  Explode: [4.6, (q) => <Pg><M.Explode q={q} w={700} h={700} y={.66} scale={.75} layers={['바닥', '중간', '덮개'].map((t, i) => ({z: i * 230, t, n: <Box c={K[i]} />}))} /></Pg>],
  Dive: [3.2, (q) => <M.Dive q={q} x={1180} y={560}><Pg c="#b7d3a8">{Array.from({length: 40}, (_, i) => <div key={i} style={{position: A, left: rn(i) * 1860, top: rn(i + 60) * 1000, width: 60, height: 60, borderRadius: 40, background: '#5d8650'}} />)}<div style={{position: A, left: 1100, top: 480, width: 160, height: 160}}><Box c={K[2]}>★</Box></div></Pg></M.Dive>],
  Panels: [3, (q) => <M.Panels q={q} items={[0, 1, 2].map((i) => <Scene key={i} i={i} t="" />)} />], Quad: [2.6, (q) => <M.Quad q={q} items={[0, 1, 2, 3].map((i) => (u) => <Box r={0} c={K[i]} px={200}>{Math.round(100 * p01(u, 0, 1))}</Box>)} />],
  Sakuga: [3, (q) => <Pg><M.Sakuga q={q} from={[260, 560]} to={[1550, 560]}><Box w={260} h={260} c={K[2]} /></M.Sakuga></Pg>],
  Timeline: [5.4, (q) => <M.Timeline q={q} axis={760} cardH={360} big={300} bigY={120} at={[.25, 2, 3.8]} go={[1.3, 3.1]} stops={[[2001, '시작'], [2006, '중간'], [2010, '끝']].map(([y, t], i) => ({y, card: <Box w={620} h={360} c={K[i]} px={110}>{t}</Box>}))} />],
  Slider: [5, (q) => <M.Slider q={q} a={<Scene i={5} t="전" />} b={<Scene i={3} t="후" />} />], Lock: [2.2, (q) => <Pg c={NIGHT}><div style={{position: A, left: 710, top: 340, width: 500, height: 400}}><Box c={K[1]}>대상</Box></div><M.Lock q={q - .5} x={710} y={340} w={500} h={400} /></Pg>],
  ScrollBrake: [3.2, (q) => <Pg><M.ScrollBrake q={q} w={1100} x={410} rowH={170} stop={34} lock={K[2]} rows={Array.from({length: 40}, (_, i) => <div style={{height: 150, padding: '10px 0'}}><Box c={K[i % 8]}>{i + 1}번 항목</Box></div>)} /></Pg>],
  StackPress: [3.8, (q) => <Pg><M.StackPress q={q} n={8} w={560} h={90} x={300} floor={980} item={(i) => <Box c={K[i]} r={10} />} count={(k, e) => <div style={{position: A, left: 1150, top: 380, fontSize: 260, transform: `scale(${1 + .12 * e})`}}>{k * 10}</div>} /></Pg>],
  Echo: [3.4, (q) => <Pg><M.Echo q={q} x={1200} y={760} dx={-130} dy={-80}><Box w={320} h={320} c={K[4]} /></M.Echo></Pg>], Sheen: [2.2, (q) => <Pg c={NIGHT}><div style={{position: A, left: 560, top: 290}}><M.Sheen q={q - .6}><Box w={800} h={500} c="#39435c">카드</Box></M.Sheen></div></Pg>],
  FlipCard: [3.4, (q) => <Pg c={NIGHT}><div style={{position: A, left: 560, top: 240}}><M.FlipCard q={q} w={800} h={600} front={<Box r={0} c="#39435c" px={260}>?</Box>} back={(u) => <Box r={0} c="#fff" fg={K[2]} px={260 * (1 + .1 * Math.exp(-u * 9))}>답</Box>} /></div></Pg>],
  Slam: [2.6, (q) => <Pg c={NIGHT}><div style={{...full, transform: M.slamShake(q)}}>{[[-600, 0], [600, 0]].map(([x], i) => <div key={i} style={{position: A, left: 960 + x - 150, top: 390, width: 300, height: 300, transform: M.nudge(q, x, 0)}}><Box c={K[i]} /></div>)}<M.Slam q={q} x={960} y={540}><Box w={620} h={300} c={K[2]} px={150}>쾅</Box></M.Slam></div></Pg>],
  Bounce: [4, (q) => <Pg><M.Bounce q={q} x={960} y={900} h={280}><Box w={280} h={280} c={K[3]} /></M.Bounce></Pg>], Fan: [4.2, (q) => <Pg c={NIGHT}><M.Fan q={q} items={cards(7, 160)} w={300} h={420} x={960} y={620} pick={3} /></Pg>],
  Deal: [3.4, (q) => <Pg c={NIGHT}><M.Deal q={q} w={400} h={260} deck={{x: 760, y: 780}} slots={Array.from({length: 8}, (_, i) => ({x: 70 + (i % 4) * 460, y: 90 + (i >> 2) * 320}))} items={cards(8, 120)} /></Pg>],
  Mosaic: [3.4, (q) => <Pg><M.Mosaic q={q} items={cards(6, 120)} at={[1.1]} layouts={[Array.from({length: 6}, (_, i) => ({x: 120 + (i % 3) * 580, y: 100 + ((i / 3) | 0) * 460, w: 540, h: 420})), Array.from({length: 6}, (_, i) => i ? {x: 1240, y: 60 + (i - 1) * 196, w: 560, h: 180} : {x: 100, y: 60, w: 1100, h: 964})]} /></Pg>],
  Pile: [3.6, (q) => <Pg c={NIGHT}><M.Pile q={q} x={960} y={680} w={800} h={420} items={cards(9, 160)} /></Pg>], ListIn: [3.6, (q) => <Pg><M.ListIn q={q} x={400} y={160} w={1100} rowH={160} items={['첫째', '둘째', '셋째', '넷째', '다섯째'].map((t) => <div style={{fontSize: 110}}>{t}</div>)} /></Pg>],
  LightUp: [3.8, (q) => <Pg c="#0d0f16"><M.LightUp q={q} cells={cards(6, 140).map((n, i) => ({x: 120 + (i % 3) * 580, y: 80 + ((i / 3) | 0) * 480, w: 540, h: 440, n}))} /></Pg>],
  Blueprint: [4, (q) => <M.Blueprint q={q} lines={['M500 800V400H1420V800Z', 'M440 400L960 180L1480 400', 'M860 800V560H1060V800']}><Pg><svg width="1920" height="1080"><path d="M500 800V400H1420V800Z" fill="#dfe6ee" /><path d="M440 400L960 180L1480 400" fill={K[0]} /><path d="M860 800V560H1060V800" fill={K[2]} /></svg></Pg></M.Blueprint>],
  RowEmbed: [3.4, (q) => <Pg><M.RowEmbed q={q} x={460} y={200} w={1000} rowH={150} rows={['가', '나', '다', '라'].map((t, i) => <div style={{height: 150, fontSize: 90, background: '#fff', borderBottom: '3px solid #ccd', padding: '16px 40px', boxSizing: 'border-box'}}>{t} · {(i + 1) * 25}</div>)} /></Pg>],
  Retype: [4.6, (q) => <Pg><Big px={150}><M.Retype q={q} head="오늘은 " wrong="흐림" right="맑음" /></Big></Pg>], Karaoke: [3.4, (q) => <Pg c={K[5]}><Big px={150}><M.Karaoke q={q} words={[['말에 ', .4, 1], ['맞춰 ', 1, 1.6], ['차오름', 1.6, 2.7]]} /></Big></Pg>],
  Rise: [2.4, (q) => <Pg><Big><M.Rise q={q - .2} text="한 글자씩 솟음" /></Big></Pg>], Drift: [3.2, (q) => <Pg><Big><M.Drift q={q - .2} text="흩어졌다 모임" /></Big></Pg>], Marker: [2, (q) => <Pg><Big>여기가 <M.Marker q={q - .6}>중요</M.Marker></Big></Pg>],
  Trace: [2.6, (q) => <Pg><Big><span style={{position: 'relative', display: 'inline-block', width: 520, textAlign: 'center'}}>이것<M.Trace q={q - .5} w={520} h={280} round /></span></Big></Pg>],
  Demote: [3.4, (q) => <Pg><M.Demote q={q} title="큰 제목" color="#1d2333">{(u) => <div style={{position: A, left: 260, top: 300, transform: `scale(${spr(u, 9, 9)})`}}><Box w={1400} h={600} c={K[1]}>본문</Box></div>}</M.Demote></Pg>],
  GroupPhoto: [3.6, (q) => <Pg><M.GroupPhoto q={q} flash={2.4} items={[[420, 520], [1500, 520], [760, 560], [1180, 560], [960, 640]].map(([x, y], i) => ({x, y, r: i % 2 ? 3 : -3, n: <Box w={300} h={420} c={K[i]} />}))} /></Pg>],
  // 카메라 + 겹 + 말에 맞춘 시각을 한 장면에
  Camera: [4.6, (q) => { const go = at(0, '오른쪽'), near = at(0, '다가갑'); return <Pg c="#dcecf5"><M.Cam.Provider value={{x: M.track(q, 760, [[go, near - go, 1360]]), y: M.track(q, 540, [[near, 1, 700]]), z: M.track(q, 1, [[near, 1, 1.5]])}}><M.Lay p={.3}>{hill('#a9c3b4', 700, 1)}</M.Lay><M.Lay p={.6}>{hill('#6f9a86', 860, 30)}</M.Lay><M.Lay>{[500, 940, 1380].map((x, i) => <div key={x} style={{position: A, left: x - 110, top: 640, width: 220, height: 260}}><Box c={K[i + 1]}>{i + 1}</Box></div>)}</M.Lay></M.Cam.Provider></Pg>; }],
};
const One = ({id}) => <AbsoluteFill style={{background: '#fff'}}>{D[id][1](useCurrentFrame() / 30 + 1e-4)}</AbsoluteFill>;
registerRoot(() => <>{Object.entries(D).map(([id, [d]]) => <Composition key={id} id={id} component={One} width={1920} height={1080} fps={30} durationInFrames={Math.round(d * 30)} defaultProps={{id}} />)}</>);
