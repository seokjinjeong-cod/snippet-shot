# 📸 Snippet Shot

> 코드를 붙여넣으면, 자랑하고 싶어지는 예쁜 이미지로 만들어주는 도구예요.

발표 자료, 블로그, 트위터에 코드를 그냥 올리면 좀 밋밋하죠? Snippet Shot 에 코드를 붙여넣으면
맥OS 윈도우 느낌의 깔끔한 카드 + 화사한 그라데이션 배경으로 단장해서, PNG로 저장하거나
바로 클립보드에 복사할 수 있어요. 전부 **브라우저 안에서만** 동작하고, 서버로 코드를 보내지 않아요.

## ✨ 주요 기능

- ✏️ **코드 입력** — 큰 입력창, 첫 화면부터 보기 좋은 샘플 코드가 채워져 있어요.
- 🌈 **문법 하이라이트** — `react-syntax-highlighter`(Prism) 기반. JS/TS/Python/Java/Go/Rust/HTML/CSS/JSON/SQL/Bash 등 언어 선택.
- 🪟 **맥OS 윈도우 카드** — 빨강·노랑·초록 신호등, 둥근 모서리, 그림자가 들어간 프리뷰.
- 🎨 **그라데이션 배경 8종** — 선셋/오션/그레이프/라임/피치/캔디/미드나잇/오로라 중 골라요.
- 📐 **세밀한 조절** — 여백(패딩) 슬라이더, 폰트 크기, 줄번호 토글, 둥근 모서리·그림자 토글.
- 🌙 **다크 / ☀️ 라이트** 코드 테마 선택.
- ⬇️ **PNG 다운로드** & 📋 **클립보드로 이미지 복사** — `html-to-image` 로 2x 고해상도 출력.
- 💾 **자동 저장** — 설정과 코드는 localStorage 에 저장돼 다음에 와도 그대로예요.

## 🛠 기술 스택

- **Next.js (App Router)** + **TypeScript**
- **Tailwind CSS** (v4)
- **react-syntax-highlighter** (Prism) — 문법 하이라이트
- **html-to-image** — DOM → PNG / Blob 변환
- 클라이언트 전용 (서버·DB·외부 API 없음), 상태 영속은 localStorage

## 🚀 실행 방법

```bash
npm install
npm run dev
```

그다음 브라우저에서 [http://localhost:3000](http://localhost:3000) 을 열면 끝!

프로덕션 빌드는:

```bash
npm run build
npm run start
```

## 📷 스크린샷

> _여기에 스크린샷이 들어갈 자리예요._
>
> ![Snippet Shot 미리보기](./public/screenshot.png)

## 💡 사용 팁

- 코드 테마를 라이트로 바꾸고 배경을 파스텔 그라데이션으로 두면 블로그용으로 깔끔해요.
- 복사가 안 되는 브라우저(주로 사파리 일부)에서는 PNG 저장으로 받아주세요.

---

만든이가 즐겁게 만들었어요. 마음껏 가져다 쓰세요! 🙌
