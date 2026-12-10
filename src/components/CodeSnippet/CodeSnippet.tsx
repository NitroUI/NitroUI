import { Check, Copy, FileCode2, Terminal } from "lucide-react";
import React, { useEffect, useMemo, useState } from "react";
import clsx from "../../utils/clsx";
import type { CodeSnippetProps, ThemedToken, TokenResult } from "./CodeSnippet.types";

const CodeSnippet: React.FC<CodeSnippetProps> = ({
  code,
  language = "javascript",
  title,
  showLineNumbers = true,
  copyable = true,
  className = "",
}) => {
  const [tokens, setTokens] = useState<TokenResult | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  useEffect(() => {
    let cancelled = false;

    setTokens(null);

    import("shiki")
      .then(({ codeToTokens }) =>
        codeToTokens(code, {
          lang: language,
          themes: { light: "github-light", dark: "one-dark-pro" },
          defaultColor: false,
        }),
      )
      .then((result) => {
        if (!cancelled) {
          setTokens(result);
        }
      })
      .catch(() => undefined);

    return () => {
      cancelled = true;
    };
  }, [code, language]);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    window.setTimeout(() => {
      setCopied(false);
    }, 1500);
  };

  const plainLines = useMemo<ThemedToken[][]>(
    () => code.split("\n").map((content) => [{ content }]),
    [code],
  );
  const lines = tokens?.tokens ?? plainLines;
  const isShell = language === "bash" || language === "shell";

  return (
    <section
      className={clsx(
        "group/code overflow-hidden rounded-2xl border border-line bg-inset shadow-highlight transition-colors hover:border-line-strong/70",
        className,
      )}
    >
      <header className="sticky top-0 flex h-10 items-center justify-between gap-3 border-b border-line bg-surface/70 px-3.5 backdrop-blur-md">
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            aria-hidden="true"
            className="flex px-2 py-1 shrink-0 items-center justify-center rounded-md border border-line bg-inset text-fg-subtle"
          >
            {isShell ? <Terminal className="h-3.5 w-3.5" /> : <FileCode2 className="h-3.5 w-3.5" />}
          </span>
          <span className="rounded-md border border-line bg-inset px-2 py-1 text-[9px] uppercase tracking-wider text-fg-muted">
            {language}
          </span>
          {title && (
            <span className="truncate text-xs font-medium tracking-tight text-fg-soft">
              {title}
            </span>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-2.5">
          {lines.length > 1 && (
            <span className="hidden font-mono text-[11px] tabular-nums text-fg-muted sm:inline">
              {lines.length} lines
            </span>
          )}
          {copyable && (
            <button
              type="button"
              onClick={handleCopy}
              aria-label={copied ? "Copied" : "Copy code"}
              className={clsx(
                "inline-flex h-7 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium ui-interactive ui-press ui-focus",
                copied
                  ? "border-success/30 bg-success/10 text-success"
                  : "border-line bg-inset text-fg-muted shadow-highlight hover:border-line-strong hover:text-fg",
              )}
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          )}
        </div>
      </header>

      <pre className="nb-code min-w-0 overflow-x-auto px-4 py-3.5 [contain:inline-size] font-mono text-[13px] leading-6 text-fg-soft">
        <code>
          {lines.map((line, lineIndex) => (
            <span
              key={lineIndex}
              className="-mx-2 flex min-w-max rounded-md px-2 transition-colors duration-100 hover:bg-overlay/[0.03]"
            >
              {showLineNumbers && (
                <span
                  aria-hidden="true"
                  className="mr-4 w-7 shrink-0 select-none text-right font-mono text-[12px] tabular-nums text-fg-muted"
                >
                  {lineIndex + 1}
                </span>
              )}

              <span>
                {line.map((token, tokenIndex) => (
                  <span
                    key={tokenIndex}
                    style={{
                      ...(token.htmlStyle as React.CSSProperties),
                      fontStyle: (token.fontStyle ?? 0) & 1 ? "italic" : undefined,
                      fontWeight: (token.fontStyle ?? 0) & 2 ? 600 : undefined,
                    }}
                  >
                    {token.content}
                  </span>
                ))}
              </span>
            </span>
          ))}
        </code>
      </pre>
    </section>
  );
};

export default CodeSnippet;
