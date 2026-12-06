import React, { useState, useRef, useId } from "react";
import type { KeyboardEvent } from "react";
import clsx from "../../utils/clsx";
import { X } from "lucide-react";

export interface TagInputTag {
  id: string;
  label: string;
}

export interface TagInputProps {
  value?: TagInputTag[];
  onChange?: (tags: TagInputTag[]) => void;
  placeholder?: string;
  label?: string;
  description?: string;
  disabled?: boolean;
  maxTags?: number;
  allowDuplicates?: boolean;
  error?: boolean;
  errorMessage?: string;
  separator?: string | string[];
  className?: string;
  id?: string;
}

export const TagInput: React.FC<TagInputProps> = ({
  value: controlledTags,
  onChange,
  placeholder = "Add tag…",
  label,
  description,
  disabled = false,
  maxTags,
  allowDuplicates = false,
  error = false,
  errorMessage,
  separator = [",", "Enter"],
  className = "",
  id: propId,
}) => {
  const generatedId = useId();
  const id = propId ?? generatedId;
  const inputRef = useRef<HTMLInputElement>(null);
  const descriptionId = description ? `${id}-description` : undefined;
  const errorId = `${id}-error`;

  const [internalTags, setInternalTags] = useState<TagInputTag[]>([]);
  const isControlled = controlledTags !== undefined;
  const tags = isControlled ? controlledTags! : internalTags;

  const [inputValue, setInputValue] = useState("");
  const [focused, setFocused] = useState(false);

  const separators = Array.isArray(separator) ? separator : [separator];

  const setTags = (next: TagInputTag[]) => {
    if (!isControlled) {
      setInternalTags(next);
    }

    onChange?.(next);
  };

  const addTag = (raw: string) => {
    const label = raw.trim();

    if (!label) {
      return;
    }

    if (maxTags && tags.length >= maxTags) {
      return;
    }

    if (!allowDuplicates && tags.some((t) => t.label.toLowerCase() === label.toLowerCase())) {
      setInputValue("");
      return;
    }

    setTags([...tags, { id: Math.random().toString(36).slice(2), label }]);
    setInputValue("");
  };

  const removeTag = (tagId: string) => {
    setTags(tags.filter((t) => t.id !== tagId));
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (separators.includes(e.key)) {
      e.preventDefault();
      addTag(inputValue);
      return;
    }

    if (e.key === "Backspace" && !inputValue && tags.length > 0) {
      removeTag(tags[tags.length - 1].id);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    const commaSeps = separators.filter((s) => s !== "Enter");

    for (const sep of commaSeps) {
      if (val.endsWith(sep)) {
        addTag(val.slice(0, -sep.length));
        return;
      }
    }

    setInputValue(val);
  };

  const atMax = !!maxTags && tags.length >= maxTags;

  return (
    <div className={clsx("w-full", className)}>
      {label && (
        <label htmlFor={id} className="mb-1.5 block text-[13px] font-medium text-fg-soft">
          {label}
        </label>
      )}
      {description && (
        <p id={descriptionId} className="mb-1.5 text-xs text-fg-muted">
          {description}
        </p>
      )}

      <div
        onClick={() => inputRef.current?.focus()}
        className={clsx(
          "flex flex-wrap items-center gap-1.5 min-h-[40px] w-full cursor-text",
          "rounded-xl border px-2 py-1.5 shadow-highlight ui-interactive",
          error
            ? "border-danger/40 ring-4 ring-danger/10"
            : focused
              ? "border-line-strong bg-elevated ring-4 ring-overlay/[0.04]"
              : "border-line hover:border-line-strong",
          "bg-inset",
          disabled && "opacity-50 cursor-not-allowed",
        )}
      >
        {tags.map((tag) => (
          <span
            key={tag.id}
            className="ui-active inline-flex h-6 items-center gap-1 rounded-md pl-2 pr-1 text-xs"
          >
            {tag.label}
            {!disabled && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  removeTag(tag.id);
                }}
                aria-label={`Remove ${tag.label}`}
                className="rounded p-0.5 text-fg-subtle transition-colors hover:bg-overlay/10 hover:text-fg"
              >
                <X className="h-3 w-3" />
              </button>
            )}
          </span>
        ))}

        <input
          ref={inputRef}
          id={id}
          type="text"
          value={inputValue}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          onFocus={() => setFocused(true)}
          onBlur={() => {
            setFocused(false);
            addTag(inputValue);
          }}
          disabled={disabled}
          readOnly={atMax}
          aria-invalid={error || undefined}
          aria-describedby={
            [descriptionId, error && errorMessage ? errorId : undefined]
              .filter(Boolean)
              .join(" ") || undefined
          }
          placeholder={tags.length === 0 ? placeholder : ""}
          className="flex-1 min-w-[80px] bg-transparent text-sm text-fg placeholder:text-fg-subtle outline-none"
        />
      </div>

      <div className="mt-1 flex items-center justify-between">
        {error && errorMessage ? (
          <p id={errorId} role="alert" className="text-xs text-danger">
            {errorMessage}
          </p>
        ) : (
          <span />
        )}
        {maxTags && (
          <span
            aria-live="polite"
            className={clsx("ui-meta", atMax ? "text-danger" : "text-fg-subtle")}
          >
            {tags.length}/{maxTags}
          </span>
        )}
      </div>
    </div>
  );
};

export default TagInput;
