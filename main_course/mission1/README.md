# 미션 1 · 스킬 감별사

AI 스킬 이름 하나를 입력받아 정체 · 보안 · 쓸모를 검토하고 설치 / 보류 / 패스를 판정하는 시스템 프롬프트 설계.

감별사의 사용자는 SNS 콘텐츠 작업자로 설정. 도구 목록은 그 작업에 맞는 공개 가능한 스킬 12개로 선별.

- **입력:** 스킬 이름 (본 곳, 링크·캡처는 선택)
- **출력:** 4칸 평가표 — 정체(출처·확신도) / 보안(외부 전송·API 키·비용) / 쓸모(5점) / 판정

---

## 1. 모델 비교와 선정
- 대상: Claude Opus 5.5 · ChatGPT GPT-6.2 · Gemini 무료판
- 기준 5개(정체 찾기, 보안·비용, 빈칸 파악, 형식 준수, 판정)로 채점 — 23 · 20 · 20
- 선정: Claude Opus 5.5

문서: [model-comparison.md](docs/model-comparison.md)

## 2. 프롬프트 설계
- 페르소나: 깐깐한 검수관 (이름 · 역할 · 전문 분야 · 말투 · 금지 사항 · 우선순위)
- 기법 비교: Zero-shot / Few-shot / 단계적 추론 유도
- 채택: 단계적 추론 유도(확인 순서 5단계). Few-shot은 결과가 나빠져 최종판에서 제외

문서: [system-design.md](docs/system-design.md) 3~8장

## 3. 검증
- 본 대화 20턴, 조건 변경 1회, 동일 입력 반복 1회
- 환각 검증 질문 5건: Pass 4 · Fail 1
- 로그 지점 표시: 환각 2곳, 문맥 끊김 없음

문서: [run-log.md](docs/run-log.md), 판정은 [system-design.md](docs/system-design.md) 9장

## 4. 프롬프트 개선 이력

| 판 | 수정 내용 | 결과 |
|---|---|---|
| v2 | 저장소 주소 확인 규칙, API 키 필수/선택/없음 구분 | Pass |
| v3 | API 키 규칙을 금지 사항으로 이동 | Pass |
| v4 | 숫자 옆 출처 링크 의무화 | Fail |
| v5 | 설정값은 설정 파일을 직접 열어 확인 | Pass |

문서: [system-design.md](docs/system-design.md) 10장

## 5. 미해결 과업
- OpenMontage API 키 필요 여부를 공식 설명서대로 답하기
- 숫자 · 사실에 내용과 맞는 출처 붙이기

문서: [unresolved.md](docs/unresolved.md)

## 보너스
- 시스템 프롬프트 v1을 Claude 프로젝트 지침으로 배포하고 재사용 결과 기록

문서: [system-design.md](docs/system-design.md) 11장

---

## 폴더 구성

| 폴더 | 내용 |
|---|---|
| `docs/` | 제출 문서 4개 |
| `responses/` | AI 응답 원문 6개 (모델 비교 3, 기법 비교 3) |
| `prompts/` | 사용한 프롬프트 원문 8개 (Zero-shot, Few-shot, v1~v5, 입력 템플릿) |
| `logs/` | 편집하지 않은 대화 원본 PDF 6개 (본 대화, v2~v5 시험, 보너스) |
| `captures/` | 문서에서 근거로 인용한 캡처 5장 |
