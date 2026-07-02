# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

---

## 📌 프로젝트 개요

**개발자 웹 이력서** - HTML, CSS, JavaScript, TailwindCSS를 사용하여 구축하는 반응형 개발자 포트폴리오 웹사이트

- **기술 스택**: HTML5, CSS3, JavaScript ES6+, TailwindCSS
- **목표**: 개발자 이력서를 웹에서 보여주는 모던하고 인터랙티브한 포트폴리오 사이트
- **배포 대상**: GitHub Pages, Vercel, Netlify 등

---

## 🌍 언어 및 커뮤니케이션 규칙

### 기본 응답 언어
- **모든 응답**: 한국어로 작성
- **설명 및 피드백**: 한국어

### 코드 관련 규칙
- **코드 주석**: 한국어로 작성 (필요시만)
- **변수명/함수명**: 영어 (코드 표준 준수)
- **클래스명/ID명**: 영어 케밥-케이스 또는 카멜케이스
- **커밋 메시지**: 한국어로 작성 (예: "feat: 헤더 섹션 구현", "fix: 반응형 레이아웃 수정")

### 문서화 규칙
- **README**: 한국어
- **주석**: 한국어 (WHY가 명확할 때만)
- **이슈/PR 설명**: 한국어

---

## 📂 프로젝트 구조

```
claude-code-mastery/
├── CLAUDE.md              # 프로젝트 가이드 (이 파일)
├── roadmap.md             # 개발 로드맵
├── index.html             # 메인 페이지
├── style.css              # 커스텀 스타일 (필요시)
├── script.js              # JavaScript 기능
└── assets/
    ├── images/            # 프로필 사진, 프로젝트 이미지
    └── documents/         # PDF 이력서 등
```

---

## 🛠️ 개발 환경 설정

### 필요한 도구
- **텍스트 에디터**: VS Code 권장
- **브라우저**: Chrome, Firefox 등
- **TailwindCSS**: CDN 또는 npm으로 설정

### TailwindCSS 설정 방법

#### 방법 1: CDN 사용 (간단함)
```html
<script src="https://cdn.tailwindcss.com"></script>
```

#### 방법 2: npm 설치 (프로덕션 최적화)
```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

---

## 🚀 주요 명령어

### 로컬 개발 서버 실행
```bash
# Python 3.x 사용
python -m http.server 8000

# 또는 Node.js 사용
npx http-server

# http://localhost:8000 에서 확인
```

### 파일 감시 및 라이브 리로드 (선택)
```bash
# npm 설치 후 live-server 사용
npm install -g live-server
live-server
```

### 정적 분석 (HTML/CSS/JS)
```bash
# HTML 검증
npx html-validate index.html

# CSS 린팅 (PostCSS 설정 후)
npx stylelint "**/*.css"

# JavaScript 린팅
npx eslint script.js
```

### 성능 측정
```bash
# Lighthouse CLI로 성능 확인
npm install -g lighthouse
lighthouse http://localhost:8000 --view
```

---

## 🎯 주요 개발 작업 가이드

### 1. 새로운 섹션 추가
- `index.html`에서 섹션 구조 추가
- TailwindCSS 클래스로 스타일 적용
- `script.js`에서 상호작용 로직 추가

### 2. 반응형 디자인
- **모바일**: `sm:` (640px)
- **태블릿**: `md:` (768px), `lg:` (1024px)
- **데스크톱**: `xl:` (1280px), `2xl:` (1536px)

예시:
```html
<div class="text-base md:text-lg lg:text-xl">
  반응형 텍스트
</div>
```

### 3. 애니메이션 구현
TailwindCSS의 기본 애니메이션 사용:
```html
<div class="animate-fadeIn hover:scale-105 transition-transform">
  콘텐츠
</div>
```

### 4. 다크모드 구현
```html
<!-- HTML에 dark 클래스 토글 -->
<html class="dark">
  <body class="bg-white dark:bg-gray-900">
    콘텐츠
  </body>
</html>
```

---

## 📋 개발 체크리스트

프로젝트 진행 순서 (roadmap.md 참조):

- **Phase 1**: 프로젝트 초기 설정
- **Phase 2**: 헤더, 히어로, 네비게이션
- **Phase 3**: About, Skills, Experience, Projects, Contact
- **Phase 4**: 스무드 스크롤, 활성 섹션, 모바일 메뉴
- **Phase 5**: 반응형 디자인 최적화
- **Phase 6**: 애니메이션 및 추가 기능
- **Phase 7**: 성능 최적화 및 배포

---

## 🔍 성능 및 품질 목표

- **Lighthouse 점수**: 90점 이상
- **페이지 로드 시간**: 2초 이내
- **모바일 친화성**: 완전 지원
- **접근성**: WCAG 2.1 AA 표준

---

## 📤 배포 옵션

### GitHub Pages (추천)
```bash
git init
git add .
git commit -m "초기 커밋"
git branch -M main
git remote add origin https://github.com/[username]/[repo].git
git push -u origin main
```

설정: 저장소 Settings → Pages → Branch: main

### Vercel
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=.
```

---

## 🎨 스타일 가이드

- **색상**: TailwindCSS 기본 팔레트 사용 (커스텀은 최소)
- **폰트**: 시스템 폰트 또는 Google Fonts
- **간격**: TailwindCSS 스페이싱 시스템 준수 (p-4, m-8 등)
- **레이아웃**: CSS Flexbox, Grid 활용

---

## 🐛 일반적인 문제 해결

### TailwindCSS 스타일이 적용되지 않음
- CDN 사용 시: 클래스 이름이 정확한지 확인
- npm 사용 시: `tailwind.config.js`의 content 설정 확인

### 반응형 레이아웃 깨짐
- 브라우저 개발자 도구에서 다양한 화면 크기 테스트
- 네비게이션 메뉴가 작은 화면에서 숨겨지는지 확인

### 성능 저하
- 이미지 크기 최적화 (WebP 포맷 고려)
- 불필요한 CSS/JS 제거
- 폰트 로딩 최적화

---

## 📝 변경 사항 기록

- **2026-07-01**: 프로젝트 초기 설정, CLAUDE.md 작성
