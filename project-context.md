# Global Exam Support project context

## Repository identity

- GitHub repository: `MCYJ/global-exam-support`
- Default branch: `main`
- GitHub Pages base URL: `https://mcyj.github.io/global-exam-support/`
- Purpose: shared public privacy, support, and terms pages for RushLabs exam-preparation apps.

## Implementation conventions

- Preserve the existing static HTML, shared `styles.css`, and shared `site.js` structure.
- App-specific public URLs use the `app` query parameter.
- `site.js` accepts only lowercase ASCII letters, digits, and hyphens, with a maximum length of 40 characters, and writes the accepted value with `textContent`.
- Never place passwords, tokens, payment details, private documents, or other secrets in this repository.
- Do not delete or replace existing privacy, support, or service pages.

## Terms page deployment task - 2026-09-11

- Target: `https://mcyj.github.io/global-exam-support/terms.html?app=glb-0003`
- Required live result: HTTP 200 and page title `Terms of Use · RushLabs Exam Prep`.
- Content scope: platform subscription terms, billing, cancellation, restoration, independent-app non-affiliation, educational-purpose limits, liability limits, and support contact.
- Source changes: add `terms.html`, add a Terms card to `index.html`, and retain the existing privacy/support design and behavior.
- Deployment verification details are recorded in `deployment-evidence.json` after the live GitHub Pages check.
- Content commit: `979ca6a3fb0780ec70469d5a0c1caa4b1e6327ea`.
- GitHub Pages deployment run: `https://github.com/MCYJ/global-exam-support/actions/runs/34589181649` (success).
- Live verification at `2026-09-11T10:26:42Z`: HTTP 200 with title `Terms of Use · RushLabs Exam Prep`.

## GLB-0686 app-specific legal deployment - 2026-09-17

- Added isolated static pages under glb-0686/ for privacy, support and terms plus their local stylesheet. Existing shared and GLB-0655 pages were preserved.
- Content commit 9d3f9f002866f7bbeeca91d3f33ceddb0e973ae6 completed GitHub Pages build 1220882510. All four public resources returned HTTP 200 over HTTPS and their response bodies matched the committed source SHA-256 values byte for byte.
- The pages describe the current Finnish-only 180-question S1/S2/S3 local runtime, no account, ads, payments, subscriptions, analytics or telemetry, local-only study data with an operating-system backup caveat, and independent non-affiliation.
- Deployment evidence is glb-0686/deployment-evidence.json.

## App Review support remediation - 2026-09-20

- `support.html?app=<serviceId>` now exposes a direct, working RushLabs support
  email in visible text and as a `mailto:` action instead of depending on a
  GitHub issue form.
- The accepted app reference is displayed on the page and inserted into the
  email subject so App Review and customers can identify the affected app.
- The page requests only useful diagnostic details, warns against sending
  payment or private data, and states a two-business-day acknowledgement goal.


## Paid-upfront privacy and terms clarification - 2026-10-22

- Updated the shared purchases description to distinguish paid-upfront Pro/current no-IAP editions from older subscription editions. Current no-IAP apps do not run receipt/restore flows; the legacy description remains conditional for installed older versions.
- Added the local export/OS backup retention boundary and clarified separate Pro product purchases. Reinstall guidance links to Google Play and Apple official help. No data collection behavior, JavaScript, styles, app identities, or existing app-specific legal pages changed.
- Source check: preserved existing HTML document structure, explicit source diff, date and link review, and git diff --check. Public HTTPS/source-SHA verification follows GitHub Pages deployment; do not treat a commit alone as deployment.

- Deployment confirmed at 2026-10-22T10:08:04.057251+00:00: content commit `1337406706976e67f241da5b6781025764a9822c`, GitHub Pages run `39760682882` succeeded. Both public privacy and terms HTTPS responses returned 200 and matched source bytes/SHA-256 exactly. No browser/layout changes were introduced.

## Paid-download support instructions - 2026-10-25

- Corrected the shared support page, which previously told every app user to open Premium and Restore purchase. Paid-download/no-IAP editions now explain store purchase and redownload through the original store account, with no in-app restore button, subscription, unlock or daily cap. Existing subscription restoration remains available under an explicitly conditional older-edition section.
- Preserved site.js, styles, privacy, terms and app-specific pages. Local browser review confirmed the app reference and support mail subject still use the sanitized app query value. Public HTTP/body hash and rendered deployment verification follow the source commit. This is support-copy maintenance, not App Review submission.

- Live deployment confirmed at 2026-10-25T01:59:43Z: content commit8a536f1719b5e18e4df803541eef63252adaae42, GitHub Pages run40152669255 completed successfully. All66 support URLs and66 privacy URLs returned HTTP200 with exact committed source bytes. Browser review of the public GLB1036 support page confirmed paid-download/conditional legacy sections and app reference. Privacy, terms, CSS, JavaScript and app-specific pages were unchanged.


## KOR-0258 Android billing diagnostics clarification — 2026-11-19

- Isolated branch from current origin/main d25384b. Source private credentials and review code/digest are excluded from this repository.
- The exact Android1.0.3(6) AAB Billing8.0.0 DEX audit and offline native SDK queue events demonstrate a technical diagnostics channel distinct from local study records. Added a version-specific privacy section naming only this Android app, HTTPS/persistent local queue, temporary correlation-value scope and Google-held data retention/deletion boundary. No claim of a fixed Google server-retention duration.
- Google public PBL release notes document reliability/error logging; SDK-derived data must be included under the Play Data safety guidance. Exact runtime evidence remains private in the app portfolio; no raw payloads or identifiers were copied here.
- The sanitized app query now displays this app full name/package. All other valid app IDs retain existing textContent behavior and the existing input allowlist. No iOS or paid/no-IAP collection behavior is newly asserted. Existing terms, support, CSS and app-specific pages are preserved.
- Before deploy: source diff/whitespace, local rendered page and app-reference checks. Commit/push alone is not live deployment evidence; public HTTP/body hashes and rendered verification must follow.

- Live deployment confirmed 2026-11-18T20:32:12.600Z: source commit `3a190833c28efa638e2b906c176aeae2326bcbbc`, Pages build status `built` at20:31:42Z. Public privacy URL with app=kor-0258 and site.js both returned HTTPS200 with byte-exact source SHA-256 (`e41f0f510b8ee8259b51661240cb979d4e2bec2a180fc0fa014dfa57143b06f2`, `19f3fac968a67fd7a45a0f1bfe150a42190c6be5076889b4c7c9a603d00384a7`). Actual public browser rendering confirmed the full app name/package and Android version-specific diagnostics section with existing responsive styling. This is website publication, not app review submission or approval.

## 2026-12-14 KST 공개 iOS 앱 지원 경로

- GLB2665·GLB2683·GLB2692의 ASC 영국 지원 URL과 Apple 공개 앱 ID·1.0.0을 직접 대조했다. 공유 지원 페이지에서 이 세 앱에 공개 제목, 기존 참조 코드, 영국 App Store 링크를 표시한다. 나머지 앱 경로와 지원 이메일, 개인정보 안내는 기존 흐름을 유지한다.

- GLB2487·GLB2510은 ASC en-US 지원 URL과 미국 Apple 스토어의 공개 1.0.0을 확인했다. 기존 공유 지원 경로에서 앱 이름·참조 코드·미국 App Store 링크를 표시하며 기존 문의 주소와 다른 앱 경로는 유지한다.

- GLB2464·GLB2465 각 0.1.1의 App Store Connect 공식 지원·마케팅 경로와 영국의 공개 앱 목록을 확인했다. 공유 지원 페이지의 영국 App Store 링크와 실제 공개 앱 이름을 추가했다. 다른 앱과 연락처 처리 동작은 이전과 동일하다.

- GLB2463 0.1.4 핀란드와 GLB2466 0.1.2 영국 공개판을 Apple 앱 ID로 확인했다. 기존 ASC 공유 지원 경로에서 공개 앱 이름·참조 코드와 각 확인된 국가 스토어 링크를 표시한다. 기존 연락처와 나머지 앱 경로는 유지했다.

- GLB3009 ASC 公開 0.1.0의 기존 지원 경로와 일본 App Store 6826655478에서 공개 앱 이름을 대조했다. 공유 지원 페이지에 해당 앱 이름과 일본 스토어 링크를 연결했다. 다른 앱과 문의 주소 동작은 유지했다.

- GLB2489 공개 0.1.3의 기존 ASC 지원 경로와 포르투갈 App Store 앱 ID 6801904047을 대조해, 공유 지원 페이지에 공개 이름과 포르투갈 App Store 링크를 표시한다. 가격은 추가하지 않았고 다른 지원 경로와 기존 문의 주소는 유지했다.

- GLB2512 기존 ASC en-US 지원 경로와 미국 App Store 6807276557 공개 1.0.0을 대조해 공유 지원 페이지에 공개 앱 이름과 미국 스토어 링크를 추가했다. 기존 문의 주소와 나머지 앱 경로는 유지했다.

- GLB0007 공개 0.1.4의 ASC 지원·마케팅 경로와 미국 App Store 6795573749를 대조했다. 기존 공유 페이지에 공개 앱 이름과 미국 App Store 링크를 표시하며 다른 지원 경로와 문의 주소는 유지한다.

- 2026-12-26 TOEFL 기존 소개·지원·개인정보 주소를 유지하고 4s Words for the TOEFL® Test 표시명과 오랑이 아이콘, 학습 기록 백업 경로, 로컬 퀴즈 전달 및 삭제 안내를 반영했다.

## 2026-12-27 · TOEFL 브랜드
- VocaFoFo 및 보카포포 이름과 4초 기준 자동 분류 설명을 소개·지원·개인정보 페이지에 반영했다. 기존 URL은 유지했다.

## 2026-12-27 TOEFL iOS PRO

TOEFL marketing, support and privacy pages disclose optional monthly/yearly StoreKit subscriptions for printing and PDF export. No change to Android billing.

## 2026-12-28 · 자격시험 앱 7종 웹 체험

GLB-2830, 2849, 2850, 2851, 2852, 2857, 2869 전용 경로에 시험별 과제와 아이콘을 추가했다. 26개 언어별 화면에 학습 방법과 개발 중 상태를 표시한다. PMI-CP 20개 사례는 10개 언어로 제공한다. 앱 출시 상태와 공통 지원·개인정보 페이지는 변경하지 않았다.

### 2026-12-28 · GLB-2920
CFA Level II Prep 전용 페이지에 첫 사례 Alder의 요구수익률 조절, 주당 자기자본비용과 잔여이익 계산, 앱별 지원·개인정보 링크를 추가했다. 문제은행 첫 사례와 31개 수익률에서 계산 결과를 대조했다. 앱은 개발 중으로 표시한다.

- 2026-12-28 GLB-2920 지원·개인정보 화면 시험명을 ASC en-US CFA Level II Prep으로 통일.

- 2026-12-28 Safari 캐시 갱신을 위해 support.html에 배포된 site.js 해시 반영.

- 2026-12-28 GLB-2890, GLB-2922~2927 전용 페이지 7개 및 FRM 중국어 페이지 2개 추가. 첫 연습 사례의 수치와 각 앱 아이콘을 사용했고 전체 슬라이더 구간 및 초기화 테스트 9건 통과. 공통 지원 및 개인정보 페이지 변경 없음.

- 2026-12-28 GLB-2875 PSPO I 영어·일본어·중국어 목표별 가치 비교, GLB-2877 PSPO III 근거 단계별 공개, GLB-2921 CFA Level III 리밸런싱 시뮬레이션 배포. 22개 테스트 통과, 기존 7개 앱 9개 페이지 동일성 확인. 앱 판매 상태와 별도.

- 2026-12-28 GLB-1074 Highfield L2 Food Safety. Six-language sample label exercises and support. Safari tested all three tasks at mobile width, including retry and feedback.

- 2026-12-28 GLB-1401 ESB ESOL Reading Entry 2. The York notice uses the approved platform and time choices. Safari checked all nine pairs at five widths, including feedback and retry. Shared support and privacy files are unchanged.

- 2026-12-28 KOR-0332 결산 월별 배분, HRDK-0553 포켓 재단 폭, HRDK-0599 겹꽃 회전 체험 및 한국어 도움말 추가. Safari에서 302개 앱의 도움말 492건과 대조군 3건 검증. 앱 심사 및 판매 상태는 별도 관리.

- 2026-12-28 GLB-0032 버몬트 전기기사 영어·스페인어 회로 체험과 도움말 추가. Safari 회로 180건, 앱 303개 도움말 494건 및 대조군 3건 검증.

- 2026-12-29 HFCP 원장과 CMDA 파레토 체험을 앱별 첫 세 사례로 확장. Safari 320~1440px 다섯 폭에서 120개 선택 및 전환 검증. 기존 공식 안내 링크와 챕터 설명 유지.

- 2026-12-29 GLB-1229 BTEC 현금흐름 실습 페이지 추가. 영어·웨일스어 입금과 지급 월 16가지 조합 및 원자료 표를 화면 폭 5종에서 Safari 검증. 실제 앱 첫 사례의 월말 잔액과 대조.

- 2026-12-29 SQLD 집계와 SQLP 실행 계획 페이지 추가. 앱 Session.swift로 집계 24개와 SQLite 조건 8개 추출. Safari 5개 화면 폭에서 160건 대조.

## 2026-12-29 · Exam previews

Added 33 localized exercises for 18 apps, with diagrams, offline study details, app icons and links to support and privacy. Safari passed answer selection, reset and width checks at 320, 390, 768, 1024 and 1440 px. The existing help and privacy pages are unchanged.

## 2026-12-29 · Korean accounting exercises

Added slider exercises for KOR-0326, KOR-0331 and KOR-0339 from their first practice records. Safari verified each exercise at five widths, including all 23 slider positions across the three pages. Existing KOR-0326 support route preserved.

## 2026-12-29 · VocaFoFo vocabulary previews

Added 51 app-specific, prerelease vocabulary pages with English and Korean practice, support and privacy. The existing TOEFL site is unchanged. Checked 153 HTML pages in both languages at narrow widths. No store approval or release is implied.

## 2026-12-29 · VocaFoFo iOS subscription disclosures

Updated the same 51 non-TOEFL previews. The iOS PRO panel explains free study, printing and PDF export, monthly and annual renewal and cancellation in 50 App Store locales. Prices come from the App Store. The support and privacy pages explain Apple billing and the ad-free iOS model. Local checks covered 357 generated files and 57 locale selection cases. No quiz data, mascots, screenshots or TOEFL pages changed. App release is separate.
