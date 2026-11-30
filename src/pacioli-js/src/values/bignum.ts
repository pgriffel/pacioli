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
import type BigNumber from "bignumber.js";
import type { CustomPacioliValue } from "./custom";

export class BigNumContext {
  constructor(
    public readonly precision: number,
    public readonly roundingMode: string,
  ) {}
}

export class PacioliBigNum implements CustomPacioliValue {
  readonly kind = "custom";
  readonly subkind = "bignum";

  constructor(public value: BigNumber) {}

  compare(other: CustomPacioliValue): number {
    if (other instanceof PacioliBigNum) {
      return this.value.comparedTo(other.value) ?? Number.NaN;
    } else {
      throw new Error("invalid comparison");
    }
  }

  format(kind: "e" | "f" | "d", decimals: number): string {
    switch (kind) {
      case "e": {
        return this.value.toExponential(decimals);
      }
      case "f": {
        return this.value.toFormat(decimals);
      }
      case "d": {
        return this.value.toFormat(0);
      }
    }
  }

  stringify(): string {
    return this.value.toString();
  }
}
