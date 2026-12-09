# NUDAKE — My Brand Site

누데이크 비공식 포트폴리오 리디자인. 기존 MyBrandSite의 React/Vite, 일반 CSS, i18next 구조를 참고해 Figma HANDOFF 화면을 구현했습니다.

## 시작
```bash
npm install
npm run dev
npm run build
```

## 폴더
- src/components/common: Logo, Button, SectionTitle, Language
- src/components/layout: Header, Footer
- src/components/sections: Hero, About, Dessert, Campaign, Teahouse, Space, Projects
- src/locales: ko.json / en.json / ja.json (동일한 key 구조)
- src/data/assets.js: 이미지·영상 경로 및 고정 메뉴 ID
- src/index.css: 초기화, 공통 레이아웃, 컬러/타이포그래피
- src/App.css: 섹션별 CSS, 태블릿/모바일 미디어쿼리
- public/images/nudake: Figma 이미지 21장과 로고 SVG 2종
- public/videos: 영상 포스터 3장

## 영상 파일 추가 (필수)
MP4 원본은 GitHub 연결에서 전송하지 못했습니다. 이전에 받은 NUDAKE_Desktop_Assets.zip의 hero 폴더에서 다음 세 파일을 public/videos/에 복사하세요.
- 01-peak.mp4
- 02-saint-honore-noir.mp4
- 03-nu-brulee.mp4

영상이 없을 경우 포스터로 표시하고 자동 슬라이드가 동작하도록 구현했습니다. 영상이 있으면 종료 시 다음 영상으로 전환하며 이전/다음/일시정지 버튼을 지원합니다.

## 디자인 / 기능
- 데스크톱 1920, 태블릿 1024, 모바일 390 기준 반응형
- 고정 헤더, 밝은/어두운 배경 반전, 3줄 햄버거, 전체 메뉴
- 디저트 선택 및 비활성 채도/투명도, 모바일 캐러셀
- 티하우스 3개 탭, 프로젝트 Hover/터치 및 모바일 아코디언
- KOR/ENG/JPN 전환과 localStorage 저장
- 뉴스레터는 데모 폼(서버 전송 없음), 정책 문구는 디자인 표기
- 브랜드 영문 헤드라인과 상품명은 디자인을 유지하고 설명과 UI 문구를 번역했습니다.

Figma: https://www.figma.com/design/I1pmxhxPBqVc70T4Z0xX1F/?node-id=2436-2891

이미지·영상·브랜드의 권리는 각 권리자에게 있습니다. 실제 공개/상업 이용 전 권한을 확인하세요.
