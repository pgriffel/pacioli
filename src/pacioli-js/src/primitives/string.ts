/**
 * Copyright 2026 Paul Griffioen
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in
 * all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */

import { dimlessScalar } from "../internals";
import { PacioliError } from "../pacioli-error";
import { NR_DECIMALS } from "../primitives/system";
import type { RawMatrix } from "../raw-values/raw-matrix";
import { getNumber } from "../raw-values/raw-matrix";
import type { RawList, RawString, RawValue } from "../raw-values/raw-value";
import {
  rawValueLabel,
  stringifyRawValue,
  tagList,
} from "../raw-values/raw-value";

export function _base_string_unit2string(unit: RawMatrix): RawString {
  const shape = unit.shape;

  if (shape === undefined) {
    // return "1";
    throw new Error(
      "No unit info available in unit2string. It must be called with a unit literal (e.g. unit2string(|metre|)",
    );
  }

  const rowOrder = shape.rowOrder();
  const columnOrder = shape.columnOrder();

  if (rowOrder === 0 && columnOrder === 0) {
    return shape.unitAt(0, 0).toText();
  } else {
    throw new PacioliError(
      "unit2string is only implemented for scalars, not for vectors and matrices",
    );
  }
}

export function _base_string_compare_string(
  x: RawString,
  y: RawString,
): RawMatrix {
  return dimlessScalar(x.localeCompare(y));
}

export function _base_string_concatenate(
  x: RawString,
  y: RawString,
): RawString {
  return x + y;
}

export function _base_string_split_string(x: RawString, y: RawString): RawList {
  return tagList(x.split(y));
}

export function _base_string_char_at(
  str: RawString,
  pos: RawMatrix,
): RawString {
  const n = str.length;

  if (n === 0) {
    throw new Error("char_at called on empty string");
  }

  const s = getNumber(pos, 0, 0) % n;

  return str.charAt(s < 0 ? s + n : s);
}

export function _base_string_string_length(x: RawString): RawMatrix {
  return dimlessScalar(x.length);
}

export function _base_string_pad(
  left: RawString,
  right: RawString,
  n: RawMatrix,
  sub: RawString,
): RawString {
  return (
    left + right.padStart(Math.max(0, getNumber(n, 0, 0) - left.length), sub)
  );
}

export function _base_string_trim(x: RawString): RawString {
  return x.trim();
}

export function _base_string_parse_num(x: RawString): RawMatrix {
  return dimlessScalar(Number(x));
}

/**
 * Format in pacioli-js is not really supported. It only works for dimensionless
 * scalars. No unit information is available, so all units are dropped from the
 * output. Matrices are not supported (yet).
 *
 * The format function is implemented for debugging and testing purposes. Regular
 * output in the browser is via the boxed pacioli-js api and the DOM.
 *
 * @param formatter
 * @param args
 * @returns
 */
export function _base_string_format(formatter: RawValue, ...args: RawValue[]) {
  if (typeof formatter !== "string") {
    throw new Error(
      `Illegal format string. The first argument to format must be a string. Found: \n\n${rawValueLabel(
        formatter,
      )}`,
    );
  }

  const formatString: string = formatter;

  let out = "";
  let argumentIndex = 0;

  const n = formatString.length;
  let i = 0;

  while (i < n) {
    const char = formatString[i];

    if (char === "%") {
      if (i + 1 === n) {
        throw new Error(
          `unfinished format directive at end of format string ${formatString}`,
        );
      }

      const secondChar = formatString[i + 1];

      switch (secondChar) {
        case "%": {
          out += "%";
          i += 2;

          break;
        }
        case "s": {
          // TODO: stringifyRawValue gebruiken!
          out += stringifyRawValue(args[argumentIndex++]);
          i += 2;

          // const debugHack = false;

          // const arg = args[argumentIndex++];
          // const mat = arg as RawMatrix;
          // if (debugHack && mat.kind === "matrix") {
          //   out += `mat(${mat.nrRows}, ${mat.nrColumns}) ${mat.join(" + ")} ${
          //     mat.storage
          //   }`;
          // }
          // if (typeof arg === "object" && arg.kind === "coordinates") {
          //   out += arg.position;
          // } else {
          //   out += arg.toString(); // TODO fix this
          // }
          // i += 2;

          break;
        }
        case "n": {
          out += "\n";
          i += 2;

          break;
        }
        default: {
          const regex = /^%([0-9]*)d/;

          const match = regex.exec(formatString.slice(i));

          if (match !== null && match[0].length > 0) {
            let size: number | null;
            try {
              size = match[1] === "" ? null : Number.parseInt(match[1]);
            } catch {
              size = null;
            }

            const mat = args[argumentIndex++]; // as RawMatrix;

            if (typeof mat !== "object" || mat.kind !== "matrix") {
              throw new Error("Expected matrix for %d format argument");
            }

            // TODO: make dimensionless output for mat.
            const txt = getNumber(mat, 0, 0).toFixed(0);

            out += size === null ? txt : txt.padStart(size, " ");
            i += match[0].length;
          } else {
            // Use a non-capturing group (?: ... ) to match the optional decimal part and
            // use a capturing group ( ... ) inside the non-capturing group to get the
            // part we want (the number after the dot)
            const regex = /^%([0-9]*)?(?:[.]([0-9]*))?([e|f])/;

            const match = regex.exec(formatString.slice(i));

            if (match !== null && match[0].length > 0) {
              let nrDecs: number;
              try {
                nrDecs =
                  match[2] === undefined
                    ? NR_DECIMALS
                    : Number.parseInt(match[2]);
              } catch {
                nrDecs = NR_DECIMALS;
              }

              let size: number | null;
              try {
                size =
                  match[1] === undefined ? null : Number.parseInt(match[1]);
              } catch {
                size = null;
              }

              const kind = match[3] as "e" | "f";

              const mat = args[argumentIndex++];

              if (typeof mat !== "object") {
                throw new Error("Expected matrix for %d format argument");
              }

              if (mat.kind === "matrix") {
                if (mat.nrRows === 1 && mat.nrColumns === 1) {
                  const value = getNumber(mat, 0, 0).toFixed(nrDecs);
                  const unit = mat.shape.unitAt(0, 0).toText();
                  const txt = unit === "1" ? value : value + " " + unit;
                  out += size === null ? txt : txt.padStart(size, " ");
                } else {
                  // // FIXME: replace this quick and dirty solution with proper matrix formatting
                  // const rowList = DOM(mat, { decimals: nrDecs }).textContent;
                  // if (rowList === null) {
                  //   out += "Could not format matrix";
                  // } else {
                  //   out += rowList;
                  // }
                  out += stringifyRawValue(mat);
                }
                // } else if (mat.kind === "bignum") {
                //   const txt = mat.value.toFormat(nrDecs);
                //   out += size === null ? txt : txt.padStart(size, " ");
              } else if (mat.kind === "custom") {
                const txt = mat.format(kind, nrDecs);
                out += size === null ? txt : txt.padStart(size, " ");
              } else {
                throw new Error(
                  "Expected a matrix or a bignum for %f or %e argument",
                );
              }

              i += match[0].length;
            } else {
              out += char;
              i++;
            }
          }
        }
      }
    } else {
      out += char;
      i++;
    }
  }

  return out;
}
