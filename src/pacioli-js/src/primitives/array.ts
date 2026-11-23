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
import type { RawMatrix } from "../raw-values/raw-matrix";
import { getNumber } from "../raw-values/raw-matrix";
import type { RawArray, RawValue } from "../raw-values/raw-value";
import { tagArray } from "../raw-values/raw-value";
import type { PacioliVoid } from "../values/void";
import { VOID } from "../values/void";

export function _base_array_make_array(n: RawMatrix): RawArray {
  return tagArray(Array.from({ length: getNumber(n, 0, 0) }));
}

export function _base_array_array_get(arr: RawArray, pos: RawMatrix): RawValue {
  return arr.items[getNumber(pos, 0, 0)];
}

export function _base_array_array_put(
  arr: RawArray,
  pos: RawMatrix,
  val: RawValue,
): PacioliVoid {
  arr.items[getNumber(pos, 0, 0)] = val;
  return VOID;
}

export function _base_array_array_size(arr: RawArray): RawMatrix {
  return dimlessScalar(arr.items.length);
}
