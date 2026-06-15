"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { toBlob, toPng } from "html-to-image";
import SnippetCard from "./SnippetCard";
import {
  CodeTheme,
  DEFAULT_FILENAME,
  GRADIENTS,
  LANGUAGES,
  SAMPLE_CODE,
} from "./presets";

const STORAGE_KEY = "snippet-shot:v1";

type Persisted = {
  code: string;
  language: string;
  filename: string;
  gradientId: string;
  padding: number;
  fontSize: number;
  rounded: boolean;
  shadow: boolean;
  showLineNumbers: boolean;
  codeTheme: CodeTheme;
};

const DEFAULTS: Persisted = {
  code: SAMPLE_CODE,
  language: "javascript",
  filename: DEFAULT_FILENAME,
  gradientId: "aurora",
  padding: 64,
  fontSize: 15,
  rounded: true,
  shadow: true,
  showLineNumbers: true,
  codeTheme: "dark",
};

type Toast = { id: number; message: string; tone: "ok" | "err" };

export default function Home() {
  const [state, setState] = useState<Persisted>(DEFAULTS);
  const [hydrated, setHydrated] = useState(false);
  const [busy, setBusy] = useState<null | "png" | "copy">(null);
  const [toasts, setToasts] = useState<Toast[]>([]);

  const cardRef = useRef<HTMLDivElement>(null);

  // localStorage 복원 (마운트 1회 — 외부 시스템과의 초기 동기화)
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<Persisted>;
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setState((s) => ({ ...s, ...parsed }));
      }
    } catch {
      /* 무시 */
    }
    setHydrated(true);
  }, []);

  // localStorage 저장
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* 무시 */
    }
  }, [state, hydrated]);

  const patch = useCallback(
    <K extends keyof Persisted>(key: K, value: Persisted[K]) =>
      setState((s) => ({ ...s, [key]: value })),
    []
  );

  const pushToast = useCallback((message: string, tone: Toast["tone"]) => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, message, tone }]);
    setTimeout(() => {
      setToasts((t) => t.filter((x) => x.id !== id));
    }, 2600);
  }, []);

  const gradient =
    GRADIENTS.find((g) => g.id === state.gradientId) ?? GRADIENTS[0];

  const pixelRatio = 2;

  const handleDownload = useCallback(async () => {
    if (!cardRef.current) return;
    setBusy("png");
    try {
      const dataUrl = await toPng(cardRef.current, {
        pixelRatio,
        cacheBust: true,
      });
      const link = document.createElement("a");
      const base = (state.filename || "snippet").replace(/\.[^.]+$/, "");
      link.download = `${base || "snippet"}.png`;
      link.href = dataUrl;
      link.click();
      pushToast("PNG 다운로드 완료! 🎉", "ok");
    } catch {
      pushToast("이미지 생성에 실패했어요 😢", "err");
    } finally {
      setBusy(null);
    }
  }, [pushToast, state.filename]);

  const handleCopy = useCallback(async () => {
    if (!cardRef.current) return;
    setBusy("copy");
    try {
      const blob = await toBlob(cardRef.current, {
        pixelRatio,
        cacheBust: true,
      });
      if (!blob) throw new Error("no blob");
      // ClipboardItem 미지원 브라우저 대비
      if (
        typeof ClipboardItem === "undefined" ||
        !navigator.clipboard?.write
      ) {
        throw new Error("clipboard unsupported");
      }
      await navigator.clipboard.write([
        new ClipboardItem({ "image/png": blob }),
      ]);
      pushToast("이미지를 클립보드에 복사했어요! 📋", "ok");
    } catch {
      pushToast("복사 미지원 브라우저예요. PNG로 받아주세요!", "err");
    } finally {
      setBusy(null);
    }
  }, [pushToast]);

  const resetSample = useCallback(() => {
    setState(DEFAULTS);
    pushToast("샘플로 초기화했어요 ↩️", "ok");
  }, [pushToast]);

  return (
    <div className="flex min-h-screen flex-col">
      {/* 헤더 */}
      <header className="sticky top-0 z-20 border-b border-white/5 bg-[#0b0d12]/80 backdrop-blur">
        <div className="mx-auto flex max-w-[1400px] items-center gap-3 px-5 py-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-fuchsia-500 text-lg shadow-lg shadow-indigo-500/30">
            📸
          </div>
          <div>
            <h1 className="text-[17px] font-bold leading-none tracking-tight">
              Snippet Shot
            </h1>
            <p className="mt-1 text-[11.5px] text-zinc-400">
              코드를 붙여넣고, 예쁜 이미지로 변신시켜 보세요
            </p>
          </div>
          <div className="ml-auto hidden items-center gap-2 sm:flex">
            <button
              onClick={resetSample}
              className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs font-medium text-zinc-300 transition hover:bg-white/[0.08] hover:text-white"
            >
              샘플 초기화
            </button>
            <button
              onClick={handleCopy}
              disabled={busy !== null}
              aria-label="이미지를 클립보드에 복사"
              className="rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs font-semibold text-zinc-200 transition hover:bg-white/[0.08] hover:text-white disabled:opacity-50"
            >
              {busy === "copy" ? "복사 중…" : "📋 복사"}
            </button>
            <button
              onClick={handleDownload}
              disabled={busy !== null}
              aria-label="PNG 이미지로 다운로드"
              className="rounded-lg bg-gradient-to-r from-indigo-500 to-fuchsia-500 px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-indigo-500/30 transition hover:brightness-110 active:scale-[0.98] disabled:opacity-50"
            >
              {busy === "png" ? "생성 중…" : "⬇ PNG 저장"}
            </button>
          </div>
        </div>
      </header>

      {/* 본문 */}
      <main className="mx-auto grid w-full max-w-[1400px] flex-1 grid-cols-1 gap-5 px-5 py-6 lg:grid-cols-[340px_1fr]">
        {/* 좌측 컨트롤 패널 */}
        <aside className="snip-fade flex flex-col gap-4 lg:max-h-[calc(100vh-120px)] lg:overflow-y-auto lg:pr-1">
          {/* 코드 입력 */}
          <Section title="코드" emoji="✏️">
            <textarea
              value={state.code}
              onChange={(e) => patch("code", e.target.value)}
              spellCheck={false}
              aria-label="코드 입력"
              placeholder="여기에 코드를 붙여넣어 보세요…"
              className="snip-code h-44 w-full resize-y rounded-xl border border-white/10 bg-black/30 p-3 text-[12.5px] leading-relaxed text-zinc-200 outline-none transition placeholder:text-zinc-600 focus:border-indigo-400/60 focus:ring-2 focus:ring-indigo-500/20"
            />
            <div className="mt-2 grid grid-cols-2 gap-2">
              <Field label="언어">
                <select
                  value={state.language}
                  onChange={(e) => patch("language", e.target.value)}
                  aria-label="언어 선택"
                  className="w-full rounded-lg border border-white/10 bg-black/30 px-2.5 py-2 text-[12.5px] text-zinc-200 outline-none transition focus:border-indigo-400/60"
                >
                  {LANGUAGES.map((l) => (
                    <option
                      key={l.value}
                      value={l.value}
                      className="bg-zinc-900"
                    >
                      {l.label}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="파일명">
                <input
                  value={state.filename}
                  onChange={(e) => patch("filename", e.target.value)}
                  aria-label="파일명"
                  placeholder="untitled"
                  className="w-full rounded-lg border border-white/10 bg-black/30 px-2.5 py-2 text-[12.5px] text-zinc-200 outline-none transition placeholder:text-zinc-600 focus:border-indigo-400/60"
                />
              </Field>
            </div>
          </Section>

          {/* 배경 */}
          <Section title="배경 그라데이션" emoji="🎨">
            <div className="grid grid-cols-4 gap-2">
              {GRADIENTS.map((g) => {
                const active = g.id === state.gradientId;
                return (
                  <button
                    key={g.id}
                    onClick={() => patch("gradientId", g.id)}
                    title={g.name}
                    aria-label={`${g.name} 배경`}
                    aria-pressed={active}
                    style={{ background: g.css }}
                    className={`group relative aspect-square rounded-lg ring-offset-2 ring-offset-[#0b0d12] transition ${
                      active
                        ? "scale-105 ring-2 ring-white"
                        : "ring-1 ring-white/10 hover:scale-105"
                    }`}
                  >
                    {active && (
                      <span className="absolute inset-0 flex items-center justify-center text-sm text-white drop-shadow">
                        ✓
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </Section>

          {/* 레이아웃 슬라이더 */}
          <Section title="레이아웃" emoji="📐">
            <Slider
              label="여백 (패딩)"
              value={state.padding}
              min={0}
              max={140}
              suffix="px"
              onChange={(v) => patch("padding", v)}
            />
            <Slider
              label="폰트 크기"
              value={state.fontSize}
              min={10}
              max={26}
              suffix="px"
              onChange={(v) => patch("fontSize", v)}
            />
          </Section>

          {/* 스타일 토글 */}
          <Section title="스타일" emoji="✨">
            <div className="flex flex-col gap-1">
              <Toggle
                label="둥근 모서리"
                checked={state.rounded}
                onChange={(v) => patch("rounded", v)}
              />
              <Toggle
                label="그림자"
                checked={state.shadow}
                onChange={(v) => patch("shadow", v)}
              />
              <Toggle
                label="줄번호"
                checked={state.showLineNumbers}
                onChange={(v) => patch("showLineNumbers", v)}
              />
            </div>
            <Field label="코드 테마" className="mt-3">
              <div className="grid grid-cols-2 gap-2">
                {(["dark", "light"] as CodeTheme[]).map((t) => {
                  const active = state.codeTheme === t;
                  return (
                    <button
                      key={t}
                      onClick={() => patch("codeTheme", t)}
                      aria-pressed={active}
                      className={`rounded-lg border px-3 py-2 text-xs font-medium transition ${
                        active
                          ? "border-indigo-400/70 bg-indigo-500/15 text-white"
                          : "border-white/10 bg-black/20 text-zinc-400 hover:text-zinc-200"
                      }`}
                    >
                      {t === "dark" ? "🌙 다크" : "☀️ 라이트"}
                    </button>
                  );
                })}
              </div>
            </Field>
          </Section>

          {/* 모바일 액션 (헤더 버튼이 숨겨질 때) */}
          <div className="flex gap-2 sm:hidden">
            <button
              onClick={handleCopy}
              disabled={busy !== null}
              className="flex-1 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2.5 text-sm font-semibold text-zinc-100 disabled:opacity-50"
            >
              {busy === "copy" ? "복사 중…" : "📋 복사"}
            </button>
            <button
              onClick={handleDownload}
              disabled={busy !== null}
              className="flex-1 rounded-lg bg-gradient-to-r from-indigo-500 to-fuchsia-500 px-3 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
            >
              {busy === "png" ? "생성 중…" : "⬇ PNG"}
            </button>
          </div>
        </aside>

        {/* 우측 프리뷰 */}
        <section className="snip-fade flex min-w-0 flex-col">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-zinc-500">
              미리보기
            </span>
            <span className="text-[11px] text-zinc-600">
              2x 고해상도로 내보내요
            </span>
          </div>
          <div className="flex flex-1 items-center justify-center overflow-auto rounded-2xl border border-white/5 bg-[radial-gradient(circle_at_30%_20%,#16181f,transparent_60%),radial-gradient(circle_at_80%_80%,#14161d,transparent_55%)] p-4 md:p-8">
            <div className="origin-center">
              <SnippetCard
                ref={cardRef}
                code={state.code}
                language={state.language}
                filename={state.filename}
                background={gradient.css}
                padding={state.padding}
                fontSize={state.fontSize}
                rounded={state.rounded}
                shadow={state.shadow}
                showLineNumbers={state.showLineNumbers}
                codeTheme={state.codeTheme}
              />
            </div>
          </div>
        </section>
      </main>

      {/* 토스트 */}
      <div className="pointer-events-none fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 flex-col items-center gap-2">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`snip-fade pointer-events-auto rounded-full px-4 py-2 text-sm font-medium shadow-lg backdrop-blur ${
              t.tone === "ok"
                ? "bg-emerald-500/90 text-white"
                : "bg-rose-500/90 text-white"
            }`}
          >
            {t.message}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── 작은 UI 헬퍼 컴포넌트들 ───────────────────────── */

function Section({
  title,
  emoji,
  children,
}: {
  title: string;
  emoji: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-4">
      <h2 className="mb-3 flex items-center gap-2 text-[13px] font-semibold text-zinc-200">
        <span className="text-sm">{emoji}</span>
        {title}
      </h2>
      {children}
    </div>
  );
}

function Field({
  label,
  children,
  className = "",
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-[11px] font-medium text-zinc-500">
        {label}
      </span>
      {children}
    </label>
  );
}

function Slider({
  label,
  value,
  min,
  max,
  suffix,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  suffix?: string;
  onChange: (v: number) => void;
}) {
  return (
    <div className="mb-4 last:mb-0">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-[11px] font-medium text-zinc-500">{label}</span>
        <span className="rounded-md bg-black/30 px-2 py-0.5 text-[11px] font-semibold tabular-nums text-zinc-300">
          {value}
          {suffix}
        </span>
      </div>
      <input
        type="range"
        className="snip-range"
        min={min}
        max={max}
        value={value}
        aria-label={label}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </div>
  );
}

function Toggle({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className="flex items-center justify-between rounded-lg px-1 py-2 text-left transition hover:bg-white/[0.03]"
    >
      <span className="text-[13px] text-zinc-300">{label}</span>
      <span
        className={`relative inline-flex h-5 w-9 items-center rounded-full transition ${
          checked ? "bg-indigo-500" : "bg-zinc-700"
        }`}
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition ${
            checked ? "translate-x-[18px]" : "translate-x-[2px]"
          }`}
        />
      </span>
    </button>
  );
}
