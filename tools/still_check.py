"""화면이 너무 멈춰 있나 재기:  python tools/still_check.py 영상.mp4 …      (ffmpeg, numpy 필요)
0.2초마다 앞 장면과 비교해 화면의 1%도 안 바뀌면 「거의 멈춤」. 자막 자리(아래 1/5)는 빼고 잰다.
30%를 넘으면 ★. 거르는 선이지 채울 목표가 아니다. 일부러 멈춘 장면이면 그대로 둔다."""
import subprocess, sys
import numpy as np
LIMIT, W, H, CUT, R = 30, 320, 180, 145, 5
def curve(f):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-vf', f'fps={R},scale={W}:{H},format=gray', '-an', '-f', 'rawvideo', '-'], capture_output=True, check=True).stdout
    x = np.frombuffer(raw, np.uint8).reshape(-1, H, W)[:, :CUT].astype(np.int16)
    return (np.abs(np.diff(x, axis=0)) > 12).mean((1, 2)) * 100
if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8')
    if len(sys.argv) < 2: sys.exit(__doc__)
    for f in sys.argv[1:]:
        a = curve(f); p = (a < 1).mean() * 100; e = np.r_[0, np.where(a > 5)[0] + 1, len(a)] / R
        L = sorted(((n, s) for s, n in zip(e, np.diff(e)) if n > 5), reverse=True)[:5]
        print('★' if p >= LIMIT else '✔', f, f'거의 멈춤 {p:.0f}%', '| 5초 넘게 큰 변화 없는 곳:', ' · '.join(f'{s:.0f}초부터 {n:.0f}초' for n, s in L) or '없음')
