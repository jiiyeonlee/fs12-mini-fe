# Mini Project Frontend

코드잇 부트캠프 풀스택 12기 고급 프로젝트 시작 전 개인 미니프로젝트를 진행했습니다.  
**상품 등록 및 목록 조회가 가능한 기본 프로젝트의 형식을 크게 변형하지 않는 선에서, 사용자들이 드라마 감상 후기를 기록하고 공유할 수 있는 드라마 다이어리 서비스로 제작했습니다.**

이 프로젝트는 드라마 감상 후기 서비스의 프론트엔드 애플리케이션입니다.  
회원가입·로그인, 이메일 중복 확인, JWT 기반 인증 상태 관리, 드라마 일기 등록, AWS S3 이미지 직접 업로드 UI를 제공합니다.

해당 프로젝트는 **풀스택 12기의 주강사님**(**wonee09**)이 제공해주신 `mini-project-starter`를 사용하였으며,  
**VS Code**와 **Codex**를 이용하여 개발되었습니다.
UI/UX는 **Claude Ai**를 사용해 사용 편의 및 귀여운 다이어리 분위기를 살린 키치한 디자인으로 제작하였습니다. 

## 주요 기능

- 회원가입 및 로그인
- 회원가입 이메일 중복 확인
- 비밀번호와 비밀번호 확인 일치 여부 검증
- Access Token 만료 시 Refresh Token을 이용한 자동 재발급
- 로그인 상태에 따른 헤더와 사이드 메뉴 구성
- 드라마 제목, 일기 제목, OTT, 별점, 내용 및 태그 입력
- 쉼표 입력을 기준으로 한 태그 칩 생성 및 실시간 동기화
- 이미지 파일 형식 및 최대 5MB 크기 검증
- AWS S3 Presigned URL을 이용한 이미지 직접 업로드
- 반응형 드라마 다이어리 UI

## 기술 스택

| 구분             | 기술                          | 용도                                      |
| ---------------- | ----------------------------- | ----------------------------------------- |
| Framework        | Next.js 16 (App Router)       | 페이지 라우팅, 빌드 및 애플리케이션 구성 |
| UI Library       | React 19                      | 컴포넌트 기반 UI 및 상태 관리             |
| Language         | TypeScript                    | 정적 타입 기반 프론트엔드 개발            |
| Server State     | TanStack Query 5              | API Mutation 상태 및 비동기 요청 관리     |
| Authentication   | React Context, JWT            | 사용자·로그인 상태 및 토큰 관리           |
| Styling          | Global CSS                    | 반응형 레이아웃과 커스텀 디자인           |
| Web Fonts        | Gowun Dodum, OmuDaye, Gaegu   | 본문 및 손글씨 스타일 타이포그래피        |
| Storage Upload   | AWS S3 Presigned URL          | 브라우저에서 S3로 이미지 직접 업로드      |
| Package Manager  | npm                           | 패키지 설치 및 스크립트 실행              |

## 프로젝트 구조

```text
.
├── src/
│   ├── app/
│   │   ├── (auth)/
│   │   │   ├── login/          # 로그인 페이지
│   │   │   └── signup/         # 회원가입 및 이메일 중복 확인
│   │   ├── products/
│   │   │   ├── new/            # 드라마 일기 등록 페이지
│   │   │   └── page.tsx        # 상품 페이지
│   │   ├── globals.css         # 전역 스타일과 웹폰트
│   │   ├── layout.tsx          # 루트 레이아웃 및 Provider
│   │   └── page.tsx            # 홈 화면
│   ├── constants/              # Query Key 등 상수
│   ├── contexts/               # 인증 및 TanStack Query Provider
│   ├── hooks/queries/          # 인증·상품 API Mutation Hook
│   ├── services/               # API, 인증, 상품 및 업로드 요청
│   └── types/                  # 인증·상품 API 타입
├── .env.sample                 # 환경변수 예시
├── next.config.ts
├── package.json
└── tsconfig.json
```

## 시작하기

### 1. 요구 사항

- Node.js
- npm
- 실행 중인 Mini Project Backend 서버
- 이미지 업로드 기능 사용 시 백엔드에 설정된 AWS S3 환경

### 2. 의존성 설치

```bash
npm install
```

### 3. 환경변수 설정

`.env.sample`을 참고하여 프로젝트 루트에 `.env.local` 파일을 만듭니다.

```env
NEXT_PUBLIC_API_URL=http://localhost:8080
```

| 변수                  | 설명                                        |
| --------------------- | ------------------------------------------- |
| `NEXT_PUBLIC_API_URL` | 백엔드 API 서버 주소. 기본 개발값은 8080번 |

> 실제 운영 서버 주소나 민감한 설정이 포함된 `.env.local` 파일은 Git에 커밋하지 마세요.

### 4. 개발 서버 실행

```bash
npm run dev
```

기본 프론트엔드 주소는 `http://localhost:3000`입니다.

### 5. 프로덕션 빌드

```bash
npm run build
```

### 6. 프로덕션 서버 실행

```bash
npm start
```

## 화면 경로

| 경로            | 설명                                      | 인증          |
| --------------- | ----------------------------------------- | ------------- |
| `/`             | 인기·최신 드라마 일기를 보여주는 홈 화면 | 불필요        |
| `/login`        | 로그인                                   | 불필요        |
| `/signup`       | 회원가입 및 이메일 중복 확인              | 불필요        |
| `/products`     | 상품 페이지                               | 일부 기능 필요 |
| `/products/new` | 새 드라마 일기 등록                       | 필요          |

## 백엔드 API 연동

### 인증

| Method | Endpoint                          | 설명                |
| ------ | --------------------------------- | ------------------- |
| `POST` | `/auth/signup`                    | 회원가입            |
| `GET`  | `/auth/check-email?email={email}` | 이메일 중복 확인    |
| `POST` | `/auth/login`                     | 로그인              |
| `POST` | `/auth/refresh`                   | Access Token 재발급 |
| `POST` | `/auth/logout`                    | 로그아웃            |

로그인 성공 시 사용자 정보와 Access Token을 브라우저 저장소에 보관합니다. 인증이 필요한 요청에는 다음 헤더가 자동으로 추가됩니다.

```http
Authorization: Bearer {accessToken}
```

API가 `401 Unauthorized`를 반환하면 Refresh Token으로 Access Token을 한 번 재발급하고 기존 요청을 다시 시도합니다. 재발급에 실패하면 인증 정보를 제거하고 로그인 페이지로 이동합니다.

### 드라마 일기 등록

| Method | Endpoint    | 설명                   | 인증              |
| ------ | ----------- | ---------------------- | ----------------- |
| `POST` | `/products` | 새 드라마 일기 등록    | Bearer Token 필요 |

프론트엔드 입력값과 백엔드 Product 필드는 다음과 같이 연결됩니다.

| 화면 입력값  | Product 필드 | 저장 형식                    |
| ------------ | ------------- | ---------------------------- |
| 드라마 제목  | `name`        | 문자열                       |
| 일기 제목    | `dramaTitle`  | 문자열                       |
| 별점         | `price`       | 1~5 정수                     |
| OTT          | `category`    | OTT 식별자 또는 `etc`        |
| 이미지       | `s3Key`       | S3 업로드 후 반환받은 Key    |
| 내용         | `content`     | 문자열                       |
| 태그         | `tags`        | 쉼표로 연결된 단일 문자열    |

### 이미지 업로드 흐름

1. 사용자가 JPG 또는 PNG 등의 이미지 파일을 선택합니다.
2. 프론트엔드에서 이미지 여부와 최대 5MB 크기를 검증합니다.
3. `/presigned-upload-url` API로 파일명과 MIME 타입을 전달합니다.
4. 응답받은 `uploadUrl`에 이미지 파일을 `PUT` 요청으로 직접 업로드합니다.
5. 함께 반환된 `key`를 상품 등록 요청의 `s3Key`로 전달합니다.
6. 이미지 업로드와 상품 등록이 모두 성공하면 상품 페이지로 이동합니다.

## 인증 상태 관리

- `AuthContext`에서 사용자 정보와 로그인 여부를 관리합니다.
- Access Token과 사용자 정보는 `localStorage`에 저장합니다.
- 개발 환경에서는 Refresh Token도 `localStorage`에서 관리합니다.
- 프로덕션 환경에서는 백엔드의 `httpOnly` 쿠키 방식 사용을 전제로 합니다.
- 여러 API 요청에서 동시에 `401`이 발생해도 Refresh 요청은 한 번만 수행합니다.

## 디자인 시스템

- 크림색 배경과 핑크·퍼플·민트·옐로 계열의 파스텔 색상을 사용했습니다.
- 굵은 테두리와 오프셋 그림자로 손으로 만든 카드 느낌을 표현했습니다.
- `Gowun Dodum`을 본문 글꼴로 사용하고 `OmuDaye`, `Gaegu`를 포인트 글꼴로 사용합니다.
- 모바일 화면에서는 카드와 버튼이 한 열로 배치되도록 반응형 스타일을 제공합니다.
- `prefers-reduced-motion` 환경에서는 회전 및 전환 애니메이션을 비활성화합니다.

## npm 명령어

| 명령어        | 설명                                |
| ------------- | ----------------------------------- |
| `npm run dev` | Next.js 개발 서버 실행              |
| `npm run build` | 프로덕션 빌드 및 TypeScript 검사  |
| `npm start`   | 빌드된 Next.js 프로덕션 서버 실행   |
