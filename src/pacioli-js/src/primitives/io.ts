import { printValue } from "../internals";
import { RawValue } from "../raw-values/raw-value";
import { PacioliVoid, VOID } from "../values/void";

export function _base_io_print(x: RawValue): PacioliVoid {
  printValue(x);
  return VOID;
}
