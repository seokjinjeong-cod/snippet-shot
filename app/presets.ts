// 스니펫 샷에서 쓰는 정적 프리셋 모음 (그라데이션 배경, 언어, 코드 테마, 샘플 코드)

export type Gradient = {
  id: string;
  name: string;
  css: string; // background CSS 값
};

// 화사하고 스크린샷에 잘 받는 그라데이션 8종
export const GRADIENTS: Gradient[] = [
  {
    id: "sunset",
    name: "선셋",
    css: "linear-gradient(135deg, #ff9a9e 0%, #fad0c4 45%, #fbc2eb 100%)",
  },
  {
    id: "ocean",
    name: "오션",
    css: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
  },
  {
    id: "grape",
    name: "그레이프",
    css: "linear-gradient(135deg, #a18cd1 0%, #6a5af9 50%, #fbc2eb 100%)",
  },
  {
    id: "lime",
    name: "라임",
    css: "linear-gradient(135deg, #0ba360 0%, #3cba92 50%, #84fab0 100%)",
  },
  {
    id: "peach",
    name: "피치",
    css: "linear-gradient(135deg, #f6d365 0%, #fda085 100%)",
  },
  {
    id: "candy",
    name: "캔디",
    css: "linear-gradient(135deg, #ff6fd8 0%, #f857a6 40%, #ff5858 100%)",
  },
  {
    id: "midnight",
    name: "미드나잇",
    css: "linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%)",
  },
  {
    id: "aurora",
    name: "오로라",
    css: "linear-gradient(135deg, #00dbde 0%, #6a82fb 45%, #fc00ff 100%)",
  },
];

export type LanguageOption = {
  value: string; // react-syntax-highlighter 언어 키
  label: string;
};

export const LANGUAGES: LanguageOption[] = [
  { value: "javascript", label: "JavaScript" },
  { value: "typescript", label: "TypeScript" },
  { value: "jsx", label: "JSX" },
  { value: "tsx", label: "TSX" },
  { value: "python", label: "Python" },
  { value: "java", label: "Java" },
  { value: "go", label: "Go" },
  { value: "rust", label: "Rust" },
  { value: "html", label: "HTML" },
  { value: "css", label: "CSS" },
  { value: "json", label: "JSON" },
  { value: "sql", label: "SQL" },
  { value: "bash", label: "Bash" },
];

export type CodeTheme = "dark" | "light";

// 첫 로드 샘플: 보기 좋은 짧은 함수
export const SAMPLE_CODE = `// 피보나치 수열 — 메모이제이션 버전 ✨
function fibonacci(n, memo = {}) {
  if (n in memo) return memo[n];
  if (n <= 1) return n;

  memo[n] = fibonacci(n - 1, memo)
          + fibonacci(n - 2, memo);
  return memo[n];
}

const seq = Array.from({ length: 10 }, (_, i) =>
  fibonacci(i)
);

console.log(seq); // [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]
`;

export const DEFAULT_FILENAME = "fibonacci.js";
