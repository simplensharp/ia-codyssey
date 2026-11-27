**결론: 보류 — 진짜이고 쓸 만하지만, '스킬'이 아니라 내 컴퓨터에 까는 영상 제작 프로그램입니다. Claude Code를 쓰는 환경이 준비되면 그때 설치를 권합니다.**

## 1. 정체

**한 줄 설명:** 말로 "이런 영상 만들어줘"라고 하면 AI가 조사·대본·소스 생성·편집·렌더링까지 해서 완성 영상을 뽑아주는 오픈소스 영상 제작 시스템입니다. Claude Code, Cursor, Copilot, Windsurf, Codex 같은 AI 코딩 도구 위에서 돌아가고, 마지막 렌더링은 Remotion으로 합니다.

**출처:**
- 공식 저장소: https://github.com/calesthio/OpenMontage (설치 안내에 적힌 주소. README의 설치 명령이 이 주소를 clone합니다)
- 같은 README 원본이 `OpenMontageInc/OpenMontage` 주소로도 열리고, 최근 토론글도 그쪽에 있습니다. 개발자가 조직 계정으로 저장소를 옮긴 것으로 보이지만 **이사 여부는 확인 필요**입니다. 두 주소 모두 같은 개발자(calesthio) 계열입니다.
- ⚠️ **공식이 아닌 복사본:** `nonitguydoingai/OpenMontage`, `varun2007u/OpenMontage` 같은 같은 이름의 저장소가 검색됩니다. 이 중 하나는 커밋 32개짜리 복사본입니다. 이런 저장소에서는 받지 마세요.
- 별 개수는 출처마다 2만에서 7만 이상까지 다르게 나옵니다. 정확한 숫자는 확인 필요입니다. 인기가 매우 높다는 것만은 분명합니다.

**확신도: 높음**

## 2. 보안

**내 파일이 밖으로 나가는지 → 쓰는 방식에 따라 다릅니다.**
- 클라우드 생성 서비스(fal.ai, Kling, Veo, ElevenLabs, Suno 등)의 열쇠를 넣으면, 프롬프트와 참고 이미지가 그 회사들로 전송됩니다.
- 열쇠 없이 쓰는 방법도 있습니다. 무료 오프라인 음성(Piper), Archive.org·NASA·위키미디어의 공개 영상, 그리고 Remotion·FFmpeg 렌더링은 키 없이 기본 제공됩니다. 이 경우 바깥으로 나가는 건 공개 소스 검색 정도입니다.
- ComfyUI를 연결하면 이미지·영상을 내 GPU로 직접 생성할 수도 있습니다.
- **주의할 점:** AI 코딩 도구가 내 컴퓨터에서 명령을 실행하는 구조입니다. 이 프로그램을 감싼 제3자 플러그인 보안 점검에서도 .env 파일에 저장된 열쇠를 에이전트가 볼 수 있으니 점검하고, 가능하면 분리된 환경에서 돌리라고 권했습니다. 같은 점검에서 바이러스토탈 탐지나 수상한 패턴은 없었습니다. 다만 이건 감싼 플러그인 기준 결과이고, 본 저장소 자체의 공식 보안 감사는 확인 필요입니다.

**열쇠(API 키)와 돈:**
- 모든 키는 선택사항입니다. 무료로 시작할 수 있습니다.
- 유료 서비스를 연결하면 돈이 듭니다. 공식 예시로 60초 애니메이션 단편이 총 1.33달러라고 합니다.
- 과금 안전장치가 있습니다. 0.50달러가 넘는 작업은 실행 전에 확인을 받고, 총 예산 상한이 기본 10달러이며 바꿀 수 있습니다.
- 별도의 유료 앱 'OpenMontage Studio'도 있는데, 오픈소스판과는 다른 물건입니다. 현재는 윈도우 전용이고, 선정된 사용자만 체험할 수 있으며, 외부 생성 비용은 따로 듭니다.

**라이선스:** AGPL-3.0입니다. 개인이 영상을 만들어 올리는 데는 문제가 없습니다. 다만 코드를 고쳐서 남에게 웹 서비스로 제공하면, 고친 코드를 공개해야 합니다.

## 3. 쓸모 — ★★★☆☆ (3점)

**내 도구들과 겹치는 부분**
- **motion-fx-studio:** 같은 Remotion 엔진을 씁니다. 자막·그래픽을 얹는 일이 겹칩니다.
- **edit-direction:** 컷 조립과 색보정이 겹칩니다. 이쪽은 방향을 짜 주고, OpenMontage는 직접 렌더링합니다.
- **srt-subtitle, audio-transcribe:** WhisperX 받아쓰기와 SRT/VTT 자막 생성 기능이 들어 있습니다.

**새로 생기는 부분**
- **영상을 처음부터 생성:** 내 도구 목록에 아직 없는 기능입니다.
- **긴 영상을 쇼츠 여러 개로 자르기:** 긴 원본 하나에서 숏폼 클립 여러 개를 순위 매겨 뽑는 기능이 있습니다.
- **참고 영상 분석:** 유튜브 쇼츠·릴스·틱톡을 붙여넣으면 속도감·장면·스타일을 분석해 2~3개 변주안과 예상 비용을 줍니다.
- **번역·더빙:** 다국어 버전을 만들 수 있습니다.

**전과 후**
- 지금은 내가 찍거나 생성한 컷에 효과·자막을 얹고 조립 방향을 받습니다.
- 설치하면 주제 한 줄로 설명 영상이나 쇼츠 초안 한 편이 통째로 나옵니다.

**단점**
1. **설치가 무겁습니다.** Python 3.10 이상, FFmpeg, Node.js, AI 코딩 도구가 필요합니다. 지금 쓰시는 claude.ai 채팅 스킬처럼 올려서 바로 쓰는 방식이 아닙니다.
2. **세밀한 편집이 불편합니다.** 실제 사용자 후기로 초안까지는 훌륭하지만 "0.5초 일찍 자르기" 같은 세부 수정은 번거로워 JSON을 직접 고친다는 말이 있습니다.
3. **인물 생성이 막힐 수 있습니다.** 캐릭터 일관성용 이미지에 실존 인물처럼 보이는 얼굴이 들어가면 생성 모델이 거부한 사례가 있습니다. 내 얼굴이나 지인 사진을 쓰는 작업에서는 걸릴 수 있습니다.

## 4. 판정: **보류**

정체는 확인됐고, 악성 신호도 찾지 못했습니다. 그래도 보류인 이유는 두 가지입니다.

첫째, 지금 쓰시는 환경(claude.ai 스킬)에 꽂는 물건이 아니라 **내 컴퓨터에 Claude Code와 개발 도구를 깔아야 돌아가는 프로그램**입니다. 둘째, 공식 주소가 두 곳(calesthio / OpenMontageInc)으로 보여 이사 여부를 한 번 더 확인해야 합니다.

**설치로 바꿔도 되는 조건**
- 내 컴퓨터에 Claude Code를 쓸 준비가 됐을 때
- 처음에는 **API 키 없이** 무료 모드로만 시험해 볼 것
- 유료 키를 넣을 때는 예산 상한을 낮게(예: 3달러) 잡을 것

이 조건이면 "쇼츠 초안 자동 생성기"로 충분히 써 볼 만합니다.

Sources:
- [OpenMontage README (OpenMontageInc)](https://raw.githubusercontent.com/OpenMontageInc/OpenMontage/main/README.md)
- [calesthio/OpenMontage 이슈 페이지](https://github.com/calesthio/OpenMontage/issues)
- [OSS Insight 분석](https://ossinsight.io/analyze/calesthio/OpenMontage)
- [playradar 위키 평가](https://github.com/dennislwm/playradar/wiki/OpenMontage)
- [FilmCraft 연동 토론 #853](https://github.com/OpenMontageInc/OpenMontage/discussions/853)
- [Studio 얼리유저 모집 #892](https://github.com/OpenMontageInc/OpenMontage/discussions/892)
- [ComfyUI 지원 공지 #231](https://github.com/calesthio/OpenMontage/discussions/231)
- [인물 생성 거부 사례 #580](https://github.com/calesthio/OpenMontage/discussions/580)
- [OpenClaw 플러그인 보안 점검](https://hub.openclaw.ai/itsuzef/plugins/openclaw-openmontage/security-audit)
- [복사본 예시: nonitguydoingai/OpenMontage](https://github.com/nonitguydoingai/OpenMontage)