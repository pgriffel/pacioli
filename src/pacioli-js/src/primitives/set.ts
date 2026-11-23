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
