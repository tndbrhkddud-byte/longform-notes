import {Easing, interpolate, useVideoConfig} from 'remotion';
export const bz = Easing.bezier, C = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'};
export const I = (q, a, b, e) => interpolate(q, a, b, {...C, ...(e && {easing: e})});
export const out3 = (x) => 1 - (1 - x) ** 3, in3 = (x) => x ** 3, io = (x) => x * x * (3 - 2 * x), io3 = (x) => x < .5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2, SWIFT = bz(.45, 0, .06, 1), OVER = bz(.34, 1.4, .44, 1);
export const p01 = (q, t, d, e) => I(q, [t, t + d], [0, 1], e);              // t초에 시작해 d초 동안 0→1
export const spr = (x, k = 8, w = 14) => x <= 0 ? 0 : 1 - Math.exp(-k * x) * Math.cos(w * x); // 살짝 넘쳤다 돌아옴
export const rn = (i) => { const v = Math.sin(i * 127.1 + 3.7) * 43758.5; return v - Math.floor(v); };
export const shake = (u, a = 16) => u < 0 || u > .6 ? [0, 0] : [Math.sin(u * 95) * a * .5 * Math.exp(-u * 9), Math.cos(u * 80) * a * Math.exp(-u * 9)];
export const full = {position: 'absolute', inset: 0};
export const useWH = () => { const {width: W, height: H} = useVideoConfig(); return {W, H, tall: H > W}; };
