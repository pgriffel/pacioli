import { printValue } from "../internals";
import type { RawValue } from "../raw-values/raw-value";
import type { PacioliVoid } from "../values/void";
import { VOID } from "../values/void";

export function _base_io_print(x: RawValue): PacioliVoid {
  printValue(x);
  return VOID;
}
