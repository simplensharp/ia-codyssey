## **1. 정체 — OpenMontage**

높음(정체 확정)

2026년 11월 25일 기준 조사

**AI 에이전트를 종합 영상 제작 스튜디오로 만들어 주는 오픈소스 프로젝트다.**

단순한 스킬 하나라기보다는 여러 스킬과 실행 도구를 묶어 놓은 대형 영상 제작 시스템이다. 공식 저장소에는 12개 제작 파이프라인, 100개 이상의 도구, 700개 이상의 스킬·제작 지식 파일이 있다고 명시되어 있다.

주요 기능은 다음과 같다.

- 영상 기획, 대본, 스토리보드 제작
- AI 이미지·영상·음성·음악 생성
- 기존 영상 편집 및 색보정
- 모션 그래픽 및 자막 제작
- 뮤직비디오, 영화 예고편, 쇼츠, 다큐멘터리 제작
- 최종 MP4 렌더링

Claude Code, Codex, Cursor 등의 코딩 에이전트와 연동하는 방식이다.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://github.com\&sz=32)

GitHub+2



**공식 출처**

- [GitHub 공식 저장소](https://github.com/OpenMontageInc/OpenMontage?utm_source=chatgpt.com)
- [OpenMontage 공식 홈페이지](https://www.openmontage.video/?utm_source=chatgpt.com)
- [전체 스킬 목록 및 설명](https://github.com/OpenMontageInc/OpenMontage/blob/main/skills/INDEX.md?utm_source=chatgpt.com)

실제로 존재하는 프로젝트이며, 가짜 스킬로 의심할 만한 정체상의 문제는 발견하지 못했다.

## **2. 보안 — 조건부 안전**

외부 전송 및 과금 주의

| 점검 항목         | 조사 결과             |
| ------------- | ----------------- |
| 악성 스킬 의심      | 조사 범위 내 특별한 정황 없음 |
| 외부 서버 통신      | 있음                |
| 내 사진·영상 외부 전송 | 사용하는 기능에 따라 있음    |
| API 키 필수 여부   | 기본 기능은 불필요        |
| 설치 비용         | 무료                |
| AI 생성 비용      | 모델에 따라 유료         |
| 로컬 실행         | 가능                |
| 소스코드 공개       | 공개(AGPL-3.0)      |

**파일 외부 전송**

공식 기술 문서에서 로컬 이미지와 참조 파일을 Pika 서버에 업로드하거나 Kling 서버에 전송하는 기능을 확인했다. 따라서 미공개 작품이나 직접 촬영한 영상을 외부 AI 생성·편집 기능에 사용하면 해당 업체로 전송될 수 있다.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://github.com\&sz=32)

GitHub+1



반면 FFmpeg, Remotion, Whisper, Piper 등을 이용한 로컬 미디어 처리 자체에는 외부 생성 API가 필요하지 않다.

**API 키 및 비용**

- 무료: 로컬 영상 편집, 자막, 모션 그래픽, 기본 음성 합성
- 유료 가능: Kling, Veo, Seedance, ElevenLabs 등의 외부 AI 생성 기능
- 별도 비용: 사용하는 코딩 에이전트의 구독료나 API 사용료

특히 실제 설정 파일까지 확인한 결과, 기본 예산은 10달러지만 초과 시 실행을 차단하는 방식이 아니라 경고하는 방식(`warn`)이다. 과금을 제한하려면 `cap`으로 변경하는 것이 좋다.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://github.com\&sz=32)

GitHub+2



보안 관련 원문: [API 제공업체 문서](https://github.com/OpenMontageInc/OpenMontage/blob/main/docs/PROVIDERS.md?utm_source=chatgpt.com) · [기본 설정 파일](https://github.com/OpenMontageInc/OpenMontage/blob/main/config.yaml?utm_source=chatgpt.com)

※ 공개 문서와 주요 설정을 조사했으며, 전체 소스코드 보안 감사나 실제 설치 후 네트워크 통신 검증까지 수행한 것은 아니다.

## **3. 쓸모 — 기존 도구와의 비교**

# **3/5점**

가끔 쓸 만함

### **기존 도구와 겹치는 부분**

| 내 도구               | 중복 정도 | 겹치는 기능           |
| ------------------ | ----- | ---------------- |
| motion-fx-studio   | 높음    | Remotion, 그래픽 효과 |
| ai-art-studio      | 중간    | 이미지 기획, 프롬프트     |
| humanizer          | 낮음    | 결과물 품질 검토        |
| card-news-studio   | 낮음    | 콘텐츠 구성           |
| copywriting-studio | 낮음    | 제목, 후킹 문구        |
| logo-lab           | 낮음    | 로고 관련 그래픽        |
| darkroom-grade     | 낮음    | 색보정 일부           |
| srt-subtitle       | 높음    | 자막 제작            |
| audio-transcribe   | 높음    | 음성 받아쓰기          |
| pdf-ocr-extract    | 없음    | —                |
| apple-file-convert | 중간    | 미디어 형식 변환        |
| edit-direction     | 높음    | 영상 편집 및 완성       |

### **기존 도구에 없는 새로운 기능**

['What's Next?' — a completely AI-generated film – DW – 07/12/2025](https://images.openai.com/static-rsc-4/3Ld1DLzSOLXHN4wAc_YY38APGCqOH59skww3PvGJSRD7gpN7NjTB43if3FrTyP7c1dc0fXfhsZEaCBXq6alJUVud7j9jK0ElXJ-fXO6rABq_44c294e4xB8vgtVW1NZlIl1BjZBdARUdZ6jG9B-o7efSeAEcIqaOLFl42iuk8WI?purpose=inline)

**없는 영상 소스 직접 생성**

촬영하지 않은 장면이나 상상 속의 장면을 새로 만들어 영상에 삽입.

[jonas odell -  director - THE ROLLING STONES](https://images.openai.com/static-rsc-4/fF9oq2KzmLhimV-LlKhL7IhPaFfGz8etJWrsQh65BYv4GnE6QQtiy6y8-2vNpzq5ZEPD0rU4HxQBaN0XNOYL19XEH1KSCMXaLly_xz6yWVDKVK-AJTs3D735tvM_qgwjxrWzH0u524sntV0xDHYwkHLk6L9sYc6nFhB3EIOZT6E?purpose=inline)

**음원에서 뮤직비디오 제작**

음악의 박자와 분위기를 분석하고 영상의 컷과 모션을 동기화.

[Hallaron y recuperaron videos inéditos de La Plata que estaban ocultos hace 70 años](https://images.openai.com/static-rsc-4/n7BDytRUFV3056F2wyivQFEmOj7Oyp41pE6ypLwOEWMZDzV-am3sWbof9IxO_VYhUiVvpL1FV99ICp8sa1ugHN77FSwo5v4Rhc2zoqCpp0rUZIfhZWGmTeKJklQq6rpaTUhVpEYdHKaoCoCWKkLCK3bmMjTUc9XlHTx7rY5Uzlo?purpose=inline)

**아카이브 영상 몽타주**

공개 영상 자료를 검색하고 선별하여 하나의 영상 작품으로 조립.

[How To Make a Film Storyboard: Step-By-Step Guide](https://images.openai.com/static-rsc-4/NLHg7vh03xrVh-lLRWZk2EELdJb2_ccBYAKgGbPS7Lt6AhQ-x4HmA8MezvM-Z7IvzUN2UMGLN4U7luVdt3I4_g0jaObMvYLBV9-rdmcGd1ygRqbDvFvcLfcZe5P0gaPTTR-rAasSaaj8OzG5TOgI6L0gjokWDcViTNTvudBFGK0?purpose=inline)

**영상 제작 전 과정 자동화**

아이디어만 가지고 기획부터 소스 생성, 편집, 최종 렌더링까지 진행.

위 이미지는 기능을 설명하기 위한 참고 이미지이며, OpenMontage의 실제 생성 결과물은 아니다.

### **단점**

- 기존 스킬들과 기능 및 역할이 상당히 겹친다.
- 필요한 기능 하나에 비해 전체 시스템의 규모가 크다.
- Python, Node.js, FFmpeg 등 실행 환경을 관리해야 한다.
- 고품질 AI 영상 생성에는 추가 비용이 발생할 수 있다.
- 자동화 과정에서 본인의 미적 취향과 연출 의도가 희석될 가능성이 있다.
- 일반적인 단일 스킬처럼 지침 파일 하나만 설치해서 모든 기능을 사용할 수 있는 구조가 아니다.

현재 사용하는 도구들을 보면 **창작은 직접 주도하고 AI에는 전문적인 보조 작업을 맡기는 방식**에 가깝다. OpenMontage는 창작 과정 전체를 AI에게 맡길 수도 있는 시스템이라는 점에서 방향성이 다르다.

## **4. 판정 — 보류**

보류

**전체 설치보다 필요한 기능만 선별 추천**

기능 자체는 충분히 매력적이지만, 이미 motion-fx-studio와 edit-direction을 갖추고 있기 때문에 종합 시스템을 추가할 필요성은 크지 않다.

다만 OpenMontage에서 아래 세 가지 기능은 따로 살펴볼 가치가 있다.

| 선별할 기능                          | 추천도   |
| ------------------------------- | ----- |
| music-to-video — 음악 기반 영상 제작    | ★★★★★ |
| documentary-montage — 실사 자료 몽타주 | ★★★★☆ |
| ai-video-gen — AI 영상 소스 생성      | ★★★★☆ |

특히 [music-to-video 스킬 원문](https://github.com/OpenMontageInc/OpenMontage/blob/main/.agents/skills/music-to-video/SKILL.md?utm_source=chatgpt.com)은 기존 도구들이 담당하지 않는 영역이라 검토할 가치가 높다. 단, 개별 스킬도 관련 실행 도구와 의존성은 확인해야 한다.

**최종 판단:** 기존 12개 스킬의 체계를 유지하고, OpenMontage를 통째로 추가하기보다는 부족한 기능을 보완하는 참고 저장소로 활용하는 것이 좋겠다.