# 개인 홈페이지 + 저서 페이지 합병 샘플 (author-site2)

이 샘플은 기존 홈페이지 https://sjlee2301.github.io 에 『벡터와 행렬』 저서 페이지를 합친 모습을 보여 줍니다.
`author-site/`(단독 교재 사이트)는 그대로 두었습니다.

## 1. 기존 사이트 분석 (2026-11-29 기준)

- **기술**: 직접 쓴 정적 HTML 한 장(`index.html`)이고, Jekyll이나 테마, CSS 파일은 쓰지 않습니다. 저장소 `sjlee2301/sjlee2301.github.io`의 루트에 `index.html`, `sjlee-cv.html`, 정오표 PDF들(`matrix-erratum.pdf`, `set-theory-erratum-3/4.pdf`, `topology-erratum-5/6.pdf`), `error-report.pdf`, 예전 시안(`index-green.html` 등)이 있습니다.
- **디자인**: 배경은 짙은 청회색 `#4C6075`, 제목과 강조는 금색 `#E9C358`, 링크는 흰색입니다. 영문 제목은 *Times New Roman 기울임꼴*(“Seok Jong Lee's Home”), 한글은 맑은 고딕입니다. `<font>`/`<table>` 태그로 꾸몄고, 휴대폰 화면용 `viewport` 설정이 없습니다.
- **구성**: 가운데 정렬된 제목 블록(이름, 명예교수, 메일, 블로그)이 위에 있고, 아래로 링크 목록이 이어집니다. 목록 순서는 저자 직강 동영상 → 저서 정오표(+ 교재 오류 신고 PDF) → 대학 강의 자료 → 수학 관련 자료 → 생성형 AI → 수학 관련 단체 → 충북대학교 → 약력 및 블로그이고, 맨 아래에 수학 유머 두 줄이 있습니다.

## 2. 합병 방식

| 방식 | 내용 | 장점 | 단점 |
|---|---|---|---|
| A. 링크만 추가 | 기존 `index.html`은 그대로 두고, 정오표 줄에 `books/vector-matrix/` 링크 하나만 더함 | 손댈 곳이 가장 적음 | 홈(옛 HTML, 휴대폰 미지원)과 저서 페이지(새 디자인)가 서로 다른 사이트처럼 보임 |
| **B. 공통 스타일 + 하위 경로 (추천, 이 샘플)** | 기존 색·글꼴·항목 순서를 그대로 살린 공통 CSS(`assets/css/site.css`)를 만들고, 홈과 저서 페이지가 같은 헤더·푸터·색을 씀. 저서 페이지는 `/books/vector-matrix/`에 둠 | 한 사이트로 보임. 휴대폰에서도 잘 보임. 다른 책(집합과 논리, 위상수학)도 `/books/…/`로 같은 틀에 추가 가능. 빌드 도구가 필요 없음 | 홈 `index.html`을 새 코드로 바꿔야 함(내용과 링크는 그대로 옮김) |
| C. Jekyll 레이아웃 | `_layouts/default.html`로 헤더·푸터를 한 번만 정의 | 페이지가 많아지면 고치기 편함 | Jekyll 문법을 익혀야 함. 지금 규모(2∼5쪽)에는 과함 |

B를 고른 이유는 기존 사이트의 정체성(청회색·금색·영문 기울임 제목·링크 목록 순서)을 그대로 지키면서, 저서 페이지와 같은 틀로 묶을 수 있기 때문입니다. 나중에 쪽수가 많아지면 C로 옮기기도 쉽습니다.

## 3. 샘플 구성

```
author-site2/
├── index.html                       새 홈. 기존 항목·링크·문구를 모두 옮기고, 맨 위에 '저서' 카드 줄을 추가
├── assets/css/site.css              홈과 저서 페이지가 함께 쓰는 스타일
├── assets/js/report.js              집합과 논리·위상수학의 기초 페이지의 신고 메일 버튼, 양식 복사, 탭 표시
├── .nojekyll
├── error-report.pdf                 교재 오류 신고 안내(첫 화면 '교재 오류 신고' 링크)
├── 2020-matrix-erratum.pdf          정오표: 벡터와 행렬 (2020), 2026.12.17 갱신판 (책 페이지가 이 파일에 연결, 예전 matrix-erratum.pdf를 대신함)
├── 2027-AI_matrix-erratum.pdf       정오표: AI와 함께하는 벡터와 행렬 (2027), 책 페이지가 이 파일에 연결
├── set-theory-erratum-3.pdf         정오표: 집합과 논리 제3판
├── set-theory-erratum-4.pdf         정오표: 집합과 논리 제4판
├── topology-erratum-5.pdf           정오표: 위상수학의 기초 제5판
├── topology-erratum-6.pdf           정오표: 위상수학의 기초 제6판
├── sjlee-cv.html                    약력(기존 게시본)
├── sjlee-paper.pdf                  논문 목록(약력 페이지에서 연결, 기존 게시본)
└── books/
    ├── vector-matrix/               이공계 학생을 위한 벡터와 행렬 (교우, 2020)
    │   ├── index.html               저서 페이지: 소개·차례 / 정오표(48건) / 오류 신고 / 동영상 강의
    │   ├── js/book.js               수식 표시(KaTeX), 정오표 찾기, 신고 메일 버튼
    │   └── images/cover-2020.jpg
    ├── vector-matrix-ai/            AI와 함께하는 벡터와 행렬 (교우, 2027), 도서 구매: 교보문고
    │   ├── index.html               준비 중 안내와 응용문제 자료 내려받기
    │   ├── files/data/*.xlsx        응용문제 행렬 엑셀 8개 (이 책의 문제 번호)
    │   └── images/cover-2027.jpg    앞표지 (642×900)
    ├── set-theory/
    │   ├── index.html               저서 페이지: 정오표(판별 PDF) / 오류 신고 / 동영상 강의
    │   └── images/cover-4ed.jpg     집합과 논리 제4판(교우, 2023) 표지, 교보문고 상품 이미지
    ├── set-theory-solutions/
    │   ├── index.html               집합과 논리 문제 해설(교우, 2027년 1월 출간 예정): 소개 / 정오표 / 오류 신고
    │   └── images/cover.jpg         임시 표지: run-all-exercises.pdf 첫 쪽(속표지), 실제 표지가 나오면 바꿈
    └── topology/
        ├── index.html               저서 페이지: 정오표(판별 PDF) / 오류 신고 / 동영상 강의
        └── images/cover-6ed.jpg, cover-6ed.pdf  위상수학의 기초 제6판(교우, 2022) 표지(저자 제공 PDF와 웹용 JPG)

정오표 PDF는 관리하기 쉽도록 모두 최상위 폴더에 두고, 이름은 기존 홈페이지와 같게 맞췄습니다.
첫 화면과 저서 페이지는 모두 이 최상위 파일을 가리킵니다(저서 페이지에서는 `../../파일이름`).
```

- 공통 헤더 메뉴: **저서 · 동영상 강의 · 정오표 · 약력 · 블로그**. 저서 페이지에서는 같은 헤더 아래에 책 안 메뉴(자료 · 정오표 · 오류 신고 · 동영상 강의)가 붙어 따라옵니다.
- 홈의 "저서 정오표 → 벡터와 행렬"과 "저자 직강 동영상 → 벡터와 행렬"은 저서 페이지의 해당 부분으로 연결됩니다. 다른 책은 지금처럼 PDF로 연결됩니다.
- 오류 신고 메일 주소는 기존 홈페이지와 `error-report.pdf`에 이미 공개된 `sjl@cbnu.ac.kr`를 썼습니다. 신고 예시도 `error-report.pdf`의 형식(책, 쪽, 위치: 현재 → 수정)을 따랐습니다.
- `error-report.pdf`(교재 오류 신고 안내), 약력 `sjlee-cv.html`, 논문 목록 `sjlee-paper.pdf`를 이 폴더 루트에 넣었습니다(약력과 논문 목록은 2026-11-29 현재 게시본). 따라서 이 폴더만으로 모든 내부 링크가 열립니다.

## 4. 기존 저장소에 옮겨 넣는 단계

1. 저장소를 내려받습니다(또는 GitHub 웹에서 작업합니다).
   ```bash
   git clone https://github.com/sjlee2301/sjlee2301.github.io.git
   ```
2. 기존 홈을 보관합니다: `index.html` → `index-old.html`로 이름을 바꿉니다(되돌릴 때 사용).
3. 이 샘플에서 다음을 **저장소 루트**에 복사합니다.
   - `author-site2/index.html` → `index.html`
   - `author-site2/assets/` 폴더 전체 → `assets/`
   - `author-site2/books/` 폴더 전체 → `books/`
   - `author-site2/.nojekyll` → `.nojekyll`
   - 기존 PDF, `sjlee-cv.html` 등은 **그대로 둡니다**(새 홈이 같은 이름으로 연결함).
   - 정오표 PDF 5개(`matrix-erratum.pdf`, `set-theory-erratum-3·4.pdf`, `topology-erratum-5·6.pdf`)는 기존 홈페이지와 이름이 같으므로 저장소 루트의 같은 파일을 덮어쓰면 됩니다.
4. 정오표를 고칠 때는 최상위의 해당 PDF만 바꾸면 됩니다. 벡터와 행렬은 `books/vector-matrix/index.html`의 정오표 표도 함께 고칩니다.
5. 올립니다.
   ```bash
   git add -A && git commit -m "홈 개편 및 벡터와 행렬 저서 페이지 추가" && git push
   ```
   1∼2분 뒤 https://sjlee2301.github.io/ 와 https://sjlee2301.github.io/books/vector-matrix/ 를 확인합니다.

### 기존 index.html을 그대로 두고 싶을 때 (방식 A)

`books/`와 `assets/`만 복사하고, 기존 `index.html`의 "저서 정오표" 줄에서 다음 부분을

```html
<a href="matrix-erratum.pdf" target="_blank"><font color="#FFFFFF">벡터와 행렬</font></a>,
```

아래처럼 바꿉니다. 이 경우 저서 페이지 헤더의 "Seok Jong Lee's Home"을 누르면 기존 홈으로 돌아갑니다.

```html
<a href="books/vector-matrix/"><font color="#FFFFFF">벡터와 행렬</font></a>,
```

## 5. 메뉴·내용 고치는 곳

- **메뉴 항목**: 두 파일의 `<nav class="nav">` 부분을 고칩니다(`index.html`, `books/vector-matrix/index.html`).
- **다른 책 추가**: `books/vector-matrix/`를 복사해 `books/set-theory/` 등을 만들고, 홈의 `<section id="books">`에 카드를 하나 더 넣습니다.
- **동영상 링크**: `books/vector-matrix/index.html`의 `<a class="video pending" aria-disabled="true">`를 `<a class="video" href="https://youtu.be/…" target="_blank" rel="noopener">`로 바꾸고 "준비 중"을 "강의 보기"로 고칩니다.
- **정오표 항목**: `<tbody id="errata-body">` 안에 `<tr>` 한 줄을 추가합니다(수식은 `$...$`).

## 6. 정오표 건수 (48건)

`matrix-erratum_이석종 벡터와 행렬 정오표.tex`와 게시된 `matrix-erratum.pdf` 모두 **48건**입니다(그중 `[신규]` 17건). 항목을 합치거나 뺀 것은 없습니다. 같은 쪽 항목(28쪽 2건, 54쪽 2건, 109쪽 2건, 130쪽 2건, 205쪽 1건 + 205∼206쪽 1건, 228쪽 2건, 233쪽 2건, 234쪽 2건)도 모두 따로 들어 있습니다. 원고의 빈 줄로 나뉜 문단은 54개인데, 이 가운데 6개는 앞 항목이 다음 줄로 이어진 것입니다(139·145·175·205·205∼206쪽).
