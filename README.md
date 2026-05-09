# golf-coach-web

골프 코치 AI 플랫폼의 웹 프론트엔드입니다.

## 기술 스택

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State**: Zustand + TanStack Query
- **HTTP**: Axios

## 디렉토리 구조

```
golf-coach-web/
├── src/
│   ├── app/                  # Next.js App Router 페이지
│   │   ├── (auth)/           # 인증 관련 페이지 (로그인, 회원가입)
│   │   ├── dashboard/        # 대시보드
│   │   ├── lessons/          # 레슨 관리
│   │   ├── analysis/         # 스윙 분석
│   │   ├── progress/         # 실력 추적
│   │   └── settings/         # 설정
│   ├── components/
│   │   ├── ui/               # 공통 UI 컴포넌트
│   │   ├── layout/           # 레이아웃 컴포넌트 (Sidebar 등)
│   │   ├── lesson/           # 레슨 관련 컴포넌트
│   │   ├── video/            # 영상 분석 컴포넌트
│   │   └── dashboard/        # 대시보드 위젯
│   ├── lib/
│   │   ├── api/              # API 클라이언트
│   │   └── utils/            # 유틸 함수
│   └── types/                # TypeScript 타입 정의
└── public/                   # 정적 파일
```

## 관련 프로젝트

| 레포 | 역할 |
|------|------|
| `golf_coach_backend` | FastAPI 백엔드 + AI 분석 |
| `golf_coach_web` | 이 레포 — Next.js 웹 |
| `golf_coach_infrastructure` | Docker / Terraform |
| `golf_coach_prototype` | V2 편집기 프로토타입 |

## 시작하기

```bash
cp .env.example .env.local
npm install
npm run dev
```
