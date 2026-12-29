// 카메라 한 대 + 깊이가 다른 겹. 가로 1920×1080 기준. t = 지금 초
import React from 'react';
import {Easing, interpolate} from 'remotion';
const SOFT = Easing.bezier(.45, 0, .25, 1), clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'};
const go = (t, a, d, from, to, e) => interpolate(t, [a, a + d], [from, to], {...clamp, easing: e});
/* 시각에 따라 바뀌는 값 — keys = [[시작 초, 걸리는 초, 갈 값], …]. 앞 값에서 이 값으로 부드럽게 */
export const track = (t, v0, keys, e = SOFT) => { let v = v0; for (const [a, d, b] of keys) { if (t < a) break; v = go(t, a, d, v, b, e); } return v; };
/* 카메라 — <Cam.Provider value={{x, y, z}}> 안에 <Lay>를 겹겹이. (x, y)가 화면 가운데에 오고 z = 배율 */
export const Cam = React.createContext({x: 960, y: 540, z: 1});
/* 겹 — p = 깊이. 0 = 안 움직이는 하늘, 1 = 기준이 되는 겹, 1보다 크면 카메라 앞의 것 */
export const Lay = ({p = 1, blur, children}) => { const c = React.useContext(Cam), z = 1 + (c.z - 1) * p, dx = (c.x - 960) * p, dy = (c.y - 540) * p; return <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transformOrigin: '0 0', transform: `translate(${960 - z * (960 + dx)}px, ${540 - z * (540 + dy)}px) scale(${z})`, filter: blur ? `blur(${blur}px)` : undefined}}>{children}</div>; };
