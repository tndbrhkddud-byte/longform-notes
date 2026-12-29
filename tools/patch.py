"""고친 구간만 다시 뽑아 예전 영상에 끼운다(앞뒤는 다시 압축하지 않음, 소리는 예전 것 그대로):
  python tools/patch.py <입구 파일> <이름> <예전 영상> <새 영상> <시작 초> <끝 초> [리모션 옵션 …]
길이나 소리가 바뀌었으면 쓰지 않는다. ffmpeg, ffprobe가 있어야 한다."""
import os, shutil, subprocess, sys, tempfile
from fractions import Fraction
sys.stdout.reconfigure(encoding='utf-8')
if len(sys.argv) < 7: sys.exit(__doc__)
entry, comp, old, new, a, b, *opt = sys.argv[1:]
if os.path.abspath(old) == os.path.abspath(new): sys.exit('★ 새 영상은 다른 이름으로')
run = lambda *c: subprocess.run(c, check=True)
probe = lambda f, *c: subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', *c, '-of', 'csv=p=0', f], capture_output=True, text=True, check=True).stdout.split()
fps = Fraction(probe(old, '-show_entries', 'stream=r_frame_rate')[0].strip(','))
pk = sorted((float(l.split(',')[0]), 'K' in l.split(',')[1]) for l in probe(old, '-show_entries', 'packet=pts_time,flags'))
n = len(pk); keys = [i for i, (_, k) in enumerate(pk) if k]
A, B = int(float(a) * fps), min(n, int(float(b) * fps) + 1)          # 고친 프레임 [A, B)
if not 0 <= A < B: sys.exit(f'★ 구간이 이상함. 영상 길이 {float(n / fps):.2f}초')
s = max(k for k in keys if k <= A); e = min([k for k in keys if k >= B], default=n)
print(f'{float(s / fps):.2f}~{float(e / fps):.2f}초를 새로 뽑음 ({e - s}/{n}장)')
T = tempfile.mkdtemp(prefix='patch_'); p = lambda x: os.path.join(T, x)
try:
    run(shutil.which('npx') or 'npx', 'remotion', 'render', entry, comp, p('mid.mp4'), f'--frames={s}-{e - 1}', '--muted', '--log=error', *opt)
    parts = ['mid.mp4']
    if s: run('ffmpeg', '-v', 'error', '-i', old, '-an', '-c', 'copy', '-frames:v', str(s), p('pre.mp4')); parts.insert(0, 'pre.mp4')
    if e < n: run('ffmpeg', '-v', 'error', '-ss', f'{pk[e][0] + float(1 / fps) / 4:.6f}', '-i', old, '-an', '-c', 'copy', '-avoid_negative_ts', 'make_zero', p('post.mp4')); parts.append('post.mp4')
    for x in parts: run('ffmpeg', '-v', 'error', '-i', p(x), '-c', 'copy', '-bsf:v', 'h264_mp4toannexb', p(x + '.ts'))
    open(p('list.txt'), 'w').write(''.join(f"file '{x}.ts'\nduration {float(k / fps):.6f}\n" for x, k in zip(parts, ([s] if s else []) + [e - s] + ([n - e] if e < n else []))))
    run('ffmpeg', '-v', 'error', '-f', 'concat', '-i', p('list.txt'), '-i', old, '-map', '0:v', '-map', '1:a?', '-c', 'copy', '-movflags', '+faststart', p('out.mp4'))
    m = int(probe(p('out.mp4'), '-count_frames', '-show_entries', 'stream=nb_read_frames')[0].strip(','))
    if m != n: sys.exit(f'★ 멈춤: 프레임 수가 다름(예전 {n}, 새것 {m}). 새 영상을 남기지 않음. 전체를 다시 뽑으세요')
    shutil.move(p('out.mp4'), new); print(f'✔ {new} · {n}장 · 이어 붙인 곳 {float(s / fps):.2f}초, {float(e / fps):.2f}초를 눈으로 보세요')
finally: shutil.rmtree(T, ignore_errors=True)
