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
        "group/code flex flex-col overflow-hidden rounded-2xl border border-line bg-inset shadow-highlight transition-colors hover:border-line-strong/70",
        className,
      )}
    >
      <header className="relative z-20 flex h-10 shrink-0 items-center justify-between gap-3 border-b border-line bg-surface/70 px-3.5 backdrop-blur-md">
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

      <div className="min-h-0 flex-1 overflow-auto">
        <div className="flex w-max min-w-full items-stretch">
          {showLineNumbers && (
            <div
              aria-hidden="true"
              className="sticky left-0 z-10 min-w-[3.25rem] shrink-0 select-none border-r border-line bg-inset py-3.5 pl-4 pr-4 text-right font-mono text-[12px] leading-6 tabular-nums text-fg-muted"
            >
              {lines.map((_, lineIndex) => (
                <div key={lineIndex}>{lineIndex + 1}</div>
              ))}
            </div>
          )}

          <pre className="nb-code shrink-0 px-4 py-3.5 font-mono text-[13px] leading-6 text-fg-soft">
            <code className="block w-max min-w-full">
              {lines.map((line, lineIndex) => (
                <span
                  key={lineIndex}
                  className="-mx-2 flex min-h-6 min-w-max rounded-md px-2 transition-colors duration-100 hover:bg-overlay/[0.03]"
                >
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
        </div>
      </div>
    </section>
  );
};

export default CodeSnippet;
