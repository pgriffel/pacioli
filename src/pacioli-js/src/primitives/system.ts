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

import numeric from "numeric";
import { getCOONumbers, getFullNumbers } from "../raw-values/numbers";
import type { RawMatrix } from "../raw-values/raw-matrix";
import { getNumber, set } from "../raw-values/raw-matrix";
import type {
  RawFunction,
  RawList,
  RawSet,
  RawString,
  RawValue,
} from "../raw-values/raw-value";
import { tagMatrix } from "../raw-values/raw-value";
import { dimlessScalar, zeroNumbers } from "../internals";
import { _base_base_equal } from "../primitives/base";
import { MatrixShape } from "../values/matrix-shape";
import { PacioliError } from "../pacioli-error";
import { PacioliMatrix } from "../values/matrix";
import type { PacioliVoid } from "../values/void";
import { VOID } from "../values/void";
import { SIUnit } from "uom-ts";

const DIMLESS_SCALAR = MatrixShape.scalar(SIUnit.ONE);

export let NR_DECIMALS = 2;

let PRECISION = 14;

export const compute__base_system__runtime_environment = function () {
  return "javascript";
};

export function _base_system__skip(): PacioliVoid {
  return VOID;
}

export function _base_system__add_mut(list: RawList, item: RawValue): RawList {
  list.items.push(item);
  return list;
}

export function _base_system__adjoin_mut(set: RawSet, item: RawValue): RawSet {
  for (const x of set.items) {
    if (_base_base_equal(x, item)) {
      return set;
    }
  }
  set.items.push(item);
  return set;
}

export function _base_system__asin(x: RawMatrix): RawMatrix {
  return tagMatrix(
    numeric.asin(getFullNumbers(x)),
    x.nrRows,
    x.nrColumns,
    "full",
    x.shape,
  );
}

export function _base_system__acos(x: RawMatrix): RawMatrix {
  return tagMatrix(
    numeric.acos(getFullNumbers(x)),
    x.nrRows,
    x.nrColumns,
    "full",
    x.shape,
  );
}

export function _base_system__atan(x: RawMatrix): RawMatrix {
  return tagMatrix(
    numeric.atan(getFullNumbers(x)),
    x.nrRows,
    x.nrColumns,
    "full",
    x.shape,
  );
}

export function _base_system__atan2(x: RawMatrix, y: RawMatrix): RawMatrix {
  return tagMatrix(
    numeric.atan2(getFullNumbers(x), getFullNumbers(y)),
    x.nrRows,
    x.nrColumns,
    "full",
    x.shape.dimensionless(),
  );
}

export function _base_system__mapnz(fun: RawFunction, x: RawMatrix): RawMatrix {
  const result = zeroNumbers(x.shape);
  const numbers = getCOONumbers(x);
  const rows = numbers[0];
  const columns = numbers[1];
  const values = numbers[2];

  for (const [i, row] of rows.entries()) {
    // Again the fun arg to fun.call. See apply
    set(
      result,
      row,
      columns[i],
      getNumber(
        fun.call(
          fun,
          tagMatrix([[values[i]]], 1, 1, "full", DIMLESS_SCALAR),
        ) as RawMatrix,
        0,
        0,
      ),
    );
  }
  return result;
}

export function _base_system__nr_decimals(): RawMatrix {
  return dimlessScalar(NR_DECIMALS);
}

export function _base_system__set_nr_decimals(num: RawMatrix): PacioliVoid {
  NR_DECIMALS = getNumber(num, 0, 0);
  return VOID;
}

export function _base_system__precision(): RawMatrix {
  return dimlessScalar(PRECISION);
}

export function _base_system__set_precision(num: RawMatrix): PacioliVoid {
  PRECISION = getNumber(num, 0, 0);
  return VOID;
}

export function _base_system__num2string(
  num: RawMatrix,
  decimals: RawMatrix,
  unit: RawMatrix,
): RawString {
  const shape = unit.shape;
  if (shape === undefined) {
    throw new PacioliError(
      "No unit info available in num2string. It must be called with a unit literal (e.g. mum2string(x, 3, |metre|)",
    );
  }
  const matrix = new PacioliMatrix(shape, num);
  return matrix.toDecimal(getNumber(decimals, 0, 0));
}

export function _base_system__system_time(): RawMatrix {
  return dimlessScalar(Date.now());
}
