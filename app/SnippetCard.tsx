"use client";

import { forwardRef } from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import {
  oneDark,
  oneLight,
} from "react-syntax-highlighter/dist/esm/styles/prism";
import type { CodeTheme } from "./presets";

export type SnippetCardProps = {
  code: string;
  language: string;
  filename: string;
  background: string;
  padding: number;
  fontSize: number;
  rounded: boolean;
  shadow: boolean;
  showLineNumbers: boolean;
  codeTheme: CodeTheme;
};

/**
 * 캡처 대상 카드. forwardRef 로 html-to-image 가 이 DOM 을 PNG 로 변환한다.
 */
const SnippetCard = forwardRef<HTMLDivElement, SnippetCardProps>(
  function SnippetCard(
    {
      code,
      language,
      filename,
      background,
      padding,
      fontSize,
      rounded,
      shadow,
      showLineNumbers,
      codeTheme,
    },
    ref
  ) {
    const isDark = codeTheme === "dark";
    const style = isDark ? oneDark : oneLight;
    const windowBg = isDark ? "#282c34" : "#fafafa";
    const headerBorder = isDark
      ? "rgba(255,255,255,0.07)"
      : "rgba(0,0,0,0.07)";
    const titleColor = isDark ? "rgba(255,255,255,0.55)" : "rgba(0,0,0,0.45)";

    return (
      <div
        ref={ref}
        style={{
          background,
          padding: `${padding}px`,
          display: "inline-block",
          maxWidth: "100%",
        }}
      >
        {/* 맥OS 윈도우 카드 */}
        <div
          style={{
            background: windowBg,
            borderRadius: rounded ? 14 : 4,
            overflow: "hidden",
            boxShadow: shadow
              ? "0 24px 60px -12px rgba(0,0,0,0.45), 0 8px 20px -8px rgba(0,0,0,0.35)"
              : "none",
            border: `1px solid ${headerBorder}`,
            minWidth: 360,
          }}
        >
          {/* 타이틀 바 */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "13px 16px",
              borderBottom: `1px solid ${headerBorder}`,
            }}
          >
            <span
              style={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                background: "#ff5f56",
                display: "inline-block",
              }}
            />
            <span
              style={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                background: "#ffbd2e",
                display: "inline-block",
              }}
            />
            <span
              style={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                background: "#27c93f",
                display: "inline-block",
              }}
            />
            <span
              className="snip-code"
              style={{
                marginLeft: 10,
                fontSize: 12.5,
                color: titleColor,
                letterSpacing: 0.2,
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {filename || "untitled"}
            </span>
          </div>

          {/* 코드 본문 */}
          <div className="snip-code" style={{ background: windowBg }}>
            <SyntaxHighlighter
              language={language}
              style={style}
              showLineNumbers={showLineNumbers}
              wrapLongLines={false}
              customStyle={{
                margin: 0,
                padding: "20px 22px",
                background: "transparent",
                fontSize: `${fontSize}px`,
                lineHeight: 1.6,
              }}
              codeTagProps={{
                style: {
                  fontSize: `${fontSize}px`,
                  fontFamily: "var(--font-mono)",
                },
              }}
              lineNumberStyle={{
                minWidth: "2.4em",
                paddingRight: "1.1em",
                opacity: 0.4,
                userSelect: "none",
              }}
            >
              {code || "// 코드를 입력해 보세요"}
            </SyntaxHighlighter>
          </div>
        </div>
      </div>
    );
  }
);

export default SnippetCard;
