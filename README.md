# 정렬과 사선 (Aligned / Skewed) — 불광천 미디어브릿지 6480×432

> **90초 LED 편집본 (최종 렌더 완료)**: [편집 시간표·공동작업 파일 가이드](docs/LED90_EDIT.md). `pnpm dev:led90` 또는 `?edition=led90`로 확인합니다. 기본 URL과 아래의 256초 원본 렌더 경로는 유지됩니다. 2026-12-09 승인·렌더한 90초 마스터의 규격과 재현 명령은 가이드에 기록했으며, MP4는 저장소의 산출물 제외 규칙에 따라 Git에 포함하지 않습니다.

**2026 아트코리아랩 오픈 프롬프트 해커톤 2조 (`안국AI기동타격대`)** 원작 웹아트를 **은평문화재단 불광천 미디어브릿지** 초광폭(`6480 × 432 px`, `15:1`, 약 30m 폭) 야외 파노라마 스크린을 위한 **프로페셔널 아트 그레이드(Professional Art Grade) 무빙 이미지**로 재창조한 실시간 모션 스튜디오 및 결정론적 마스터 렌더링 레포지토리입니다.

- **단일 전 폭 30m 파노라마 캔버스**: `6480 × 432 px` 전체를 3분할 복제 없이 하나의 연속된 조형·시학적 공간으로 구성합니다.
- **파인프레스 석판화 · 실크스크린 & `v4.0` 인과 비트-체인(Causal Beat-Chain) 6연 구체시 / 권말 콜로폰**: 순백 지면(`#FFFFFF`), 카본 잉크(`#000000`), 자체 호스팅 가변 명조·고정폭 웹폰트(`Noto Serif KR` × `JetBrains Mono`, 전 글리프 폴백 `0건`), 38종 고해상도 파인프레스 석판화·동판화 도판(`public/plates/plate-01..38.webp`, `plate-04` 제외 본편 활성 `37종`, 전 구간 동시 노출 중복 `0건`), 무스티커 투명 부유 조판, 정렬 코발트(`#0000FF`), 4단계 골든 앰버 사선(`#FF9626 ~ #FFCF8E`), 진홍 절단·동맥선(`#FF0000`). 무음 야외 상영에서도 개념이 즉각 각인되도록 `src/data/slates.ts`와 `.essay-slate-layer` 기반의 **6연 18구절 구체시(Concrete Poetics) 인터타이틀**에 **인과 비트-체인(`Lead-in → Impact → Follow-through`) & 물리 체화(Embodied Physics)** 동판화 모션(`1연 Y=216 수평 레일 스윕·7눈금 버니어 순차 각인·코발트 #0018a8 [ ] ±26px 캘리퍼 조임 & 4.04s 개막 홀드` · `2연 0° 관성 점선 → R=238/428 동심 프로트랙터 호 → 사선 스넬 굴절 및 3단 지층 퇴적` · `3연 연속 이음매 점선 → 근접 #FF0000 기요틴 낙하 & ±88px 상·하 동시 전단 분열` · `4연 1.93초 포물선 협곡 비행 및 ⊕ 변방 비콘 점화` · `5연 우→중→좌 역사선 역류·0.75초 야외 가독 먹점 풍화 분산 & Act IV.1 적색 브래킷 바톤 패스` · `6연 설원 직후 데이텀 리드인·0.28초 4어절 파편 받침대·3.61초 정지 홀드 & 콜로폰 무공백 랩-디졸브`), **True Overlap Cross-Dissolve(`Cross-Breath`, 중간 백지 공백 `0.0s`, 본편 `6,000프레임` `0 LSB` 무회귀 보존)**, 그리고 **일체형 `2,404px` 100% 거울대칭 로만 세리프 권말 콜로폰**(`⊕ ────┤ 정렬과 사선 / ALIGNED / SKEWED / 2026 ├──── ⊕`, `1.35s` 의례적 양익 전개 후 `4.25s` `0 LSB` 정지 홀드)을 통합했습니다.
- **무크롬(Zero-UI) · 무번인(Zero-HUD) · 물리 베젤 안전(`Y ∈ [26, 404]`)**: 송출 화면(`?raw=1`) 내부에 웹앱 컨트롤·타임코드·해상도 슬레이트·영문 장표 라벨·자막 크롬을 일절 배제하고 수변 산책로 관람 시선에 최적화된 광학 여백과 가독 스케일을 준수합니다. 외부 웹 스튜디오(`1:1` 디테일 뷰포트)는 **`Ride-the-Line` `18/18` 라이브 타건 목격(Live-Strike Witness) 카메라**를 탑재해 선행 궤적을 따라 이동한 뒤 매 구절 정박 타건 직전 사전 안착하여 `18/18` 전 구절을 최소 `1.00초` 완전 정지(`0.0 px/s`) 독해 구간과 `0` 역주행·`0` 클리핑으로 추적합니다.
- **100% 결정론적 무진동 $C^2$ 렌더링 (`0 LSB`)**: 라이브 스튜디오와 병렬 Headless Chromium MP4 렌더러가 동일한 순수 함수 `window.renderAt(t)`를 실행하여 임의 탐색 및 병렬 워커 간 픽셀 오차 `0 LSB`, `7,680프레임` 전 구간 무진동(`chatter = 0`), 양단 대칭 순백 호흡(`254.20~256.00s` + `0.00~0.50s` = `2.30s`) 무이음매 **4분 16초(`256.0s · 128마디 @ 120 BPM · 7,680프레임 @ 30fps`)** 루프를 보장합니다.

> **작품 철학 · 미학 언어 정본 & 전시 소개문**
>
> **[`docs/CONCEPT.md` — 작품 철학·미학 언어 정본 & 전시 소개문(Exhibition Statement)](./docs/CONCEPT.md)**
>
> 네 개의 철학적 명제(`Aligned` · `Skewed` · `Deconstruct` · `Human in the Loop`), 6연 철학시 인터타이틀·콜로폰 구조, `6480×432` 수변 건축 매체 미학, [`src/data/corpus.ts`](./src/data/corpus.ts) 다층 코퍼스 큐레이션 원칙, 그리고 **은평문화재단 공식 캡션(`정렬과 사선 (Aligned / Skewed), 2026, Generative web-art video, silent, 4min 16sec`) 및 작품 소개문 정본**이 수록되어 있습니다.

---

## 1. 실시간 웹 스튜디오 & 단톡방 피드백 공유법

코드 설치 없이 브라우저만으로 30m 전 폭 조감도와 `1:1` 실제 픽셀 디테일을 즉시 확인할 수 있습니다 (스튜디오 컨트롤 UI는 작품 캔버스 외부에만 위치하며 실제 송출 화면 `?raw=1`에는 포함되지 않습니다).

- **라이브 스튜디오 (GitHub Pages)**: [`https://dotsnangles.github.io/bulgwangcheon-aligned-skewed/`](https://dotsnangles.github.io/bulgwangcheon-aligned-skewed/)

### 단톡방에서 정확한 장면으로 피드백 주고받기
1. 스튜디오에서 논의하고 싶은 시각(`Scrubber` 또는 `여는 시 · Act I~IV · 맺음시/콜로폰` 버튼)으로 이동하고, 돋보기(`1:1` 또는 `0.65x`)를 드래그해 원하는 가로 위치(`x`)에 맞춥니다.
2. 우측 상단의 **`[현재 장면 링크 복사]`** 버튼을 클릭합니다.
3. 클립보드에 복사된 딥링크 URL을 공유하면 팀원이 클릭 즉시 **동일한 시각·동일한 X 좌표·일시정지 상태**로 같은 장면을 확인할 수 있습니다.

```text
예시 딥링크:
https://dotsnangles.github.io/bulgwangcheon-aligned-skewed/?t=140.5&x=2682&zoom=1&pause=1
https://dotsnangles.github.io/bulgwangcheon-aligned-skewed/?t=251.0&x=3240&zoom=1&pause=1
```

### 지원 URL 쿼리 파라미터

| 파라미터 | 범위 / 예시 | 설명 |
| --- | --- | --- |
| `t` | `0` ~ `256` (`?t=140.5`, `?t=251.0`) | 시작 타임스탬프(초) |
| `x` | `0` ~ `6480` (`?x=3240`) | 돋보기 중심 X 좌표(px). 지정 시 `Auto-Follow Action: OFF`로 자동 고정 |
| `zoom` | `1` 또는 `0.65` (`?zoom=0.65`) | 하단 디테일 뷰포트 배율 (`1:1` / `0.65x`) |
| `pause` | `1` (`?pause=1`) | 일시정지 상태로 즉시 열기 |
| `rgain` | `0.50` ~ `1.00` (`?rgain=0.90`) | 현장 LED 적색기 감마 역보정 (`#FFFFFF` 지면 화이트포인트 `RGB(255,255,255)` 100% 보존) |
| `raw` | `1` (`?raw=1&t=44.0`) | 스튜디오 크롬 없는 순수 `6480 × 432` 송출 원본 모드 |

---

## 2. 로컬 개발 환경 세팅

### 사전 준비물
- **Node.js 22+** (`node -v` 확인)
- **pnpm** (`corepack enable && corepack prepare pnpm@latest --activate` 또는 `npm i -g pnpm`)
- **FFmpeg / FFprobe** (동영상 렌더링 및 정량 무결성/규격 검수용)
  - **macOS**: `brew install ffmpeg`
  - **Ubuntu / Debian**: `sudo apt update && sudo apt install -y ffmpeg`
  - **Windows**: `winget install Gyan.FFmpeg`
- **uv** (`G9` 오프라인 `.woff2` cmap·`fvar` 검증 시 `uv run --with fonttools --with brotli` 사용)

### 설치 및 실행

```bash
# 1. 레포지토리 클론 및 패키지 설치
git clone https://github.com/dotsnangles/bulgwangcheon-aligned-skewed.git
cd bulgwangcheon-aligned-skewed
pnpm install

# 2. 라이브 스튜디오 실행 -> http://127.0.0.1:4320/
pnpm dev

# 3. (무결성 검증 및 동영상·스틸 렌더링 시 1회 실행) Headless Chromium 설치
pnpm setup:render
```

---

## 3. 아키텍처 & 역할별 파일 가이드

| 담당 역할 | 주요 파일 | 설명 |
| --- | --- | --- |
| **6연 구체시 · 인과 엔벨로프 · 콜로폰** | `src/data/slates.ts` | 6연 18구절 원문·6종 차등 공간 위상(`aligned-rail` ~ `centripetal-v`)·물리 변위/인과 선행 윈도(`evalClauseEnvelope`, `evalApparatusWindowEnvelope`)·`Cross-Breath` 오버랩 타이밍·`120 BPM` 정박(`19/19`), 일체형 `2,404px` 로만 세리프 콜로폰(`1.35s` 양익 전개), `256.0s ↔ 200.0s` 단위 기울기 시간 사상기 |
| **다층 코퍼스 · 카드 · 동맥망** | `src/data/corpus.ts` | 1·2세대 검색어, `aligned` 12장(세대별 6장) / `01~04 skewed` 24장(`1:1` 고유 도판), 200개 다층 분해 조각(`anchor`·`sentence`·`plate`) 및 균형 동맥 그래프 |
| **전시 마스터 타임라인 메타** | `src/data/timeline.ts` | `256.0s @ 120 BPM` (`128마디 · 7,680프레임`) 6구간(`SCENES`, `STAGE_CAPTIONS` — 외부 스튜디오 전용) |
| **파인프레스 타이포 · 스타일** | `src/style.css`, `public/fonts/` | 자체 호스팅 가변 웹폰트(`1,096 glyphs`, 폴백 `0건`), `.essay-slate-layer` 구체시 광학 커닝·문장형 콜로폰(`72/24/23px`, `696px` 양익 룰) 스타일, 무스티커 투명 부유 조판(`3.4px`/`1.8px` 순백 스트로크 헤일로), 무CLS 스튜디오 헤더·3D 모놀리스 스타일 |
| **38종 파인프레스 석판화 도판** | `src/illustrations.ts`, `scripts/bake-plates.mjs` | `public/plates/plate-01..38.webp` 정제(`border=255` 무경계, 활성 `37종` 동시 중복 `0건`) 및 `window.motionReady` 전 `img.decode()` 보장 |
| **8-시공간 무충돌 레이아웃 솔버** | `src/layouts/deconstruct-layout.ts` | 23단 브로드시트(`28px` 거터)/스펙트럼/16베이 세로단/6위상 3D 이중나선/6대 독립 성단·5개 `304px` 순백 협곡/6대 강체 성단 3D 공전 성운/동위상 타원 궤도/6위도 30m 천구 아밀러리 돔 |
| **결정론적 무진동 $C^2$ 모션 엔진** | `src/engine/stage.ts` | 순수 함수 `renderAt(t)`, `0..200s` 무회귀 본편 `renderWorldAt`, True Overlap Cross-Dissolve `.essay-slate-layer` + 6연 인과 비트-체인 SVG 도면(`transform: none`·`stroke-dashoffset="0"` 정지 홀드), `Ride-the-Line` `18/18` 라이브 목격 `getFocusX(t)`, 3벌 인과 `history` 벨트, 감마 `rgain` |
| **9대 정량·운동학 무결성 검증기** | `scripts/verify-artwork.mjs` | `G1`(결정론 `0 LSB`) ~ `G8`(`7,680프레임` 전수 무진동 운동학) + **`G9`(6연 구체시 위상·SVG 비침범 `>= 12px`·`Causal Lead-in Active 12/12`·`Live Strike Witness 18/18` + `>= 1.00s` 정지독해·거울대칭 콜로폰·병렬워커 `0 LSB`·120BPM 정박 `19/19`)** 자동 검증 CLI (`pnpm verify:artwork`) |

> **작업 전·후 확인**: 변경 후 반드시 `pnpm build && pnpm verify:artwork`로 빌드 오류 `0`건과 `G1~G9` (`9/9 PASS`) 무결성 통과를 확인하세요. 상세 불변식은 [`AGENTS.md`](./AGENTS.md)를 참고하세요.

---

## 4. 작품 무결성 검증 · 공식 마스터 MP4 · 대표 스틸 렌더링 레시피

모든 렌더링 산출물은 `renders/` 디렉터리에 생성되며(`.gitignore` 처리), 임시 PNG 파일을 디스크에 쌓지 않고 병렬 Playwright 워커에서 FFmpeg `stdin`으로 직접 파이프합니다.

### ① 9대 프로페셔널 아트 그레이드 정량·운동학·철학시 무결성 검증 (`G1 ~ G9`)
```bash
pnpm verify:artwork
# G1 결정론(0 LSB) · G2 전 구간 2D/3D 무충돌 & 5개 순백 협곡·성소 보존 · G3 순백 지면/화이트포인트
# G4 무크롬/512시점 도판 비중복/무스티커 조판 · G5 30m 3권역 활성 & 2.30s 양단 대칭 순백 루프
# G6 전폭/좌우 Zero-Freeze · G7 물리 베젤 안전여백 · G8 7,680프레임 전수 무진동(chatter=0)·콜드폰트·60fps
# G9 6연 구체시 & 콜로폰 무결성(폰트폴백 0 · 차폐 100% · 3권역 |corr|<0.25 · 바위정지 0 LSB · 병렬워커 0 LSB · SVG 비침범 · 인과선행 12/12 · 라이브목격 18/18 · Step-Hold 18/18 >=1.00s · 콜로폰 거울대칭<=2px · 120BPM 정박 19/19)
```

### ② 빠른 검수 클립 렌더링 (8초, `t = 12..20s`)
```bash
pnpm render:clip
# 출력: renders/clip-preview.mp4 (완료 시 자동 규격 검수 포함)
```

### ③ 4분 16초(`7,680프레임`) 공식 마스터 MP4 렌더링 (30fps · `6480×432` · 무음 · `<= 900 MB`)
```bash
pnpm render:master
# 출력: renders/bulgwangcheon-aligned-skewed-6480x432-master.mp4
```

### ④ 8대 상징적 골든 프레임 대표 이미지 추출 (`6480 × 432` 무손실 PNG)
```bash
# 기본 골든 프레임 8종 (t = 5.8, 44.0, 80.0, 126.5, 140.5, 176.0, 222.0, 251.0s) -> renders/stills/
pnpm render:stills

# 원하는 시각만 커스텀 지정
node scripts/render-stills.mjs --times=5.8,140.5,251.0
```
- `5.8s`: 제1연 여는 구체시 인터타이틀 — `Y=216` 수평 레일 · 7눈금 버니어 · 코발트 `#0018a8` `[ ]` 캘리퍼 구속 (`4.04s` 정지 홀드 중심)
- `44.0s`: 1세대 3D 사선 모놀리스 군도 & 굴절 관점 프리즘 게이트
- `80.0s`: 23단 석판화 브로드시트 & 진홍 기요틴 전단 분리
- `126.5s`: 30m 수평 6위상 3D 이중나선 & 광학 피사계 심도 등뼈
- `140.5s`: 6대 독립 의미 성단 · 5개 등간격(`304px`) 순백 침묵 협곡 · 현수선 동맥망
- `176.0s`: 중앙 질문핵 보존 6위도 30m 천구 아밀러리 돔 궤도
- `222.0s`: 기원 소거 후 2세대 태고의 바람 지평 & 사스트루기 설원
- `251.0s`: 권말 일체형 `2,404px` 로만 세리프 콜로폰 (`⊕ ────┤ 정렬과 사선 / ALIGNED / SKEWED / 2026 ├──── ⊕`)

### ⑤ 납품 규격 자동 검수 (`verify-mp4.mjs`)
```bash
# 기본 마스터 파일 검수 (해상도·H.264·yuv420p·무음·900MB 이하·7,680프레임 정합성 + 순백 루프 이음매 <= 4 LSB 검증)
pnpm render:verify
```

### ⑥ 현장 리허설 적색기(`Red-Tint`) 역보정 & 야간 LED 프로세서 권장 세팅

불광천 미디어브릿지 야외 P4.6 LED의 적색 발색 편향 및 야간 수면 반사에 대비하여 아래 현장 세팅을 권장합니다.

1. **화이트포인트 보존 감마 적색기 역보정 (`?rgain` / `--r-gain`)**:
   - SVG `feComponentTransfer` 감마 곡선(`R' = R^(1/rgain)`)으로 적색 중·암부 과포화만 정밀 억제하므로, **`?rgain=0.90` 적용 시에도 `#FFFFFF` 순백 지면은 시안(Cyan) 틴트 없이 `RGB(255, 255, 255)`를 100% 유지**합니다.
   - 현장 적색기 편향 시 **`R-Gain 0.90 ~ 0.93`** 적용을 권장합니다:
     ```bash
     node scripts/render-mp4.mjs \
       --r-gain=0.90 \
       --out=renders/bulgwangcheon-aligned-skewed-6480x432-rgain090.mp4

     node scripts/render-stills.mjs --r-gain=0.90
     ```
2. **일몰 후 야간 휘도 디밍 권장 (`17:30–21:00`)**:
   - 본 작품은 약 `85~92%` 면적이 `#FFFFFF` 순백 지면으로 구성되어 있으므로, 일몰 후 야간 상영(`17:30–21:00`) 시 하천 수면 반사 눈부심과 세리프 획의 광학 블루밍(Halation)을 방지하고 먹색 판화 계조를 또렷이 유지하기 위해 현장 LED 컨트롤러 휘도를 **최대치의 `22~28%` (`900–1,200 nits` 상당)** 로 디밍할 것을 권장합니다.

### 주요 렌더러 옵션 요약 (`scripts/render-mp4.mjs`)

| 옵션 | 기본값 | 설명 |
| --- | --- | --- |
| `--fps` | `30` | 출력 프레임레이트 (`30`, `60` 등) |
| `--start` | `0` | 시작 초 |
| `--duration` | `256 - start` | 렌더링 길이(초) |
| `--out` | `renders/bulgwangcheon-aligned-skewed-6480x432-master.mp4` | 출력 파일 경로 |
| `--workers` | `min(4, max(2, cpus - 2))` | 병렬 Headless Chromium 페이지 수 |
| `--crf` | `15` | libx264 화질 계수 |
| `--maxrate` / `--bufsize` | `50M` / `100M` | VBV 비트레이트 상한 (공식 900 MB 이하 보장) |
| `--r-gain` | `1.0` | 화이트포인트 보존 R 채널 감마 역보정 (`0.50` ~ `1.00`) |
| `--skip-build` | `false` | `dist/`가 이미 최신일 때 `vite build` 생략 |

---

## 5. 불광천 미디어브릿지 확정 송출 사양 & 전시 일정

### 확정 송출 규격 (은평문화재단)

| 항목 | 공식 납품 사양 | 본 레포지토리 기본값 |
| --- | --- | --- |
| **공식 캡션** | 작품명·연도·매체·무음·러닝타임 | `정렬과 사선 (Aligned / Skewed), 2026, Generative web-art video, silent, 4min 16sec` |
| **해상도 / 비율** | `6480 × 432 px` (`15:1`) | `6480 × 432 px` (`15:1`) |
| **컨테이너 / 코덱** | `MP4` / `H.264` (`yuv420p`) | `MP4` / `libx264` High@L5.1, `yuv420p`, BT.709, `+faststart` |
| **프레임레이트** | `30 fps` 권장 | `30 fps` (`7,680 frames`, 옵션으로 `60 fps` 지원) |
| **오디오** | **무음** | `-an` (오디오 스트림 0개 검증) |
| **파일 용량** | **`900 MB` 이하** | VBV `50M/100M` (4분 16초 `<= 900 MB` 상한 엄수, 자동 검수) |
| **러닝타임 / 루프** | 연속 순환 상영 | `4분 16초` (`256.0s` · `128마디 @ 120 BPM`) · `2.30s` 양단 대칭 순백 무이음매 루프 (`<= 4 LSB` 자동 검수) |

### 전시 주요 일정표

| 날짜 | 마일스톤 | 산출물 / 체크포인트 |
| --- | --- | --- |
| **12/02 (수)** | 홍보 시트 마감 | 작품 소개·크레딧·대표 스틸 컷 전달 (`4min 16sec`) |
| **12/12 (토) 24:00** | 최종 영상 & 대표 이미지 제출 | `6480×432` H.264 무음 MP4 (`<= 900 MB`) + `renders/stills/` 대표 PNG 8종 |
| **12/13 (일) 14:00** | 현장 송출 리허설 | 불광천 미디어브릿지 실제 발색·적색기(`--r-gain`)·야간 휘도(`22~28%`) 점검 및 확정 |
| **12/15 (화) ~ 12/30 (수)** | **본 전시 상영** | 은평문화재단 불광천 미디어브릿지 야외 파노라마 상영 |
