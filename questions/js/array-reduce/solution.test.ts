import './solution';

describe('Array.prototype.myReduce', () => {
  test('empty array with initial value returns initial value', () => {
    expect([].myReduce((prev: number, curr: number) => prev + curr, 0)).toBe(0);
  });

  test('sums with initial value', () => {
    expect([1, 2, 3].myReduce((prev, curr) => prev + curr, 0)).toBe(6);
    expect([1, 2, 3].myReduce((prev, curr) => prev + curr, 4)).toBe(10);
  });

  test('sums without initial value (first element is the seed)', () => {
    expect([1, 2, 3].myReduce((prev, curr) => prev + curr)).toBe(6);
  });

  test('without initial value, callback starts at index 1', () => {
    const indices: number[] = [];
    [10, 20, 30].myReduce((prev, curr, i) => {
      indices.push(i);
      return prev + curr;
    });
    expect(indices).toEqual([1, 2]);
  });

  test('passes the array as the 4th argument', () => {
    const arr = [1, 2, 3];
    arr.myReduce((prev, _curr, _i, array) => {
      expect(array).toBe(arr);
      return prev;
    }, 0);
  });

  test('single element without initial value returns it without calling callback', () => {
    const cb = vi.fn();
    expect([42].myReduce(cb)).toBe(42);
    expect(cb).not.toHaveBeenCalled();
  });

  test('empty array without initial value throws TypeError', () => {
    expect(() => ([] as number[]).myReduce((prev, curr) => prev + curr)).toThrow(TypeError);
  });

  test('explicit undefined initial value is still an initial value', () => {
    // Callback runs for BOTH elements, with `undefined` as the first accumulator.
    const calls: unknown[] = [];
    [1, 2].myReduce<unknown>((prev, curr) => {
      calls.push(prev);
      return curr;
    }, undefined);
    expect(calls).toEqual([undefined, 1]);
  });

  test('sparse arrays skip holes', () => {
    // eslint-disable-next-line no-sparse-arrays
    expect([1, 2, , 4].myReduce((prev, curr) => prev + (curr ?? 100), 0)).toBe(7);
  });

  test('sparse array with a hole at index 0 and no initial value', () => {
    // eslint-disable-next-line no-sparse-arrays
    expect([, 1, 2].myReduce((prev, curr) => prev! + curr!)).toBe(3);
  });

  test('visits inherited indexed properties', () => {
    // eslint-disable-next-line no-sparse-arrays
    const arr = [1, , 3];
    Object.setPrototypeOf(arr, Object.create(Array.prototype, { 1: { value: 20 } }));
    const expected = Array.prototype.reduce.call(arr, (a, b) => a + b, 0);
    expect(expected).toBe(24);
    expect(arr.myReduce((prev, curr) => prev + curr!, 0)).toBe(24);
  });

  test('sparse array of only holes without initial value throws', () => {
    expect(() => new Array(3).myReduce((prev, curr) => prev + curr)).toThrow(TypeError);
  });
});
