export const UNICODE_INPUTS = {
  tr: "ᵀ",
  reci: "ᴿ",
  diminv: "ᴰ",
  leq: "≤",
  geq: "≥",
  norm: "‖‖",
  approx: "≈",
  in: "∈",
  and: "∧",
  or: "∨",
  imp: "→",
  gets: "←",
  iff: "↔",
  smul: "•",
  times: "×",
  cdot: "⋅",
} as const;

export type UnicodeInputMatch = {
  start: number;
  end: number;
  text: string;
  cursorOffset: number;
};

export type UnicodeInputPrefix = {
  start: number;
  prefix: string;
};

export function findUnicodeInputPrefix(
  text: string,
  offset: number,
): UnicodeInputPrefix | undefined {
  const match = /\\([a-z]*)$/.exec(text.slice(0, offset));
  if (!match) {
    return undefined;
  }

  const start = offset - match[0].length;
  if (!isCodePosition(text, start)) {
    return undefined;
  }

  return { start, prefix: match[1] };
}

export function findUnicodeInput(
  text: string,
  offset: number,
): UnicodeInputMatch | undefined {
  const prefix = findUnicodeInputPrefix(text, offset);
  if (!prefix || !Object.hasOwn(UNICODE_INPUTS, prefix.prefix)) {
    return undefined;
  }

  const shorthand = prefix.prefix as keyof typeof UNICODE_INPUTS;
  const symbol = UNICODE_INPUTS[shorthand];

  return {
    start: prefix.start,
    end: offset,
    text: symbol,
    cursorOffset: shorthand === "norm" ? 1 : symbol.length,
  };
}

function isCodePosition(text: string, offset: number): boolean {
  let inString = false;
  let inBlockComment = false;
  let inLineComment = false;

  for (let index = 0; index < offset; index += 1) {
    const current = text[index];
    const next = text[index + 1];

    if (inLineComment) {
      if (current === "\n" || current === "\r") {
        inLineComment = false;
      }
    } else if (inBlockComment) {
      if (current === "*" && next === "/") {
        inBlockComment = false;
        index += 1;
      }
    } else if (inString) {
      if (current === "\\") {
        index += 1;
      } else if (current === '"') {
        inString = false;
      }
    } else if (current === "#") {
      inLineComment = true;
    } else if (current === "/" && next === "*") {
      inBlockComment = true;
      index += 1;
    } else if (current === '"') {
      inString = true;
    }
  }

  return !inString && !inBlockComment && !inLineComment;
}
