// ===== 여기만 고치면 됩니다 =====
// name: 결과에 쓸 이름 / words: 설명란에서 찾을 표현
const TOOLS = [
  { name: 'n8n', words: ['n8n'] },
  { name: 'Make', words: ['make.com'] },
  { name: 'Zapier', words: ['zapier', '재피어'] },
  { name: 'ChatGPT', words: ['chatgpt', '챗gpt', '챗지피티'] },
  { name: 'Claude', words: ['claude', '클로드'] },
  { name: 'Gemini', words: ['gemini', '제미나이'] },
  { name: 'Midjourney', words: ['midjourney', '미드저니'] },
  { name: 'Kling', words: ['kling', '클링'] },
  { name: 'Suno', words: ['suno', '수노'] },
  { name: 'ElevenLabs', words: ['elevenlabs', '일레븐랩스'] },
  { name: 'CapCut', words: ['capcut', '캡컷'] },
];
const AUTO_DETECT = true;   // "도구이름: https://..." 줄에서 새 도구도 찾기
const NOT_FOUND = '없음';
// ================================

// 도구가 아닌 링크
const SKIP_LINK = /인스타|instagram|블로그|blog|카페|카톡|오픈채팅|문의|메일|mail|구독|채널|유튜브|youtube|틱톡|tiktok|페이스북|facebook|twitter|트위터|디스코드|discord|강의|클래스|홈페이지|링크|출처|음악|bgm/i;
// 도구 가격이 아닌 줄
const SKIP_PRICE_LINE = /강의|클래스|수강|멤버십|course/i;

const NUM = '\\d+(?:,\\d{3})*(?:\\.\\d+)?';
const MONEY =
  `(?:(?:US)?\\$|₩|€)\\s?${NUM}` +
  `|${NUM}\\s?(?:만\\s?(?:${NUM}\\s?천?\\s?)?|천\\s?)?(?:원(?!칙|리|소|본)|달러|불(?!가|만|편)|USD|KRW)`;
const BEFORE = '(?:(?<!\\d)(?:매월|매달|매년|월|연|년)\\s?)?';
const RANGE = `(?:\\s?[~–-]\\s?(?:${MONEY}))?`;
const AFTER = '(?:\\s?(?:\\/|per\\s|a\\s)\\s?(?:month|mo|year|yr|user|개월|월|년|연|달))?';
const FREE =
  '무료(?!\\s?(?:강의|자료|특강|전자책|템플릿|구독|배포|나눔))(?:\\s?(?:체험|플랜|버전))?' +
  '|(?<!royalty[- ])(?<!feel )\\bfree\\b(?:\\s(?:trial|plan|tier))?';
const PRICE_RE = new RegExp(`${BEFORE}(?:${MONEY})${RANGE}${AFTER}|${FREE}`, 'gi');
const NOT_PRICE_AFTER = /^\s*(?:할인|off\b|크레딧|credit|쿠폰|상당|수익|벌)/i;

const removeUrls = (text) => text.replace(/https?:\/\/\S+/gi, ' ');
const escapeRe = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function findPrices(text) {
  const clean = removeUrls(text);
  const found = [];
  for (const m of clean.matchAll(PRICE_RE)) {
    const rest = clean.slice(m.index + m[0].length);
    if (!NOT_PRICE_AFTER.test(rest)) found.push(m[0].trim());
  }
  return [...new Set(found)];
}

// 한 줄에 나온 도구를 순서대로 찾기
function findTools(line, tools) {
  const hits = [];
  for (const tool of tools) {
    for (const word of tool.words) {
      const re = new RegExp(`(?<![A-Za-z0-9])${escapeRe(word)}(?![A-Za-z0-9])`, 'gi');
      for (const m of line.matchAll(re)) {
        hits.push({ name: tool.name, start: m.index, end: m.index + m[0].length });
      }
    }
  }
  hits.sort((a, b) => a.start - b.start || b.end - a.end);
  const result = [];
  for (const hit of hits) {
    const last = result[result.length - 1];
    if (!last || hit.start >= last.end) result.push(hit);
  }
  return result;
}

// "도구이름: https://..." 줄에서 새 도구 찾기
function detectNewTools(lines) {
  const tools = [...TOOLS];
  for (const line of lines) {
    const urlAt = line.search(/https?:\/\//i);
    if (urlAt <= 0 || findTools(line, tools).length) continue;
    const name = line.slice(0, urlAt)
      .replace(PRICE_RE, ' ')
      .replace(/\([^)]*\)?/g, ' ')
      .replace(/^[^A-Za-z0-9가-힣]+|[^A-Za-z0-9가-힣]+$/g, '')
      .replace(/\s+/g, ' ');
    if (name.length < 2 || name.length > 30 || SKIP_LINK.test(name)) continue;
    tools.push({ name, words: [name] });
  }
  return tools;
}

function analyze(description) {
  const lines = description.split(/\r?\n/).map((l) => l.trim());
  const tools = AUTO_DETECT ? detectNewTools(lines) : TOOLS;
  const result = new Map();

  const add = (name, prices, source) => {
    if (!result.has(name)) result.set(name, { prices: new Set(), sources: new Set() });
    if (!prices.length) return;
    prices.forEach((p) => result.get(name).prices.add(p));
    result.get(name).sources.add(source);
  };

  lines.forEach((line, i) => {
    const hits = findTools(line, tools);
    const names = [...new Set(hits.map((h) => h.name))];

    if (names.length === 1) {
      let prices = findPrices(line);
      let source = line;
      // 같은 줄에 가격이 없으면 바로 아래 두 줄까지 확인
      for (let j = i + 1; !prices.length && j <= i + 2 && j < lines.length; j++) {
        if (!lines[j] || findTools(lines[j], tools).length) break;
        if (SKIP_PRICE_LINE.test(lines[j])) continue;
        prices = findPrices(lines[j]);
        source = lines[j];
      }
      add(names[0], prices, source);
    } else {
      // 한 줄에 도구가 여러 개면 각 이름 뒤의 가격만 연결
      hits.forEach((hit, k) => {
        const end = k + 1 < hits.length ? hits[k + 1].start : line.length;
        add(hit.name, findPrices(line.slice(hit.start, end)), line);
      });
    }
  });
  return result;
}

const output = [];

$input.all().forEach((item, index) => {
  const j = item.json;
  const title = j.title ?? j.snippet?.title ?? '';
  const description = j.description ?? j.snippet?.description;

  const push = (tool, price, source) => output.push({
    json: { 영상제목: title, 도구: tool, 가격: price, 근거: source },
    pairedItem: { item: index },
  });

  if (typeof description !== 'string') {
    push('확인 불가', '확인 불가', '설명란(description) 칸을 찾지 못했습니다');
    return;
  }

  const found = analyze(description);
  if (!found.size) {
    push(NOT_FOUND, NOT_FOUND, '설명란에서 도구를 찾지 못했습니다');
    return;
  }
  for (const [name, info] of found) {
    push(name, [...info.prices].join(', ') || NOT_FOUND, [...info.sources].join(' | '));
  }
});

return output;
