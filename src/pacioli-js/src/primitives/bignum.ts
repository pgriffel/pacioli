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
import type { RawBigNum, RawString } from "../raw-values/raw-value";
import type { RawMatrix } from "../raw-values/raw-matrix";
import { getNumber } from "../raw-values/raw-matrix";
import { PacioliBigNum } from "../values/bignum";
import { Big, MC, RoundingMode } from "bigdecimal.js";
import type { MathContext } from "bigdecimal.js";

// -----------------------------------------------------------------------------
// 1. Primitive Units Unit Prefixes
// -----------------------------------------------------------------------------

export function _bignum_bignum_make_bignum(x: RawString): RawBigNum {
  return new PacioliBigNum(Big(x));
}

export function _bignum_bignum_make_bignum_context(
  precision: RawMatrix,
): MathContext {
  return MC(getNumber(precision, 0, 0), RoundingMode.HALF_UP);
}

export function _bignum_bignum_set_rounding_mode(
  mode: RawString,
  context: MathContext,
): MathContext {
  return MC(context.precision, roundingMode(mode));
}

export function _bignum_bignum_bignum_add(
  x: RawBigNum,
  y: RawBigNum,
): RawBigNum {
  return new PacioliBigNum(x.value.add(y.value));
}

export function _bignum_bignum_bignum_subtract(
  x: RawBigNum,
  y: RawBigNum,
): RawBigNum {
  return new PacioliBigNum(x.value.subtract(y.value));
}

export function _bignum_bignum_bignum_multiply(
  x: RawBigNum,
  y: RawBigNum,
): RawBigNum {
  return new PacioliBigNum(x.value.multiply(y.value));
}

export function _bignum_bignum_bignum_divide(
  x: RawBigNum,
  y: RawBigNum,
  context: MathContext,
): RawBigNum {
  return new PacioliBigNum(x.value.divideWithMathContext(y.value, context));
}

export function _bignum_bignum_bignum_sqrt(
  x: RawBigNum,
  context: MathContext,
): RawBigNum {
  return new PacioliBigNum(x.value.sqrt(context));
}

export function _bignum_bignum_bignum_power(
  x: RawBigNum,
  p: RawMatrix,
): RawBigNum {
  return new PacioliBigNum(x.value.pow(getNumber(p, 0, 0)));
}

export function _bignum_bignum_bignum_compare(
  x: RawBigNum,
  y: RawBigNum,
): RawMatrix {
  return dimlessScalar(x.value.compareTo(y.value));
}

export function _bignum_bignum_bignum_round(
  x: RawBigNum,
  context: MathContext,
): RawBigNum {
  return new PacioliBigNum(x.value.round(context));
}

export function _bignum_bignum_bignum_set_scale(
  x: RawBigNum,
  n: RawMatrix,
  mode: RawString,
): RawBigNum {
  return new PacioliBigNum(
    x.value.setScale(getNumber(n, 0, 0), roundingMode(mode)),
  );
}

function roundingMode(mode: string): RoundingMode {
  switch (mode) {
    case "up": {
      return RoundingMode.UP;
    }
    case "down": {
      return RoundingMode.DOWN;
    }
    case "ceiling": {
      return RoundingMode.CEILING;
    }
    case "floor": {
      return RoundingMode.FLOOR;
    }
    case "half_up": {
      return RoundingMode.HALF_UP;
    }
    case "half_down": {
      return RoundingMode.HALF_DOWN;
    }
    case "half_even": {
      return RoundingMode.HALF_EVEN;
    }
    case "unnecessary": {
      return RoundingMode.UNNECESSARY;
    }
    default: {
      throw new Error(
        "Invalid BigNum roudning mode: ${mode}. Allowed values are 'up', 'down', 'ceiling', 'floor', 'half_up', 'half_down', 'half_even' and 'unnecessary'",
      );
    }
  }
}
