import { PacioliArray } from "../src/values/array.js";
import { PacioliBoole } from "../src/values/boole.js";
import { PacioliList } from "../src/values/list.js";
import { PacioliSet } from "../src/values/set.js";
import { boxRawValue, unboxPacioliValue } from "../src/values/pacioli-value.js";
import { PacioliString } from "../src/values/string.js";
import { PacioliTuple } from "../src/values/tuple.js";
import "jasmine";

describe("PacioliValue boxing and unboxing", () => {
  it("preserves nested iterable kinds and values", () => {
    const values = [
      new PacioliTuple([new PacioliString("tuple")]),
      new PacioliList([new PacioliString("list")]),
      new PacioliSet([new PacioliString("set")]),
      new PacioliArray([new PacioliBoole(true)]),
    ];

    for (const value of values) {
      const roundTrip = boxRawValue(unboxPacioliValue(value));

      expect(roundTrip.kind).toEqual(value.kind);
      expect(roundTrip).toEqual(value);
    }
  });
});
