// 시각을 초로 박지 않고 「몇 번째 줄의 어느 낱말」로 부른다. 녹음이 바뀌어도 장면이 따라온다.
// 줄 번호는 0부터. 같은 낱말이 한 줄에 두 번 있으면 앞의 것을 찾는다.
// lines = [{text, start, end, caps: [{text, start}, …]}, …]   caps = 자막 한 조각씩(받아쓰기 도구의 낱말 시각을 묶어서 만듦)
export const makeAt = (lines) => (i, word) => {
  const L = lines[i], cs = L.caps; if (!word) return L.start;
  const k = cs.findIndex((c) => c.text.includes(word));
  if (k < 0) throw new Error(`${i}번째 줄에 「${word}」가 없음: ${L.text}`);
  const end = cs[k + 1]?.start ?? L.end;                       // 조각 안에서는 글자 위치로 나눈다
  return cs[k].start + (end - cs[k].start) * (cs[k].text.indexOf(word) / cs[k].text.length);
};
