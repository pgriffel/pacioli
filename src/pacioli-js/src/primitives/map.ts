import type { RawValue, RawList } from "../raw-values/raw-value";
import { RawMap } from "../raw-values/raw-value";
import type { PacioliVoid } from "../values/void";

export function _base_map_empty_map(): RawMap {
  return new RawMap();
}

export function _base_map_lookup(key: RawValue, map: RawMap): RawValue {
  return map.lookup(key);
}

export function _base_map_store(
  key: RawValue,
  value: RawValue,
  map: RawMap,
): PacioliVoid {
  return map.store(key, value);
}

export function _base_map_keys(map: RawMap): RawList {
  return map.keys();
}
