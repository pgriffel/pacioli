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
import { SIUnit } from "uom-ts";
import {
  dimlessScalar,
  initialNumbers,
  oneNumbers,
  zeroNumbers,
} from "../internals";
import type { NumericFullMatrix } from "../raw-values/numbers";
import {
  getCCSNumbers,
  getCOONumbers,
  getFullNumbers,
} from "../raw-values/numbers";
import type {
  RawBoole,
  RawList,
  RawTuple,
  RawValue,
} from "../raw-values/raw-value";
import { tagList, tagMatrix, tagTuple } from "../raw-values/raw-value";
import { SingularValueDecomposition } from "../linear-algebra/singular-value-decomposition";
import { CholeskyDecomposition } from "../linear-algebra/cholesky-decomposition";
import { QRDecomposition } from "../linear-algebra/qr-decomposition";
import { LUDecomposition } from "../linear-algebra/plu-decomposition";
import { EigenvalueDecomposition } from "../linear-algebra/eigenvalue-decomposition";
import type { RawMatrix } from "../raw-values/raw-matrix";
import {
  elementWiseNumbers,
  findNonZero,
  get,
  getNum,
  getNumber,
  set,
  unaryNumbers,
} from "../raw-values/raw-matrix";
import { MatrixShape, SIVector } from "../values/matrix-shape";
import { MatrixDimension } from "../values/matrix-dimension";
import type { PacioliCoordinates } from "../values/coordinates";

// See note in numbers.ts
const FLAG_USE_CCS: boolean = false;

const DIMLESS_SCALAR = MatrixShape.scalar(SIUnit.ONE);

export const ONE = SIUnit.ONE;

export const prefix = {
  yotta: { symbol: "Y", factor: Math.pow(10, 24) },
  zetta: { symbol: "Z", factor: Math.pow(10, 21) },
  exa: { symbol: "E", factor: Math.pow(10, 18) },
  peta: { symbol: "P", factor: Math.pow(10, 15) },
  tera: { symbol: "T", factor: Math.pow(10, 12) },
  giga: { symbol: "G", factor: Math.pow(10, 9) },
  mega: { symbol: "M", factor: Math.pow(10, 6) },
  kilo: { symbol: "k", factor: Math.pow(10, 3) },
  hecto: { symbol: "h", factor: Math.pow(10, 2) },
  deca: { symbol: "da", factor: Math.pow(10, 1) },
  deci: { symbol: "d", factor: Math.pow(10, -1) },
  centi: { symbol: "c", factor: Math.pow(10, -2) },
  milli: { symbol: "m", factor: Math.pow(10, -3) },
  micro: { symbol: "\u00B5", factor: Math.pow(10, -6) },
  nano: { symbol: "n", factor: Math.pow(10, -9) },
  pico: { symbol: "p", factor: Math.pow(10, -12) },
  femto: { symbol: "f", factor: Math.pow(10, -15) },
  atto: { symbol: "a", factor: Math.pow(10, -18) },
  zepto: { symbol: "z", factor: Math.pow(10, -21) },
  yocto: { symbol: "y", factor: Math.pow(10, -24) },
};

export function _base_matrix_is_zero(x: RawMatrix): RawBoole {
  const values = getCOONumbers(x)[2];
  for (const value of values) {
    if (value !== 0) return false;
  }
  return true;
}

export function _base_matrix_scalar_unit(x: RawMatrix): RawMatrix {
  return oneNumbers(1, 1, MatrixShape.scalar(x.shape.multiplier));
}

export function _base_matrix_magnitude(x: RawMatrix): RawMatrix {
  const coo = getCOONumbers(x);
  return tagMatrix(coo, x.nrRows, x.nrColumns, "COO", x.shape.dimensionless());
}

export function _base_matrix_row(
  x: RawMatrix,
  coord: PacioliCoordinates,
): RawMatrix {
  const row = coord.position;
  const shape = new MatrixShape(
    x.shape.multiplier,
    MatrixDimension.empty(),
    SIVector.ONE,
    x.shape.columnDimension,
    x.shape.columnUnit,
  );
  const matrix = zeroNumbers(1, x.nrColumns, shape);
  const numbers = getCOONumbers(x);
  const rows = numbers[0];
  const columns = numbers[1];
  const values = numbers[2];
  for (const [i, entry] of rows.entries()) {
    if (entry === row) {
      set(matrix, 0, columns[i], values[i]);
    }
  }
  return matrix;
}

export function _base_matrix_row_unit(x: RawMatrix): RawMatrix {
  return oneNumbers(x.nrRows, 1, x.shape.row());
}

export function _base_matrix_row_domain(matrix: RawMatrix): RawList {
  const n = matrix.nrRows;
  const domain = Array.from<PacioliCoordinates>({ length: n });
  for (let i = 0; i < n; i++) {
    domain[i] = matrix.shape.rowCoordinates(i);
  }
  return tagList(domain);
}

export function _base_matrix_index_less(
  x: PacioliCoordinates,
  y: PacioliCoordinates,
): RawBoole {
  return x.position < y.position;
}

export function _base_matrix_column(
  x: RawMatrix,
  coord: PacioliCoordinates,
): RawMatrix {
  // todo: reconsider this and the _base_matrix_row implementation
  return _base_matrix_transpose(
    _base_matrix_row(_base_matrix_transpose(x), coord),
  );
}

export function _base_matrix_column_domain(matrix: RawMatrix): RawList {
  const n = matrix.nrColumns;
  const domain = Array.from<RawValue>({ length: n });
  for (let i = 0; i < n; i++) {
    domain[i] = matrix.shape.columnCoordinates(i);
  }
  return tagList(domain);
}

export function _base_matrix_column_unit(x: RawMatrix): RawMatrix {
  return oneNumbers(x.nrColumns, 1, x.shape.column());
}

export function _base_matrix_get_num(
  matrix: RawMatrix,
  i: PacioliCoordinates,
  j: PacioliCoordinates,
): RawMatrix {
  return getNum(matrix, i.position, j.position);
}

export function _base_matrix_get(
  matrix: RawMatrix,
  i: PacioliCoordinates,
  j: PacioliCoordinates,
): RawMatrix {
  return get(matrix, i.position, j.position);
}

export function _base_matrix_make_matrix(tuples: {
  items: { items: [PacioliCoordinates, PacioliCoordinates, RawMatrix] }[];
}): RawMatrix {
  const first = tuples.items[0].items;

  const d1 = new MatrixDimension(first[0].indexSets);
  const d2 = new MatrixDimension(first[1].indexSets);
  const shape = new MatrixShape(
    first[2].shape.multiplier,
    d1,
    SIVector.ONE,
    d2,
    SIVector.ONE,
  );

  const numbers = zeroNumbers(first[0].size, first[1].size, shape);
  for (const tuple of tuples.items) {
    const tup = tuple.items;
    set(numbers, tup[0].position, tup[1].position, getNumber(tup[2], 0, 0));
  }

  return numbers;
}

export function _base_matrix_signum(x: RawMatrix): RawMatrix {
  return unaryNumbers(
    x,
    function (val: number) {
      return Math.sign(val);
    },
    x.shape.dimensionless(),
  );
}

export function _base_matrix_support(x: RawMatrix): RawMatrix {
  return unaryNumbers(
    x,
    function (_val: number) {
      return 1;
    },
    x.shape.dimensionless(),
  );
}

export function _base_matrix_positive_support(x: RawMatrix): RawMatrix {
  return unaryNumbers(
    x,
    function (val: number) {
      return 0 < val ? 1 : 0;
    },
    x.shape.dimensionless(),
  );
}

export function _base_matrix_negative_support(x: RawMatrix): RawMatrix {
  return unaryNumbers(
    x,
    function (val: number) {
      return val < 0 ? 1 : 0;
    },
    x.shape.dimensionless(),
  );
}

export function _base_matrix_top(cnt: RawMatrix, x: RawMatrix): RawMatrix {
  const n = getNumber(cnt, 0, 0);

  if (n === 0) {
    return zeroNumbers(x.nrRows, x.nrColumns, x.shape);
  }

  const matrix = zeroNumbers(x.nrRows, x.nrColumns, x.shape);

  const top = [];
  let count = 0;

  const numbers = getCOONumbers(x);
  const rows = numbers[0];
  const columns = numbers[1];
  const values = numbers[2];
  for (const [l, i] of rows.entries()) {
    const j = columns[l];
    const val = values[l]; //Pacioli.getNumber(x, i, j)
    if (count < n) {
      top[count] = [i, j, val];
      count += 1;
    } else {
      let worst = 0;
      for (let k = 1; k < count; k++) {
        if (top[k][2] < top[worst][2]) {
          worst = k;
        }
      }
      if (val > top[worst][2]) {
        top[worst] = [i, j, val];
      }
    }
  }
  for (let k = 0; k < count; k++) {
    set(matrix, top[k][0], top[k][1], top[k][2]);
  }

  return matrix;
}

export function _base_matrix_bottom(cnt: RawMatrix, x: RawMatrix): RawMatrix {
  const n = getNumber(cnt, 0, 0);

  if (n === 0) {
    return zeroNumbers(x.nrRows, x.nrColumns, x.shape);
  }

  const matrix = zeroNumbers(x.nrRows, x.nrColumns, x.shape);

  const bottom = [];
  let count = 0;

  const numbers = getCOONumbers(x);
  const rows = numbers[0];
  const columns = numbers[1];
  const values = numbers[2];
  for (const [l, i] of rows.entries()) {
    const j = columns[l];
    const val = values[l];
    if (count < n) {
      bottom[count] = [i, j, val];
      count += 1;
    } else {
      let best = 0;
      for (let k = 1; k < count; k++) {
        if (bottom[k][2] > bottom[best][2]) {
          best = k;
        }
      }
      if (val < bottom[best][2]) {
        bottom[best] = [i, j, val];
      }
    }
  }
  for (let k = 0; k < count; k++) {
    set(matrix, bottom[k][0], bottom[k][1], bottom[k][2]);
  }

  return matrix;
}

export function _base_matrix_left_identity(x: RawMatrix): RawMatrix {
  const numbers = zeroNumbers(x.nrRows, x.nrRows, x.shape.leftIdentity());
  for (let i = 0; i < x.nrRows; i++) {
    set(numbers, i, i, 1);
  }
  return numbers;
}

export function _base_matrix_right_identity(x: RawMatrix): RawMatrix {
  const numbers = zeroNumbers(
    x.nrColumns,
    x.nrColumns,
    x.shape.rightIdentity(),
  );
  for (let i = 0; i < x.nrColumns; i++) {
    set(numbers, i, i, 1);
  }
  return numbers;
}

export function _base_matrix_reciprocal(x: RawMatrix): RawMatrix {
  return unaryNumbers(
    x,
    function (val: number) {
      return val === 0 ? 0 : 1 / val;
    },
    x.shape.reciprocal(),
  );
}

export function _base_matrix_transpose(x: RawMatrix): RawMatrix {
  const result = zeroNumbers(x.nrColumns, x.nrRows, x.shape.transpose());
  const numbers = getCOONumbers(x);
  const rows = numbers[0];
  const columns = numbers[1];
  const values = numbers[2];
  for (const [i, row] of rows.entries()) {
    set(result, columns[i], row, values[i]);
  }
  return result;
}

export function _base_matrix_dim_inv(x: RawMatrix): RawMatrix {
  return _base_matrix_transpose(_base_matrix_reciprocal(x));
}

export function _base_matrix_dim_div(x: RawMatrix, y: RawMatrix): RawMatrix {
  return _base_matrix_mmult(x, _base_matrix_dim_inv(y));
}

export function _base_matrix_mmult(x: RawMatrix, y: RawMatrix): RawMatrix {
  // Currently the only function that uses CCS. The others have been disabled with
  // the === 13 hack. See note in numbers.ts
  return tagMatrix(
    numeric.dot(getFullNumbers(x), getFullNumbers(y)) as NumericFullMatrix,
    x.nrRows,
    y.nrColumns,
    "full",
    x.shape.dot(y.shape),
  );
  // return tagNumbers(
  //   ccsDot(getCCSNumbers(x), getCCSNumbers(y)),
  //   x.nrRows,
  //   y.nrColumns,
  //   "CCS"
  // );
}

export function _base_matrix_multiply(x: RawMatrix, y: RawMatrix): RawMatrix {
  // See note in numbers.ts
  if (FLAG_USE_CCS && x.storage === "CCS") {
    return tagMatrix(
      numeric.ccsmul(getCCSNumbers(x), getCCSNumbers(y)),
      x.nrRows,
      y.nrColumns,
      "CCS",
      x.shape,
    );
  } else {
    return elementWiseNumbers(
      x,
      y,
      function (a: number, b: number) {
        return a * b;
      },
      x.shape.mult(y.shape),
    );
  }
}

// Pacioli._base_matrix_kronecker = function (x,y) {
//     alert("is this used?")
//     const xm = x.length
//     const ym = y.length
//     const xn = x[0].length
//     const yn = y[0].length;
//     const m = xm * ym;
//     const n = xn * yn;
//     const matrix = new Array(m);
//     for (const xi = 0; xi < xm; xi++) {
//         for (const yi = 0; yi < ym; yi++) {
//             const row = new Array(n);
//             for (const xj = 0; xj < xn; xj++) {
//                 for (const yj = 0; yj < yn; yj++) {
//                     row[xj*yn + yj] = x[xi][xj] * y[yi][yj];
//                 }
//             }
//             matrix[xi*ym + yi] = row;
//         }
//     }
//     return matrix;
// }

export function _base_matrix_divide(x: RawMatrix, y: RawMatrix): RawMatrix {
  return elementWiseNumbers(
    x,
    y,
    function (a: number, b: number) {
      return b === 0 ? 0 : a / b;
    },
    x.shape.mult(y.shape.reciprocal()),
  );
}

export function _base_matrix_gcd(x: RawMatrix, y: RawMatrix): RawMatrix {
  return elementWiseNumbers(
    x,
    y,
    function (a: number, b: number) {
      if (a < 0) a = -a;
      if (b < 0) b = -b;
      if (b > a) {
        const temp = a;
        a = b;
        b = temp;
      }
      if (a === 0) return b;
      if (b === 0) return a;
      while (true) {
        a %= b;
        if (a === 0) return b;
        b %= a;
        if (b === 0) return a;
      }
    },
    x.shape,
  );
}

export function _base_matrix_sum(x: RawMatrix, y: RawMatrix): RawMatrix {
  // See note in numbers.ts
  if (FLAG_USE_CCS && x.storage === "CCS") {
    return tagMatrix(
      numeric.ccsadd(getCCSNumbers(x), getCCSNumbers(y)),
      x.nrRows,
      y.nrColumns,
      "CCS",
      x.shape,
    );
  } else {
    return elementWiseNumbers(
      x,
      y,
      function (a: number, b: number) {
        return a + b;
      },
      x.shape,
    );
  }
}

export function _base_matrix_minus(x: RawMatrix, y: RawMatrix): RawMatrix {
  //return Pacioli.elementWiseNumbers(x, y, function(a, b) { return a-b})
  // See note in numbers.ts
  if (FLAG_USE_CCS && x.storage === "CCS") {
    return tagMatrix(
      numeric.ccssub(getCCSNumbers(x), getCCSNumbers(y)),
      x.nrRows,
      y.nrColumns,
      "CCS",
      x.shape,
    );
  } else {
    return elementWiseNumbers(
      x,
      y,
      function (a: number, b: number) {
        return a - b;
      },
      x.shape,
    );
  }
}

export function _base_matrix_negative(x: RawMatrix): RawMatrix {
  return unaryNumbers(
    x,
    function (val: number) {
      return -val;
    },
    x.shape,
  );
}

export function _base_matrix_scale(x: RawMatrix, y: RawMatrix): RawMatrix {
  const factor = getNumber(x, 0, 0);
  return unaryNumbers(
    y,
    function (val: number): number {
      return factor * val;
    },
    y.shape.scale(x.shape),
  );
}

export function _base_matrix_rscale(x: RawMatrix, y: RawMatrix): RawMatrix {
  const factor = getNumber(y, 0, 0);
  return unaryNumbers(
    x,
    function (val: number): number {
      return factor * val;
    },
    x.shape.scale(y.shape),
  );
}

export function _base_matrix_scale_down(x: RawMatrix, y: RawMatrix): RawMatrix {
  return _base_matrix_scale(_base_matrix_reciprocal(y), x);
}

export function _base_matrix_total(x: RawMatrix): RawMatrix {
  const values = getCOONumbers(x)[2];
  let total = 0;
  for (const value of values) {
    total += value;
  }
  const result = zeroNumbers(1, 1, MatrixShape.scalar(x.shape.multiplier));
  set(result, 0, 0, total);
  return result;
}

export function _base_matrix_mod(x: RawMatrix, y: RawMatrix): RawMatrix {
  return elementWiseNumbers(
    x,
    y,
    function (a: number, b: number) {
      if (b === 0) {
        return a;
      } else {
        const rem = a % b;
        return rem < 0 ? rem + Math.abs(b) : rem;
      }
    },
    x.shape,
  );
}

export function _base_matrix_abs_min(x: RawMatrix, y: RawMatrix): RawMatrix {
  return elementWiseNumbers(
    x,
    y,
    function (a: number, b: number) {
      if (b === 0) {
        return a;
      } else {
        return a - b * Math.round(a / b);
      }
    },
    x.shape,
  );
}

export function _base_matrix_rem(x: RawMatrix, y: RawMatrix): RawMatrix {
  return elementWiseNumbers(
    x,
    y,
    function (a: number, b: number) {
      return b === 0 ? a : a % b;
    },
    x.shape,
  );
}

export function _base_matrix_div(x: RawMatrix, y: RawMatrix): RawMatrix {
  return elementWiseNumbers(
    x,
    y,
    function (a: number, b: number) {
      return b === 0 ? 0 : Math.trunc(a / b);
    },
    x.shape.mult(y.shape.reciprocal()),
  );
}

export function _base_matrix_max(x: RawMatrix, y: RawMatrix): RawMatrix {
  return tagMatrix(
    numeric.max(getFullNumbers(x), getFullNumbers(y)),
    x.nrRows,
    x.nrColumns,
    "full",
    x.shape,
  );
}

export function _base_matrix_min(x: RawMatrix, y: RawMatrix): RawMatrix {
  return tagMatrix(
    numeric.min(getFullNumbers(x), getFullNumbers(y)),
    x.nrRows,
    x.nrColumns,
    "full",
    x.shape,
  );
}

export function _base_matrix_sin(x: RawMatrix): RawMatrix {
  return tagMatrix(
    numeric.sin(getFullNumbers(x)),
    x.nrRows,
    x.nrColumns,
    "full",
    x.shape.dimensionless(),
  );
}

export function _base_matrix_cos(x: RawMatrix): RawMatrix {
  return tagMatrix(
    numeric.cos(getFullNumbers(x)),
    x.nrRows,
    x.nrColumns,
    "full",
    x.shape.dimensionless(),
  );
}

export function _base_matrix_tan(x: RawMatrix): RawMatrix {
  return tagMatrix(
    numeric.tan(getFullNumbers(x)),
    x.nrRows,
    x.nrColumns,
    "full",
    x.shape.dimensionless(),
  );
}

export function _base_matrix_floor(x: RawMatrix): RawMatrix {
  return unaryNumbers(
    x,
    function (val: number) {
      return Math.floor(val);
    },
    x.shape.dimensionless(),
  );
}

export function _base_matrix_ceiling(x: RawMatrix): RawMatrix {
  return unaryNumbers(
    x,
    function (val: number) {
      return Math.ceil(val);
    },
    x.shape.dimensionless(),
  );
}

export function _base_matrix_truncate(x: RawMatrix): RawMatrix {
  return unaryNumbers(
    x,
    function (val: number) {
      return Math.trunc(val);
    },
    x.shape.dimensionless(),
  );
}

export function _base_matrix_round(x: RawMatrix): RawMatrix {
  return unaryNumbers(
    x,
    function (val: number) {
      return Math.round(val);
    },
    x.shape.dimensionless(),
  );
}

export function _base_matrix_abs(x: RawMatrix): RawMatrix {
  return unaryNumbers(
    x,
    function (val: number) {
      return Math.abs(val);
    },
    x.shape,
  );
}

export function _base_matrix_mexpt(x: RawMatrix, y: RawMatrix): RawMatrix {
  const n = getNumber(y, 0, 0);
  if (n === 0) {
    return _base_matrix_left_identity(x);
  } else if (n === 1) {
    return x;
  } else if (n < 0) {
    return _base_matrix_mexpt(
      tagMatrix(
        numeric.inv(getFullNumbers(x)),
        x.nrColumns,
        x.nrRows,
        "full",
        x.shape,
      ),
      // _base_matrix_solve(x, _base_matrix_left_identity(x)),
      _base_matrix_negative(y),
    );
  } else {
    let result = x;
    for (let i = 1; i < n; i++) {
      result = _base_matrix_mmult(result, x);
    }
    return result;
  }
}

export function _base_matrix_expt(x: RawMatrix, y: RawMatrix): RawMatrix {
  const n = getNumber(y, 0, 0);
  return tagMatrix(
    numeric.pow(getFullNumbers(x), n),
    x.nrRows,
    x.nrColumns,
    "full",
    x.shape,
  );
}

export function _base_matrix_log(x: RawMatrix, y: RawMatrix): RawMatrix {
  const yLogged = numeric.log(getFullNumbers(y));
  const yLog = dimlessScalar(yLogged[0][0]);
  return _base_matrix_scale_down(
    tagMatrix(
      numeric.log(getFullNumbers(x)),
      x.nrRows,
      x.nrColumns,
      "full",
      x.shape,
    ),
    yLog,
  );
}

export function _base_matrix_exp(x: RawMatrix): RawMatrix {
  return tagMatrix(
    numeric.exp(getFullNumbers(x)),
    x.nrRows,
    x.nrColumns,
    "full",
    x.shape,
  );
}

export function _base_matrix_ln(x: RawMatrix): RawMatrix {
  return tagMatrix(
    numeric.log(getFullNumbers(x)),
    x.nrRows,
    x.nrColumns,
    "full",
    x.shape,
  );
}

export function _base_matrix_less(x: RawMatrix, y: RawMatrix): RawBoole {
  return !findNonZero(
    x,
    y,
    function (a: number, b: number) {
      return a >= b;
    },
    true,
  ); //=== null
}

export function _base_matrix_less_eq(x: RawMatrix, y: RawMatrix): RawBoole {
  return !findNonZero(
    x,
    y,
    function (a: number, b: number) {
      return a > b;
    },
    false,
  ); //=== null
}

export function _base_matrix_greater(x: RawMatrix, y: RawMatrix): RawBoole {
  return !findNonZero(
    x,
    y,
    function (a: number, b: number) {
      return a <= b;
    },
    true,
  ); //=== null
}

export function _base_matrix_greater_eq(x: RawMatrix, y: RawMatrix): RawBoole {
  return !findNonZero(
    x,
    y,
    function (a: number, b: number) {
      return a < b;
    },
    false,
  ); //=== null
}

export function _base_matrix_sqrt(x: RawMatrix): RawMatrix {
  return unaryNumbers(
    x,
    function (val: number) {
      return Math.sqrt(val);
    },
    x.shape.expt(1 / 2), // do we need fractions? See MVM.
  );
}

export function _base_matrix_cbrt(x: RawMatrix): RawMatrix {
  return unaryNumbers(
    x,
    function (val: number) {
      return Math.cbrt(val);
    },
    x.shape.expt(1 / 3), // do we need fractions? See MVM.
  );
}

export function _base_matrix_qr_decomposition(A: RawMatrix): RawTuple {
  const QR = new QRDecomposition(getFullNumbers(A));
  const Q = QR.getQ();
  const R = QR.getR();

  const m = A.nrRows;
  const n = A.nrColumns;

  const Qmat = zeroNumbers(m, n, A.shape.leftIdentity());
  const Rmat = zeroNumbers(n, n, A.shape);

  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      set(Qmat, i, j, Q[i][j]);
    }
  }

  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      set(Rmat, i, j, R[i][j]);
    }
  }

  return tagTuple([Qmat, Rmat]);
}

export function _base_matrix_plu_decomposition(x: RawMatrix): RawTuple {
  const decomposition = new LUDecomposition(getFullNumbers(x));

  const L: number[][] = decomposition.getL();
  const U: number[][] = decomposition.getU();
  const P: number[] = decomposition.getPivot();

  const m = x.nrRows;
  const n = x.nrColumns;

  const Pmat = zeroNumbers(m, m, x.shape.leftIdentity());
  const Lmat = zeroNumbers(m, n, x.shape.leftIdentity());
  const Umat = zeroNumbers(n, n, x.shape);

  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      set(Lmat, i, j, L[i][j]);
    }
  }

  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      set(Umat, i, j, U[i][j]);
    }
  }

  for (let i = 0; i < m; i++) {
    for (let j = 0; j < m; j++) {
      set(Pmat, i, P[i], 1);
    }
  }

  return tagTuple([Pmat, Lmat, Umat]);
}

/**
 * The eigen value decomposition.
 *
 * A = V '*' D '*' V'^'-1
 *
 * All matrices are n x n
 *
 * @param A A symmetric non-singular matrix
 * @returns A tuple (D, V)
 */
export function _base_matrix_eigenvalue_decomposition(A: RawMatrix): RawTuple {
  const decomposition = new EigenvalueDecomposition(getFullNumbers(A));

  const D: number[][] = decomposition.getD();
  const V: number[][] = decomposition.getV();

  const n = A.nrRows;

  const Dmat = zeroNumbers(n, n, A.shape);
  const Vmat = zeroNumbers(n, n, A.shape);

  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      set(Dmat, i, j, D[i][j]);
      set(Vmat, i, j, V[i][j]);
    }
  }

  return tagTuple([Dmat, Vmat]);
}

/**
 * The eigen value decomposition.
 *
 * A = V '*' D '*' V'^'-1
 *
 * All matrices are n x n
 *
 * @param A A symmetric non-singular matrix
 * @returns A tuple (D, V)
 */
export function _base_matrix_eigenvalue_list(A: RawMatrix): RawList {
  const decomposition = new EigenvalueDecomposition(getFullNumbers(A));

  const d: number[] = decomposition.getRealEigenvalues();
  const e: number[] = decomposition.getImagEigenvalues();
  const V: number[][] = decomposition.getV();

  const n = A.nrRows;

  const tuples = [];

  for (let j = 0; j < n; j++) {
    const realEv = initialNumbers(
      1,
      1,
      [[0, 0, d[j]]],
      MatrixShape.scalar(A.shape.multiplier),
    );
    const imagEv = initialNumbers(
      1,
      1,
      [[0, 0, e[j]]],
      MatrixShape.scalar(A.shape.multiplier),
    );

    const vec = zeroNumbers(n, 1, A.shape.row());

    for (let i = 0; i < n; i++) {
      set(vec, i, 0, V[i][j]);
    }

    tuples.push(tagTuple([realEv, imagEv, vec]));
  }

  return tagList(tuples);
}

export function _base_matrix_solve(x: RawMatrix, y: RawMatrix): RawMatrix {
  // https://en.wikipedia.org/wiki/Moore%E2%80%93Penrose_inverse
  // See https://github.com/Fylax/Apache-Commons-Math3-C-/blob/master/linear/SingularValueDecomposition.cs for the Java implementation

  // Doesn't give the same results as the Java variant. Gives NaN numbers in the current random tests for
  // cases that the Java variant has not issue with.

  const EPS = 1.0 * Math.pow(2, -52);

  const svd = _base_matrix_singular_value_list(x).items as RawTuple[];

  // Copied from SingularValueDecomposition.cs
  const treshold = Math.max(
    EPS,
    EPS *
      getNumber(svd[0].items[0] as RawMatrix, 0, 0) *
      Math.max(x.nrRows, x.nrColumns),
  );

  let inv = zeroNumbers(x.nrColumns, x.nrRows, x.shape.dim_inv());
  for (const elt of svd) {
    // This loop swaps storage 2 and 3
    const tup = elt;
    const [a, v, w] = tup.items as [RawMatrix, RawMatrix, RawMatrix];
    const r = _base_matrix_reciprocal(a);
    if (Math.abs(getNumber(a, 0, 0)) > treshold) {
      // if (getNumber(r, 0, 0) > treshold) {
      const m = _base_matrix_scale(
        r,
        _base_matrix_mmult(w, _base_matrix_transpose(v)),
      );

      inv = _base_matrix_sum(inv, m);
    }
  }

  const res = _base_matrix_mmult(inv, y);

  if (res.nrColumns !== y.nrColumns) {
    throw new Error("Incorrect matrix shape issue in solve");
  }

  if (res.nrRows !== x.nrColumns) {
    throw new Error("Incorrect matrix shape issue in solve");
  }

  return res;
}

const FLAG_JAMA_SVD: boolean = true;

/**
 * The singular value decomposition of a matrix A based on the JAMA library
 * implementation.
 *
 * Returns a list of tuples (s, u, v) where s is a 1x1 matrix with the singular
 * value, u is the left singular vector and v the right singular vector. If
 * matrix A is mxn then we should get vectors of size m and size n.
 *
 * @param A The input matrix
 * @returns A list of tuples (s, u, v)
 */
export function _base_matrix_singular_value_list(A: RawMatrix): RawList {
  // numerics and the jama version require that the number of rows is at least
  // as large as the number of columns. Transpose to fix this if needed.
  const needsTranspose = A.nrRows < A.nrColumns;

  const m = needsTranspose ? A.nrColumns : A.nrRows;
  const n = needsTranspose ? A.nrRows : A.nrColumns;

  const lShape = needsTranspose ? A.shape.column().reciprocal() : A.shape.row();
  const rShape = needsTranspose ? A.shape.row() : A.shape.column().reciprocal();

  const full = getFullNumbers(needsTranspose ? _base_matrix_transpose(A) : A);

  if (FLAG_JAMA_SVD) {
    const decomposition = new SingularValueDecomposition(full);

    const s: number[] = decomposition.getSingularValues();
    const U: number[][] = decomposition.getU();
    const V: number[][] = decomposition.getV();

    const r = s.length;

    const tuples = [];

    for (let j = 0; j < r; j++) {
      const sv = initialNumbers(
        1,
        1,
        [[0, 0, s[j]]],
        MatrixShape.scalar(A.shape.multiplier),
      );

      const left = zeroNumbers(m, 1, lShape);

      for (let i = 0; i < m; i++) {
        set(left, i, 0, U[i][j]);
      }

      const right = zeroNumbers(n, 1, rShape);

      for (let i = 0; i < n; i++) {
        set(right, i, 0, V[i][j]);
      }

      tuples.push(
        tagTuple(needsTranspose ? [sv, right, left] : [sv, left, right]),
      );
    }

    return tagList(tuples);
  } else {
    const trip = numeric.svd(full);

    const r = trip.S.length;

    const tuples = [];

    for (let j = 0; j < r; j++) {
      const sv = initialNumbers(
        1,
        1,
        [[0, 0, trip.S[j]]],
        MatrixShape.scalar(A.shape.multiplier),
      );

      const left = zeroNumbers(m, 1, lShape);

      for (let i = 0; i < m; i++) {
        set(left, i, 0, trip.U[i][j]);
      }

      const right = zeroNumbers(n, 1, rShape);

      for (let i = 0; i < n; i++) {
        set(right, i, 0, trip.V[i][j]);
      }

      tuples.push(
        tagTuple(needsTranspose ? [sv, right, left] : [sv, left, right]),
      );
    }

    return tagList(tuples);
  }
}

export function _base_matrix_cholesky_decomposition(A: RawMatrix): RawMatrix {
  const m = A.nrRows;
  const n = A.nrColumns;

  if (m !== n) {
    throw new Error("Matrix must be square for Cholesky decomposition");
  }

  const full = getFullNumbers(A);

  const decomposition = new CholeskyDecomposition(full);

  if (!decomposition.isSPD()) {
    throw new Error("matrix not positive definite in Cholesky decomposition");
  }

  const L: number[][] = decomposition.getL();

  return tagMatrix(
    L,
    m,
    n,
    "full",
    new MatrixShape(
      A.shape.multiplier.expt(1 / 2),
      A.shape.rowDimension,
      A.shape.rowUnit,
      A.shape.columnDimension,
      SIVector.ONE,
    ),
  );
}

export function _base_matrix_random(): RawMatrix {
  return tagMatrix([[Math.random()]], 1, 1, "full", DIMLESS_SCALAR);
}

export function _base_matrix_ranking(x: RawMatrix): RawMatrix {
  const result = zeroNumbers(x.nrRows, x.nrColumns, x.shape.dimensionless());
  const numbers = getCOONumbers(x);
  const rows = numbers[0];
  const columns = numbers[1];
  const values = numbers[2];

  const tmp = [];
  for (const [i, row] of rows.entries()) {
    tmp[i] = [row, columns[i], values[i]];
  }
  tmp.sort(function (a, b) {
    if (a[2] > b[2]) return 1;
    if (a[2] < b[2]) return -1;
    return 0;
  });
  for (const [i, element] of tmp.entries()) {
    set(result, element[0], element[1], i + 1);
  }
  return result;
}

// Abandoned experiment

// Pacioli.lib_shells_csg_polygon = function (vectors) {
//     const vertices = vectors.map(function (x) {
//         const v = Pacioli.getFullNumbers(x)
//         return new CSG.Vertex(v, [0,1,0])
//     })
//     console.log(vertices)
//     return Pacioli.tagKind(new CSG.Polygon(vertices), "csg");
// }

// Pacioli.lib_shells_csg_mesh = function (polygons) {
//     console.log(polygons)
//    return Pacioli.tagKind(CSG.fromPolygons(polygons), "csg");
// }

// Pacioli.lib_shells_csg_sphere = function (radius, slices, stacks) {
//    return Pacioli.tagKind(CSG.sphere({ radius: Pacioli.getNumber(radius, 0, 0) , slices: Pacioli.getNumber(slices, 0, 0), stacks: Pacioli.getNumber(stacks, 0, 0)}), "csg");
// }

// Pacioli.lib_shells_csg_cube = function (radius) {
//    return Pacioli.tagKind(CSG.cube({ radius: Pacioli.getNumber(radius, 0, 0) }), "csg");
// }

// Pacioli.lib_shells_csg_subtract = function (x, y) {
//    return Pacioli.tagKind(x.subtract(y), "csg");
// }
