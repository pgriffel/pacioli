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

import { fetchIndex } from "./cache";
import { matrixShapeFromPrimitives, initialNumbers } from "./internals";
import { PacioliBoole } from "./values/boole";
import { PacioliCoordinates } from "./values/coordinates";
import { PacioliList } from "./values/list";
import { PacioliMatrix } from "./values/matrix";
import type { MatrixShape } from "./values/matrix-shape";
import type { PacioliValue } from "./values/pacioli-value";
import { PacioliString } from "./values/string";
import { PacioliTuple } from "./values/tuple";

/**
 * DTO for creating a PacioliValue from json.
 */
export type PacioliValueDTO =
  | PacioliMatrixDTO
  | PacioliListDTO
  | PacioliTupleDTO
  | PacioliCoordinatesDTO
  | PacioliStringDTO
  | PacioliBooleDTO;

export function deserializeValue(dto: PacioliValueDTO): PacioliValue {
  switch (dto.kind) {
    case "matrix": {
      return deserializeMatrix(dto);
    }
    case "list": {
      return deserializeList(dto);
    }
    case "tuple": {
      return deserializeTuple(dto);
    }
    case "coordinates": {
      return deserializeCoordinates(dto);
    }
    case "string": {
      return deserializeString(dto);
    }
    case "boole": {
      return deserializeBoole(dto);
    }
  }
}

type SIUnitSpec = [string, number][];
type SIVectorSpec = [string, number, number][];

export type MatrixShapeDTO = {
  multiplier: SIUnitSpec;
  rowDimension: string[];
  rowUnit: SIVectorSpec;
  columnDimension: string[];
  columnUnit: SIVectorSpec;
};

export function deserializeMatrixShape(dto: MatrixShapeDTO): MatrixShape {
  return matrixShapeFromPrimitives(
    dto.multiplier,
    dto.rowDimension,
    dto.rowUnit,
    dto.columnDimension,
    dto.columnUnit,
  );
}

export type PacioliMatrixDTO = {
  kind: "matrix";
  value: [number, number, number][];
  shape: MatrixShapeDTO;
};

export function deserializeMatrix(dto: PacioliMatrixDTO): PacioliMatrix {
  const shape = deserializeMatrixShape(dto.shape);

  return new PacioliMatrix(shape, initialNumbers(dto.value, shape));
}

export type PacioliListDTO = {
  kind: "list";
  value: PacioliValueDTO[];
};

export function deserializeList(dto: PacioliListDTO): PacioliList {
  return new PacioliList(dto.value.map((item) => deserializeValue(item)));
}

export type PacioliTupleDTO = {
  kind: "tuple";
  value: PacioliValueDTO[];
};

export function deserializeTuple(dto: PacioliTupleDTO): PacioliTuple {
  return new PacioliTuple(dto.value.map((item) => deserializeValue(item)));
}

export type PacioliStringDTO = {
  kind: "string";
  value: string;
};

export function deserializeString(dto: PacioliStringDTO): PacioliString {
  return new PacioliString(dto.value);
}

export type PacioliBooleDTO = {
  kind: "boole";
  value: boolean;
};

export function deserializeBoole(dto: PacioliBooleDTO): PacioliBoole {
  return new PacioliBoole(dto.value);
}

export type PacioliCoordinatesDTO = {
  kind: "coordinates";
  value: [string, string][];
};

export function deserializeCoordinates(dto: PacioliCoordinatesDTO) {
  const names = dto.value.map((pair) => pair[0]);
  const indexSets = dto.value.map((pair) => fetchIndex(pair[1]));

  return new PacioliCoordinates(names, indexSets);
}
