import { dimlessScalar } from "../internals";
import { RawMatrix, getNumber } from "../raw-values/raw-matrix";
import { RawArray, tagArray, RawValue } from "../raw-values/raw-value";
import { PacioliVoid, VOID } from "../values/void";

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
