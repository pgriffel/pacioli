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

import { dimlessScalar } from "../internals";
import { _base_base_equal } from "../primitives/base";
import type { RawMatrix } from "../raw-values/raw-matrix";
import { getNumber } from "../raw-values/raw-matrix";
import type {
  RawList,
  RawValue,
  RawFunction,
  RawBoole,
} from "../raw-values/raw-value";
import { tagTuple, tagList } from "../raw-values/raw-value";

export function _base_list_zip(x: RawList, y: RawList): RawList {
  const list = Array.from<RawValue>({
    length: Math.min(x.items.length, y.items.length),
  });
  for (let i = 0; i < list.length; i++) {
    list[i] = tagTuple([x.items[i], y.items[i]]);
  }
  return tagList(list);
}

export function _base_list_map_list(fun: RawFunction, list: RawList): RawList {
  return tagList(list.items.map((item) => fun(item)));
}

export function _base_list_append(x: RawList, y: RawList): RawList {
  return tagList([...x.items, ...y.items]);
}

export function _base_list_reverse(x: RawList): RawList {
  return tagList(x.items.reverse());
}

export function _base_list_tail(x: RawList): RawList {
  const array = Array.from<RawValue>({ length: x.items.length - 1 });
  for (let i = 0; i < array.length; i++) {
    array[i] = x.items[i + 1];
  }
  return tagList(array);
}

export function _base_list_singleton_list(x: RawValue): RawList {
  return tagList([x]);
}

export function _base_list_nth(x: RawMatrix, y: RawList): RawValue {
  return y.items[getNumber(x, 0, 0)];
}

export function _base_list_naturals(num: RawMatrix): RawList {
  const n = getNumber(num, 0, 0);
  const list = Array.from<RawValue>({ length: n });
  for (let i = 0; i < n; i++) {
    list[i] = dimlessScalar(i);
  }
  return tagList(list);
}

export function _base_list_loop_list(
  init: RawValue,
  fun: RawFunction,
  list: RawList,
): RawValue {
  let accu: RawValue = init;
  for (const element of list.items) {
    accu = fun.apply(fun, [accu, element]);
  }
  return accu;
}

export function _base_list_list_size(x: RawList): RawMatrix {
  return dimlessScalar(x.items.length);
}

export function _base_list_head(x: RawList): RawValue {
  return x.items[0];
}

export function _base_list_fold_list(
  fun: RawFunction,
  list: RawList,
): RawValue {
  const items = list.items;
  if (items.length === 0) {
    throw new Error("Cannot fold an empty list");
  }
  let accu = items[0];
  for (let i = 1; i < items.length; i++) {
    accu = fun.apply(fun, [accu, items[i]]);
  }
  return accu;
}

export function _base_list_sort_list(list: RawList, fun: RawFunction): RawList {
  return tagList(
    list.items.sort(function (a: RawValue, b: RawValue) {
      return getNumber(fun.apply(fun, [a, b]) as RawMatrix, 0, 0);
    }),
  );
}

export function _base_list_cons(item: RawValue, list: RawList): RawList {
  return _base_list_append(_base_list_singleton_list(item), list);
}

export function _base_list_contains(list: RawList, item: RawValue): RawBoole {
  return list.items.some((val) => _base_base_equal(val, item));
}

export function _base_list_empty_list(): RawList {
  return tagList([]);
}
