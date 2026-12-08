# 순라이프 랜딩페이지 (soonlife.net)

순라이프 앱(iOS · Android · 웹 동시 출시 예정)을 소개하는 Next.js 정적 사이트.
페이지는 다크 모드로 고정한다(기기 설정과 상관없음). 구성은 Apple macOS 소개 페이지처럼 검은 첫 화면 → 하이라이트 → 기능 묶음(머리말 + 옆으로 넘기는 카드)이다.
카드에는 화면 전체가 아니라 기능을 알 수 있는 UI 조각 하나만 넣는다.

## 실행

```bash
npm ci
npm run dev                   # http://localhost:3000
npm run build                 # 정적 배포 파일을 out/에 생성
```

배포 파일은 `python -m http.server 8080 --directory out`으로 미리 볼 수 있다.

## 약관과 개인정보처리방침

| 문서 | 본문 원본 | 웹 | 앱 iframe |
| --- | --- | --- | --- |
| 이용약관 | `app/_legal/terms.jsx` | `/terms/` | `/embed/terms/` |
| 개인정보처리방침 | `app/_legal/privacy.jsx` | `/privacy/` | `/embed/privacy/` |

각 문서는 본문 원본 하나를 웹과 iframe에서 공유한다. iframe은 `?theme=light` 또는 `?theme=dark`를 받고, 생략하면 기기 테마를 따른다. `npm run build`는 기존 웹 링크와 배포된 앱이 사용하는 `.html` 주소에도 같은 페이지를 생성한다.

## GitHub Pages 배포

저장소 **Settings → Pages**에서 게시 소스를 **GitHub Actions**로 선택하고 커스텀 도메인에 `soonlife.net`을 설정한다. `main`에 반영되면 워크플로가 `out/`을 Pages에 게시한다. **Actions → GitHub Pages**에서 `main`을 지정해 수동 배포도 할 수 있다. 이 빌드의 자산 경로는 `soonlife.net`의 루트를 기준으로 한다.

## 구조

```
app/(site)/page.jsx         첫 화면 · 하이라이트 · 기능 카드 · 출시 안내
public/resources/styles/
  root.css                 reset · font · color를 불러오고 기본 요소 스타일
  color.css                색 토큰 (다크 모드 고정, 고대비 포함)
  font.css                 Pretendard GOV(서브셋) · 산토끼체 워드마크(워드마크 글자만 담은 서브셋)
  index.css                랜딩 페이지 레이아웃과 목업 카드
public/resources/scripts/index.js  스크롤 등장 효과, 기능 메뉴 위치 표시, 하이라이트 넘기기, 카드 화살표
public/resources/images/           파비콘 · 애플 터치 아이콘 · OG 이미지 · 앱 아이콘
```

워드마크 서브셋에는 `순 라 이 프 A I 맵 밥 버 스 +`만 들어 있다(첫 화면 워드마크 애니메이션용). 워드마크에 다른 글자를 쓰려면 폰트를 다시 서브셋해야 한다.

아이콘은 Tabler Icons(MIT)를 `app/(site)/page.jsx` 맨 위 SVG 스프라이트로 넣었다. 카드 위 화면 조각(`.Frag`, `.A*`)은 순라이프 앱의 색 토큰·글자 크기·모서리를 그대로 옮긴 마크업과 CSS이고, 페이지가 다크 모드 고정이라 앱 다크 토큰을 쓴다.

## 순버스 3D 버스

순버스 "노선별로 골라 보기" 카드는 전체 → 등교 → 하교 → 학내순환 칩을 2.4초마다 고르고, 그때마다 앱의 3D 셔틀버스(`public/resources/models/shuttle-bus.glb`)가 한 바퀴 돌며 노선 색으로 바뀐다.
색은 앱 `routeColor`의 대표 노선 색(등교직행 #2D85F0, 하교직행 #ED7B35, 학내순환 #049A5C)이고, 전체는 모델의 원래 색이다.

- `public/resources/build/bus3d.js`(three.js, 압축 약 160KB)와 모델(72KB)은 카드가 화면 가까이 왔을 때만 불러오고, 화면 밖이나 움직임 줄이기 설정에서는 돌지 않는다.
- 차체 칠하기 규칙과 재질은 앱 `src/map/shuttle-model-layer.ts`와 같은 값을 `tools/bus3d/entry.ts`에 옮겼다. 앱 모델이 바뀌면 glb를 다시 복사하고 번들을 다시 만든다.

```bash
node tools/bus3d/build.mjs              # 기본: ../app 의 node_modules(three)를 씀
```

## 사전 예약

사전 예약은 네이버 폼으로 받는다. 상단 바, 첫 화면, 마지막 패널, 약관 페이지의 "사전 예약" 버튼(`data-preregister`)에 네이버 폼 주소를 넣는다. 주소가 정해지기 전까지는 `href="#"`이다.

## 3D 실내 안내 이미지

순맵의 "3D 실내 안내" 카드와 하이라이트 5번째 카드는 앱의 3D 실내 화면(멀티미디어관 5층)을 캡처한 이미지다. 페이지에서 3D를 돌리지 않는다.

- `public/resources/images/app/indoor-5f-card-dark.webp` (800×928): 순맵 카드용 세로 캡처. 배경은 카드 색(#1C1C1E)과 같다. (`-light.webp`는 다크 고정 이후 쓰지 않음)
- `resources/images/app/indoor-5f-dark.webp` (1220×780): 하이라이트(검은 무대)용 가로 캡처.

앱의 `createBuildingScene`과 `building-viewer.tsx`의 색으로 그린 뒤 캡처했다. 앱의 평면이 바뀌면 같은 방식으로 다시 캡처한다.

## 검색 · 공유 미리보기

- `app/(site)/page.jsx` 및 `app/(site)/home-metadata.js`: 검색용 제목·설명, 링크 공유 미리보기(Open Graph · Twitter 카드), 구조화 데이터(JSON-LD: WebSite · Organization · MobileApplication).
- `public/resources/images/og-image.png` (1200×630): 공유 미리보기 이미지. 원본은 `tools/og/og.html`이다. 저장소 루트에서 `python -m http.server 8765`를 띄운 뒤 `node tools/og/render.cjs`로 다시 만든다.
- `public/robots.txt` · `public/sitemap.xml`: 페이지를 추가하거나 고치면 `sitemap.xml`의 `lastmod`도 바꾼다.
- 카카오톡은 미리보기를 캐시하므로, 이미지를 바꾼 뒤에는 카카오 개발자 도구의 공유 디버거에서 캐시를 지운다.
