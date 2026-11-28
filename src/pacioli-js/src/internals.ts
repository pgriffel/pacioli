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

import { set, type RawMatrix } from "./raw-values/raw-matrix";
import { unit } from "./api";
import { fetchIndex, fetchUnitVector } from "./cache";
import { DimNum, SIUnit, UOM } from "uom-ts";
import { UnitVector } from "./values/unit-vector";
import type {
  RawCoordinates,
  RawList,
  RawString,
  RawValue,
} from "./raw-values/raw-value";
import { stringifyRawValue, tagMatrix } from "./raw-values/raw-value";
import { IndexSet } from "./values/index-set";
import { MatrixShape, SIVector } from "./values/matrix-shape";
import { MatrixDimension } from "./values/matrix-dimension";
import { VectorBase } from "./values/vector-base";

// -----------------------------------------------------------------------------
// Functions used by generated code
//
// WIP
//
// General:
// - tagList                                          _list       won't do?
// - tagSet                                           _set        won't do?
//
// JSTranspiler:
// - IndexSet             makeIndexSet                _index           done
// - ScalarBase           DimNum.fromNumber (and {})  _dimnum          done
// - VectorBase           vectorBase                  _uvec            done
//
// JSGenerator:
// - ConstNode            dimlessScalar               _const           done
// - ConversionNode       conversionNumbers           _conv
// - IdentifierNode       fetchValue                  _get        won't do?
// - KeyNode              createCoordinates           _coords          done
// - MatrixLiteralNode    initialNumbersFromType      _mat             done
// - MatrixTypeNode       oneNumbersFromShape         _unitmat         done
// - ProjectionNode       projectNumbers              _proj
//
// conversionNumbers is NOT USED!, uses initialNumbersFromType instead. We can
//  now fix this!? Conversion is currently only compile time!?
// -----------------------------------------------------------------------------

export function _const(value: number): RawMatrix {
  const numbers = tagMatrix([], 1, 1, "DOK", MatrixShape.scalar(SIUnit.ONE));
  set(numbers, 0, 0, value);
  return numbers;
}

/**
 * Creates a DimNum for a unit definition.
 *
 * See fetchUnit
 */
export function _dimnum(factor: number, spec: [string, number][]): DimNum {
  return DimNum.fromNumber(factor, siUnitFromPrimitives(spec));
}

export function _mat(
  values: [number, number, number][],
  multiplier: [string, number][],
  rowSets: string[],
  rowUnit: [string, number, number][],
  columnSets: string[],
  columnUnit: [string, number, number][],
): RawMatrix {
  return initialNumbers(
    values,
    matrixShapeFromPrimitives(
      multiplier,
      rowSets,
      rowUnit,
      columnSets,
      columnUnit,
    ),
  );
}

export function _unitmat(
  multiplier: [string, number][],
  rowSets: string[],
  rowUnit: [string, number, number][],
  columnSets: string[],
  columnUnit: [string, number, number][],
): RawMatrix {
  return oneNumbers(
    matrixShapeFromPrimitives(
      multiplier,
      rowSets,
      rowUnit,
      columnSets,
      columnUnit,
    ),
  );
}

/**
 * Called in generated code to construct a unit vector.
 *
 * @param spec A representation of the unit vector in strings and numbers
 */
export function _uvec(
  vectorId: string,
  indexId: string,
  spec: [string, [string, number][]][],
): UnitVector {
  const indexSet = fetchIndex(indexId);

  const unitMap = new Map<string, SIUnit>();

  for (const [key, unitSpec] of spec) {
    unitMap.set(key, siUnitFromPrimitives(unitSpec));
  }

  return UnitVector.fromMap(vectorId, indexSet, unitMap);
}

export function _coords(
  position: number,
  size: number,
  pairs: string[][],
): RawCoordinates {
  const names = [];
  const indexSets = [];

  for (const [i, pair] of pairs.entries()) {
    names[i] = pair[0];
    indexSets[i] = fetchIndex(pair[1]);
  }

  return { kind: "coordinates", names, indexSets, size, position };
}

export function _index(id: string, name: string, items: RawList): IndexSet {
  return IndexSet.fromItems(id, name, items.items as RawString[]);
}

// -----------------------------------------------------------------------------
// Helpers
// -----------------------------------------------------------------------------

// Pacioli.scalarShape = function (unit) {
//     var result = new Pacioli.Shape();
//     result.multiplier = unit;
//     return result;
// }

export function zeroNumbers(shape: MatrixShape): RawMatrix {
  const m = shape.nrRows();
  const n = shape.nrColumns();

  return tagMatrix([], m, n, "DOK", shape);
}

export function oneNumbers(shape: MatrixShape): RawMatrix {
  const m = shape.nrRows();
  const n = shape.nrColumns();

  const numbers = tagMatrix([], m, n, "DOK", shape);

  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      set(numbers, i, j, 1);
    }
  }

  return numbers;
}

export function initialNumbers(
  data: number[][],
  shape: MatrixShape,
): RawMatrix {
  const m = shape.nrRows();
  const n = shape.nrColumns();

  const numbers = tagMatrix([], m, n, "DOK", shape);

  for (const datum of data) {
    set(numbers, datum[0], datum[1], datum[2]);
  }

  return numbers;
}

export function dimlessScalar(value: number): RawMatrix {
  return _const(value);
}

// Pacioli.conversionNumbers = function (shape) {
//     var numbers = Pacioli.zeroNumbers(shape.nrRows(), shape.nrColumns())
//     for (var i = 0; i < shape.nrRows(); i++) {
//         var flat = shape.unitAt(i, i).reciprocal().flat()
//         if (flat.isDimensionless()) {
//             Pacioli.set(numbers, i, i, flat.factor)
//         } else {
//             /* throw new Error("Cannot convert unit '" +
//                             shape.findColumnUnit(i).toText() +
//                             "' to unit '" +
//                             shape.findRowUnit(i).toText() +
//                             "' for entry '" +
//                             shape.rowCoordinates(i).toText() +
//                             "' during the construction of a matrix of type '" +
//                             shape.toText() +
//                             "'.") */
//             Pacioli.set(numbers, i, i, "unit conversion error")
//         }

//     }
//     return numbers
// }

// Pacioli.conversionMatrixType = function (shape) {
//     return new Pacioli.Type("matrix", shape);
// }

export function printValue(x: RawValue) {
  const cons = document.getElementById("console");
  if (cons) {
    const elt = document.createElement("pre");

    elt.innerText = stringifyRawValue(x);

    cons.appendChild(elt);
  } else {
    console.log(x);
  }
  return x;
}

// Pacioli.dimNum = function (a, b) {
//     return new Pacioli.DimensionedNumber(a, b);
// }

export function matrixShapeFromPrimitives(
  multiplier: [string, number][],
  rowSets: string[],
  rowUnit: [string, number, number][],
  columnSets: string[],
  columnUnit: [string, number, number][],
): MatrixShape {
  const rowDim = new MatrixDimension(rowSets.map((id) => fetchIndex(id)));
  const columnDim = new MatrixDimension(columnSets.map((id) => fetchIndex(id)));

  return new MatrixShape(
    siUnitFromPrimitives(multiplier),
    rowDim,
    siVectorFromPrimitives(rowUnit),
    columnDim,
    siVectorFromPrimitives(columnUnit),
  );
}

function siUnitFromPrimitives(parts: [string, number][]): SIUnit {
  let uni = SIUnit.ONE;
  for (const [base, power] of parts) {
    uni = uni.mult(unit(base).expt(power));
  }
  return uni;
}

function siVectorFromPrimitives(parts: [string, number, number][]): SIVector {
  let unit = SIVector.ONE;

  for (const [id, position, power] of parts) {
    const unitVector = fetchUnitVector(id);

    unit = unit.mult(
      UOM.fromBase(new VectorBase(unitVector, position, id)).expt(power),
    );
  }

  return unit;
}
