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
import type { RawSet, RawValue, RawFunction } from "../raw-values/raw-value";
import { tagSet } from "../raw-values/raw-value";

export function _base_set_empty_set(): RawSet {
  return tagSet([]);
}

export function _base_set_set_size(x: RawSet): RawMatrix {
  return dimlessScalar(x.items.length);
}

export function _base_set_loop_set(
  init: RawValue,
  fun: RawFunction,
  set: RawSet,
): RawValue {
  let accu: RawValue = init;
  for (const element of set.items) {
    accu = fun.apply(fun, [accu, element]);
  }
  return accu;
}
