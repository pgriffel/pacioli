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
import { BigNumContext, PacioliBigNum } from "../values/bignum";
import { BigNumber } from "bignumber.js";

// -----------------------------------------------------------------------------
// 1. Primitive Units Unit Prefixes
// -----------------------------------------------------------------------------

export function _bignum_bignum_make_bignum(x: RawString): RawBigNum {
  return new PacioliBigNum(new BigNumber(x));
}

export function _bignum_bignum_make_bignum_context(
  precision: RawMatrix,
): BigNumContext {
  return new BigNumContext(getNumber(precision, 0, 0), "half_up");
}

export function _bignum_bignum_set_rounding_mode(
  mode: RawString,
  context: BigNumContext,
): BigNumContext {
  return new BigNumContext(context.precision, mode);
}

export function _bignum_bignum_bignum_add(
  x: RawBigNum,
  y: RawBigNum,
): RawBigNum {
  return new PacioliBigNum(x.value.plus(y.value));
}

export function _bignum_bignum_bignum_subtract(
  x: RawBigNum,
  y: RawBigNum,
): RawBigNum {
  return new PacioliBigNum(x.value.minus(y.value));
}

export function _bignum_bignum_bignum_multiply(
  x: RawBigNum,
  y: RawBigNum,
): RawBigNum {
  return new PacioliBigNum(x.value.multipliedBy(y.value));
}

export function _bignum_bignum_bignum_divide(
  x: RawBigNum,
  y: RawBigNum,
  context: BigNumContext,
): RawBigNum {
  BigNumber.config({
    DECIMAL_PLACES: context.precision,
    ROUNDING_MODE: roundingMode(context.roundingMode),
  });
  return new PacioliBigNum(x.value.dividedBy(y.value));
}

export function _bignum_bignum_bignum_sqrt(
  x: RawBigNum,
  context: BigNumContext,
): RawBigNum {
  BigNumber.config({
    DECIMAL_PLACES: context.precision,
    ROUNDING_MODE: roundingMode(context.roundingMode),
  });
  return new PacioliBigNum(x.value.sqrt());
}

export function _bignum_bignum_bignum_power(
  x: RawBigNum,
  p: RawMatrix,
): RawBigNum {
  return new PacioliBigNum(x.value.exponentiatedBy(getNumber(p, 0, 0)));
}

export function _bignum_bignum_bignum_compare(
  x: RawBigNum,
  y: RawBigNum,
): RawMatrix {
  return dimlessScalar(x.value.comparedTo(y.value) as number);
}

// export function _bignum_bignum__bignum_precision(): RawMatrix {
//   return dimlessScalar(BIGNUM_PRECISION);
// }

// export function _bignum_bignum__set_bignum_precision(
//   precision: RawMatrix,
// ): PacioliVoid {
//   BIGNUM_PRECISION = getNumber(precision, 0, 0);

//   BigNumber.config({ DECIMAL_PLACES: BIGNUM_PRECISION });

//   return VOID;
// }

function roundingMode(mode: string): BigNumber.RoundingMode {
  switch (mode) {
    case "up": {
      return BigNumber.ROUND_UP;
    }
    case "down": {
      return BigNumber.ROUND_DOWN;
    }
    case "ceiling": {
      return BigNumber.ROUND_CEIL;
    }
    case "floor": {
      return BigNumber.ROUND_FLOOR;
    }
    case "half_up": {
      return BigNumber.ROUND_HALF_UP;
    }
    case "half_down": {
      return BigNumber.ROUND_HALF_DOWN;
    }
    case "half_even": {
      return BigNumber.ROUND_HALF_EVEN;
    }
    default: {
      throw new Error(
        "Invalid BigNum roudning mode: ${mode}. Allowed values are 'up', 'down', 'ceiling', 'floor', 'half_up', 'half_down', 'half_even' and 'unnecessary'",
      );
    }
  }
}
