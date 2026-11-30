/**
 * Exhibition Master Musical & Spatial Timeline (`256.0s @ 120 BPM = 128 bars = 512 beats = 7,680 frames @ 30fps`)
 * Comprising 6 poetic essay intertitle slates + fine-press colophon seamlessly integrated around
 * the zero-regression 4-Act inner body (`200.0s = 100 bars = 6,000f`).
 *
 * Raw moving-image stage (`?raw=1`) is 100% Zero-UI & Zero-Burn-In.
 * `SCENES` and `STAGE_CAPTIONS` are used exclusively by the external Studio Preview controller (`src/studio.ts`).
 */

import { DURATION, INNER_DURATION } from './slates.ts';

export const STAGE_W = 6480;
export const STAGE_H = 432;
export const BPM = 120;
export { DURATION, INNER_DURATION };

export interface SceneMarker {
  readonly id: string;
  readonly label: string;
  readonly t: number;
  readonly start: number;
  readonly end: number;
}

export const SCENES: readonly SceneMarker[] = [
  { id: 'prologue', label: '여는 시 · 제1연 (0:00)', t: 0.0, start: 0.0, end: 8.0 },
  { id: 'act-1', label: 'Act I · 프레스와 사선 군도 (0:08)', t: 8.0, start: 8.0, end: 67.6 },
  { id: 'act-2', label: 'Act II · 병풍·절단·스캔 (1:07)', t: 67.6, start: 67.6, end: 110.0 },
  { id: 'act-3', label: 'Act III · 6종 해체 시공간 (1:50)', t: 110.0, start: 110.0, end: 190.0 },
  { id: 'act-4', label: 'Act IV · 0.14·태고 돌풍 (3:10)', t: 190.0, start: 190.0, end: 240.0 },
  { id: 'colophon', label: '맺음시 · 콜로폰 (4:00)', t: 240.0, start: 240.0, end: 256.0 },
];

export interface StageCaption {
  readonly a: number;
  readonly b: number;
  readonly text: string;
  readonly seg: number;
}

export const STAGE_CAPTIONS: readonly StageCaption[] = [
  { a: 0.0, b: 8.0, text: '제1연 (여는 시) — 정답이 매끄러워질수록 모든 질문은 하나의 평균에 갇힌다', seg: 0 },
  { a: 8.0, b: 21.0, text: 'Act I.1 — 평균의 프레스: 8개 부엌의 기억이 코발트 프레스에 압착되어 단일 공식에 수렴합니다', seg: 0 },
  { a: 21.0, b: 29.0, text: '제2연 (굴절) — 물음의 각도를 비스듬히 꺾자 아득히 먼 시간의 지층이 드러난다', seg: 1 },
  { a: 29.0, b: 34.5, text: 'Act I.2 — 30m 결정학 슬릿스캔 도약: 18개 고유 석판화 창이 0.0 m → 30.0 m 지평을 개방합니다', seg: 1 },
  { a: 34.5, b: 59.6, text: 'Act I.3 — 1세대 3D 사선 군도: 고유 도판 6장 정렬 리플 · 4.0초 무팝업 사선 모놀리스 딜링 · 3벌 무이음 컨베이어', seg: 2 },
  { a: 59.6, b: 67.6, text: '제3연 (해체) — 닫힌 문단의 이음매를 갈라 문장들을 낱개의 숨결로 풀어놓는다', seg: 2 },
  { a: 67.6, b: 72.0, text: 'Act I.4 — 30m 병풍 전개: 20장 고유 석판화 도판 아코디언 판화 병풍이 펼쳐집니다', seg: 2 },
  { a: 72.0, b: 87.0, text: 'Act II.1 — 23단 석판화 브로드시트 관조 후 28px 거터 정밀 기요틴 절단(CUTS)과 무충돌 전단 분리', seg: 3 },
  { a: 87.0, b: 100.55, text: 'Act II.2 — 가변 바코드 각인과 432px 전 높이를 가로지르는 4파동 다층 진홍 코사인 캘리퍼 아크·레이저 스캔', seg: 4 },
  { a: 100.55, b: 110.0, text: '제4연 (시공간) — 평면의 기록은 거니는 시공간이 되고, 희미한 조각마저 지워지지 않은 채 자리를 지킨다', seg: 5 },
  { a: 110.0, b: 119.0, text: 'Act III.1 — 선형 세로단(reading2D): 16개 세로단 베이의 대위법적 교차 드리프트와 수평 리딩 스캔', seg: 5 },
  { a: 119.0, b: 134.0, text: 'Act III.2 — 30m 6위상 3D 이중나선(helix3D): 연속 smoothstep 심도 등뼈와 함께 무진동 유영하는 수평 이중나선', seg: 5 },
  { a: 134.0, b: 144.5, text: 'Act III.3 — 6대 독립 성단과 5개 304px 등간격 순백 침묵 협곡(meaning2D) · 진홍 현수선 동맥망의 맥동', seg: 6 },
  { a: 144.5, b: 160.0, text: 'Act III.4 — 3차원 의미 성운(cloud3D): 6대 강체 성단이 교호 위상 타원 궤도로 유영하며 깊이 호흡합니다', seg: 6 },
  { a: 160.0, b: 170.0, text: 'Act III.5 — 질문 타원 궤도(orbit2D): 투명 순백 지면 위 붉은 질문핵과 가장자리 0.14 비소거 파편의 침묵 관조', seg: 6 },
  { a: 170.0, b: 181.6, text: 'Act III.6 — 6위도 30m 천구 아밀러리 돔(sphere3D): 해석적 타원 배제 필드와 연속 잉크 농담 심도의 무진동 구면 회전', seg: 6 },
  { a: 181.6, b: 190.0, text: '제5연 (각성·와해) — 가장자리의 한 구절에 눈길이 멈추면 처음의 질문마저 흔적 없이 흩어진다', seg: 7 },
  { a: 190.0, b: 197.5, text: 'Act IV.1 — 0.14 변방 각성: 투명 지면 위 깨어난 문장과 5가닥 30m 현수선 공명 아크', seg: 7 },
  { a: 197.5, b: 204.0, text: 'Act IV.2 — 3구절 활자 단층 분열: 순수 투명 조판 공간에서 세 구절로 갈라져 태고의 바람을 응축합니다', seg: 7 },
  { a: 204.0, b: 211.5, text: 'Act IV.3a — 태고의 돌풍과 기원 풍화: 30m를 휩쓰는 돌풍이 좌측 일상 질문 8음절을 먹 입자로 완전 소거합니다', seg: 7 },
  { a: 211.5, b: 233.0, text: 'Act IV.3b — 2세대 태고의 바람 3D 군도: 고유 도판(만년설·사구·화석·설원)과 순수 2세대 인과 기억 벨트', seg: 7 },
  { a: 233.0, b: 240.0, text: 'Act IV.4 — 사스트루기 백색 소거와 권말 순백 호흡', seg: 7 },
  { a: 240.0, b: 247.05, text: '제6연 (맺음시) — 평균의 바깥에는 답으로 닿지 못한다. 끝내 남겨진 파편 위에서 사람의 다음 질문이 시작된다', seg: 8 },
  { a: 247.05, b: 256.0, text: '타이틀 콜로폰 — 정렬과 사선 (ALIGNED / SKEWED, 2026) · 2.30s 양단 대칭 순백 무봉제 루프(0 LSB)', seg: 8 },
];
