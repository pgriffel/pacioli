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

import type { DimNum } from "uom-ts";
import { SIUnit } from "uom-ts";
import { parseDimNum as uomParseDimNum } from "uom-ts";
import { PacioliMatrix } from "./values/matrix";
import { MatrixShape } from "./values/matrix-shape";
import { PacioliFunction } from "./values/function";
import type { PacioliValue } from "./values/pacioli-value";
import { boxRawValue } from "./values/pacioli-value";
import { defaultContext, fetchUnit, fetchValue } from "./cache";
import { PacioliTuple } from "./values/tuple";
import { PacioliList } from "./values/list";
// import type BigNumber from "bignumber.js";
import { PacioliString } from "./values/string";
import { initialNumbers } from "./internals";

// -----------------------------------------------------------------------------
// External API.
// -----------------------------------------------------------------------------

export function value(module: string, name: string): PacioliValue {
  return boxRawValue(fetchValue(module, name));
}

// Just a synonym for value
export function fun(module: string, name: string): PacioliFunction {
  const box = boxRawValue(fetchValue(module, name));

  if (box instanceof PacioliFunction) {
    return box;
  } else {
    throw new Error(
      `Expected a PacioliFunction when creating fun ${module}_${name} but got a '${box.kind}'`,
    );
  }
}

export function convertUnit(
  matrix: PacioliMatrix,
  unit: SIUnit,
): PacioliMatrix {
  return matrix.convertUnit(unit, defaultContext.unitContext);
}

export function conversionFactor(from: SIUnit, to: SIUnit): BigNumber {
  return defaultContext.unitContext.conversionFactor(from, to);
}

export function unit(name: string): SIUnit {
  const parts = name.split(":");

  const prefix = parts.length === 2 ? parts[0] : "";
  const base = parts.length === 2 ? parts[1] : name;

  return fetchUnit(prefix, base);
}

export function num(
  num: string | number,
  unit: SIUnit = SIUnit.ONE,
): PacioliMatrix {
  const shape = MatrixShape.scalar(unit);
  const numbers = initialNumbers(
    [[0, 0, typeof num === "string" ? Number.parseFloat(num) : num]],
    shape,
  );
  return new PacioliMatrix(shape, numbers);
}

export function parseUnit(input: string): SIUnit {
  return uomParseDimNum(
    input,
    (x) => fetchUnit("", x),
    (x, y) => fetchUnit(x, y),
  ).unit;
}

export function stringifyUnit(unit: SIUnit): string {
  return unit.fold(
    (base, power) =>
      power === 1 ? base.name : `${base.name}^${power.toString()}`,
    (x, y) => x + "*" + y,
    "",
  );
}

export function parseDimNum(input: string): DimNum {
  return uomParseDimNum(
    input,
    (x) => fetchUnit("", x),
    (x, y) => fetchUnit(x, y),
  );
}

export function tuple(array: PacioliValue[]): PacioliValue {
  return new PacioliTuple(array);
}

export function list(array: PacioliValue[]): PacioliValue {
  if (array.length === 0) {
    throw new Error("Cannot make empty list (yet)");
  }

  return new PacioliList(array);
}

export function string(value: string): PacioliString {
  return new PacioliString(value);
}
