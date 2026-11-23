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

import { PacioliError } from "../pacioli-error";
import type { RawMatrix } from "../raw-values/raw-matrix";
import { findNonZero } from "../raw-values/raw-matrix";
import type {
  RawValue,
  RawTuple,
  RawFunction,
  RawRef,
  RawString,
  RawMaybe,
  RawBoole,
} from "../raw-values/raw-value";
import {
  tagTuple,
  tagRef,
  makeRawMaybe,
  NOTHING,
} from "../raw-values/raw-value";

/**
 * Dev switch to debug exceptions in a catch block
 */
const FLAG_DONT_CATCH_PACIOLI_ERRORS: boolean = false;

export const _base_base_tuple = function (...args: RawValue[]): RawTuple {
  return tagTuple(args);
};

export const _base_base_apply = function (fun: RawFunction, arg: RawTuple) {
  return fun.apply(fun, arg.items);
};

export function _base_base_identity(x: RawMatrix): RawMatrix {
  return x;
}

export function _base_base__new_ref(value: RawValue): RawRef {
  return tagRef([value]);
}

export function _base_base__empty_ref(): RawRef {
  return tagRef(Array.from({ length: 1 }));
}

export function _base_base__ref_set(ref: RawRef, value: RawValue): RawRef {
  ref[0] = value;
  return ref;
}

export function _base_base__ref_get(ref: RawRef): RawValue {
  return ref[0];
}

export function _base_base_just(value: RawValue): RawValue {
  return makeRawMaybe(value);
}

export function _base_base_error(value: RawString): unknown {
  throw new PacioliError(value);
}

export function _base_base_try_catch(code: RawFunction, handler: RawFunction) {
  if (FLAG_DONT_CATCH_PACIOLI_ERRORS) {
    return code();
  } else {
    try {
      return code();
    } catch (err: unknown) {
      return handler(err instanceof Error ? err.message : String(err));
    }
  }
}

export function _base_base_nothing(): RawValue {
  return NOTHING;
}

export function _base_base_is_nothing(maybe: RawMaybe): RawBoole {
  return maybe.value === undefined;
}

export function _base_base_from_just(maybe: RawMaybe): RawValue {
  if (maybe.value === undefined) {
    throw new Error("Cannot get empty Maybe value");
  }
  return maybe.value;
}

export function _base_base_not(boole: RawBoole): RawBoole {
  return !boole;
}

export function _base_base_not_equal(x: RawValue, y: RawValue): RawBoole {
  return !_base_base_equal(x, y);
}

export function _base_base_equal(x: RawValue, y: RawValue): RawBoole {
  // if (x.kind !== y.kind) return false;

  if (x === y) {
    return true;
  } else if (typeof x === "string" || typeof y === "string") {
    return x === y;
  } else if (typeof x === "boolean" || typeof y === "boolean") {
    return x === y;
  } else if (typeof x === "function" || typeof y === "function") {
    return x === y;
  } else if (x.kind === "coordinates" && y.kind === "coordinates") {
    return x.position === y.position;
  } else if (x.kind === "maybe" && y.kind === "maybe") {
    return (
      (x.value === undefined && y.value === undefined) ||
      (x.value !== undefined &&
        y.value !== undefined &&
        _base_base_equal(x.value, y.value))
    );
  } else if (x.kind === "matrix" && y.kind === "matrix") {
    return !findNonZero(
      x,
      y,
      function (a: number, b: number) {
        return a !== b;
      },
      false,
    );
  } else if (x.kind === "custom" && y.kind === "custom") {
    return x.compare(y) === 0;
  } else if (x.kind === "set" && y.kind === "set") {
    for (const itemX of x.items) {
      let inY = false;
      for (const itemY of y.items) {
        if (_base_base_equal(itemX, itemY)) {
          inY = true;
        }
      }
      if (!inY) {
        return false;
      }
    }
    for (const itemY of y.items) {
      let inX = false;
      for (const itemX of x.items) {
        if (_base_base_equal(itemX, itemY)) {
          inX = true;
        }
      }
      if (!inX) {
        return false;
      }
    }
    return true;
  } else if (
    (x.kind === "list" && y.kind === "list") ||
    (x.kind === "tuple" && y.kind === "tuple") ||
    (x.kind === "array" && y.kind === "array")
  ) {
    const xValues = x.items;
    const yValues = y.items;

    const n = xValues.length;
    if (yValues.length !== n) {
      return false;
    }
    for (let i = 0; i < n; i++) {
      if (!_base_base_equal(xValues[i], yValues[i])) {
        return false;
      }
    }
    return true;
  } else {
    return false;
  }
}
