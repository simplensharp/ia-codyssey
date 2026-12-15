먼저 유튜브 RSS와 n8n 노드의 현재 동작을 확인해 볼게요.

**최근 4주 기록으로 순위를 내서 사람을 고르고, 매일 수집 흐름의 노션 저장 바로 앞에서 가지를 하나 더 빼면 됩니다.** 일요일 메일은 그대로 둡니다. 실제 워크플로를 못 봤으니 노드와 열 이름은 맞춰서 바꿔 주세요.

먼저 놓친 영상이 노션에 있는지 보세요. 있으면 아래 2번만으로 해결되고, 없으면 수집 문제라 3번도 필요합니다.

## 1. 한두 사람 고르기

메일에 온 네 개만 보지 말고, **한 주에 3명 이상이 다룬 도구 전부**를 '겹친 도구'로 잡으세요.

1. **꾸준함:** 4주 중 3주 이상 겹친 도구를 다뤘는지 봅니다.
2. **양:** 통과한 사람 중 겹친 도구를 다룬 영상이 가장 많은 사람이 1번입니다.
3. **비율:** 수가 비슷하면 전체 영상 중 겹친 도구 영상의 비율이 높은 쪽을 고릅니다. 전부 받을 거라 비율이 낮으면 메일이 지저분해집니다.
4. **두 번째 사람:** 2등이 아니라 **1번이 안 다룬 겹친 도구를 가장 많이 채우는 사람**을 고릅니다. 그런 사람이 없으면 한 명이면 됩니다.

집계용 워크플로는 따로 만들어 한 달에 한 번 손으로 돌립니다.

`Manual Trigger → Notion(Get Many, Return All) → Code`

```javascript
// Notion 노드 출력에 보이는 이름으로 바꾸세요
const CHANNEL = 'property_채널';
const TOOLS = 'property_도구';   // 다중 선택
const DATE = 'property_게시일';
const MIN_PEOPLE = 3;

const WEEK = 7 * 24 * 60 * 60 * 1000;
const rows = $input.all().map(({ json }) => {
  const d = json[DATE]?.start ?? json[DATE];
  return {
    ch: json[CHANNEL],
    tools: [...new Set([].concat(json[TOOLS] ?? [])
      .map(t => String(t).trim().toLowerCase()))],
    week: Math.floor((Date.now() - new Date(d).getTime()) / WEEK),
  };
}).filter(r => r.ch && r.week >= 0 && r.week < 4);

const people = {};
for (const r of rows) for (const t of r.tools)
  (people[`${r.week}|${t}`] ??= new Set()).add(r.ch);

const stat = {};
for (const r of rows) {
  const s = stat[r.ch] ??= { total: 0, hit: 0, weeks: new Set(), tools: new Set() };
  s.total++;
  const hot = r.tools.filter(t => people[`${r.week}|${t}`].size >= MIN_PEOPLE);
  if (hot.length) { s.hit++; s.weeks.add(r.week); hot.forEach(t => s.tools.add(t)); }
}

return Object.entries(stat).map(([ch, s]) => ({ json: {
  채널: ch, 나온_주: s.weeks.size, 겹친_영상: s.hit, 전체_영상: s.total,
  비율: Math.round(s.hit / s.total * 100) + '%', 겹친_도구: [...s.tools].join(', '),
}})).sort((a, b) => b.json.나온_주 - a.json.나온_주 || b.json.겹친_영상 - a.json.겹친_영상);
```

영상마다 도구 이름이 노션에 저장돼 있어야 합니다. 일요일에만 도구를 뽑고 있다면 그 단계를 매일 흐름으로 옮기세요. 'Claude Code'와 '클로드 코드'처럼 표기가 갈리면 따로 세어지니 하나로 통일해야 합니다.

## 2. 노드 붙이기

```
매일 실행 → RSS → 새 영상만 남기기 ┬→ Notion 저장 (기존)
                                  └→ Filter → Aggregate → Gmail (추가)
```

- **Filter:** 채널명이 A **또는** B와 같음 (조건을 OR로). RSS에서 바로 오면 채널명은 보통 `{{ $json.author }}`입니다.
- **Aggregate:** `All Item Data`를 골라 그날 영상을 한 통으로 묶습니다.
- **Gmail:** Send, 형식은 Text, 본문은 아래와 같습니다.

```
{{ $json.data.map(v => v.title + '\n' + v.link).join('\n\n') }}
```

새 영상이 없는 날은 Filter에서 멈춰 메일이 오지 않습니다.

## 3. 수집에서 빠지는 것 막기

- **날짜로 거르지 않기:** '오늘 올라온 것만' 조건은 하루만 실패해도 그날 영상을 잃습니다. 대신 Remove Duplicates의 `Remove Items Processed in Previous Executions`에 영상 링크를 넣으세요. 이전 실행에서 이미 나온 값만 빼 줍니다. 첫 실행 때는 기존 영상이 한꺼번에 새것으로 잡히니 Gmail을 잠시 꺼 두세요.
- **개수 제한 빼기:** 유튜브 RSS는 보통 채널당 최근 15개까지 보여 줍니다. Limit 노드로 더 줄이지 않았다면 매일 돌릴 때 충분합니다.
- **RSS 실패 대비:** 2026년 들어 유튜브 RSS가 간헐적으로 끊긴다는 보고가 있습니다. RSS 노드 설정에서 `Retry On Fail`을 켜고, `On Error`는 `Continue`로 두세요.
- **쇼츠 확인:** 주소가 `playlist_id=UULF…`이면 긴 영상만 옵니다. 쇼츠까지 받으려면 `channel_id=UC…` 주소를 쓰세요.

기록이 아직 4주가 안 됐다면 지금 순위로 임시 한 명만 걸어 두고, 4주가 찼을 때 다시 돌려 확정하세요.

Sources:
- [n8n Remove Duplicates 문서](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.removeduplicates.md)
- [유튜브 RSS 주소 종류](https://pawelgrzybek.com/exclude-shorts-from-youtube-rss-feeds/)
- [RSS 15개 제한](https://api.apify.com/v2/actors/g2zjwTcK4PAPkoRGs/builds/ZFY7WXd9EL3najX1S/openapi.json)
- [RSS 간헐적 장애 언급](https://docs.rs/crate/splashboard/latest/source/src/fetcher/youtube.rs)