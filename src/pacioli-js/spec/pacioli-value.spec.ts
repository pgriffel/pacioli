/**
 * Copyright 2027 Paul Griffioen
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

import { PacioliArray } from "../src/values/array.js";
import { PacioliBoole } from "../src/values/boole.js";
import { PacioliList } from "../src/values/list.js";
import { PacioliSet } from "../src/values/set.js";
import { boxRawValue, unboxPacioliValue } from "../src/values/pacioli-value.js";
import { PacioliString } from "../src/values/string.js";
import { PacioliTuple } from "../src/values/tuple.js";
import "jasmine";

describe("PacioliValue boxing and unboxing", () => {
  it("preserves nested iterable kinds and values", () => {
    const values = [
      new PacioliTuple([new PacioliString("tuple")]),
      new PacioliList([new PacioliString("list")]),
      new PacioliSet([new PacioliString("set")]),
      new PacioliArray([new PacioliBoole(true)]),
    ];

    for (const value of values) {
      const roundTrip = boxRawValue(unboxPacioliValue(value));

      expect(roundTrip.kind).toEqual(value.kind);
      expect(roundTrip).toEqual(value);
    }
  });
});
