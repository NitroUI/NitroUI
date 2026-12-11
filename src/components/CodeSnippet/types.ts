type CodeLanguage =
  | "tsx"
  | "typescript"
  | "jsx"
  | "javascript"
  | "css"
  | "html"
  | "json"
  | "bash"
  | "shell"
  | "markdown"
  | "rust"
  | "go"
  | "java"
  | "csharp"
  | "python";

interface CodeSnippetProps {
  code: string;
  language?: CodeLanguage;
  title?: string;
  showLineNumbers?: boolean;
  copyable?: boolean;
  className?: string;
}

interface ThemedToken {
  content: string;
  htmlStyle?: Record<string, string>;
  fontStyle?: number;
}

interface TokenResult {
  tokens: ThemedToken[][];
}

export type { CodeSnippetProps, CodeLanguage, ThemedToken, TokenResult };
