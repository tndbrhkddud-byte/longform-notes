"""빈 화면과 한 장만 튀는 곳 찾기:  python tools/blank_check.py 영상.mp4 …      (ffmpeg, numpy 필요, 30fps로 봄)
빈 화면 = 한 가지 색이 0.4초 가까이 이어짐(작은 글자 하나만 있는 화면도 걸림). 튀는 장 = 앞뒤는 비슷한데 한 장만 다름(빠른 움직임도 걸리니 눈으로 확인)."""
import subprocess, sys
import numpy as np
def scan(v):
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', v, '-vf', 'fps=30,scale=192:108,format=gray', '-an', '-f', 'rawvideo', '-'], stdout=subprocess.PIPE); blank, jump, run, i, old = [], [], 0, 0, []
    cell = lambda x: np.abs(x).reshape(12, 9, 16, 12).mean((1, 3)).max()
    while len(b := p.stdout.read(108 * 192)) == 108 * 192:
        g = np.frombuffer(b, np.uint8).reshape(108, 192).astype(np.int16)
        if np.percentile(g, 99) - np.percentile(g, 1) < 14: run += 1
        else:
            if run >= 11: blank.append(((i - run) / 30, i / 30))
            run = 0
        old = [*old[-2:], g]
        if len(old) == 3:
            m = min(cell(old[1] - old[0]), cell(old[1] - old[2]))
            if m > 12 and cell(old[2] - old[0]) < m * .45: jump.append((i - 1) / 30)
        i += 1
    if run >= 11: blank.append(((i - run) / 30, i / 30))
    if p.wait() or not i: raise SystemExit(f'★ 못 읽음: {v}')
    return blank, jump
if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8')
    if len(sys.argv) < 2: sys.exit(__doc__)
    for v in sys.argv[1:]:
        b, j = scan(v); print('★' if b else '✔', v, '| 빈 화면:', ' · '.join(f'{x:.1f}~{y:.1f}초' for x, y in b) or '없음', '| 튀는 장:', ' '.join(f'{x:.2f}' for x in j[:12]) or '없음')
