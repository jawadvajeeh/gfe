import debounce from './solution';

describe('debounce', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  test('does not call func before wait has elapsed', () => {
    const fn = vi.fn();
    const d = debounce(fn, 100);
    d();
    vi.advanceTimersByTime(99);
    expect(fn).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1);
    expect(fn).toHaveBeenCalledTimes(1);
  });

  test('rapid calls collapse into one, using the last call\'s args', () => {
    const fn = vi.fn();
    const d = debounce(fn, 100);
    d(1);
    d(2);
    d(3);
    vi.advanceTimersByTime(100);
    expect(fn).toHaveBeenCalledTimes(1);
    expect(fn).toHaveBeenCalledWith(3);
  });

  test('each call resets the timer', () => {
    const fn = vi.fn();
    const d = debounce(fn, 100);
    d();
    vi.advanceTimersByTime(50);
    d();
    vi.advanceTimersByTime(50);
    expect(fn).not.toHaveBeenCalled();
    vi.advanceTimersByTime(50);
    expect(fn).toHaveBeenCalledTimes(1);
  });

  test('passes multiple arguments through', () => {
    const fn = vi.fn();
    const d = debounce(fn, 10);
    d('a', 2, true);
    vi.advanceTimersByTime(10);
    expect(fn).toHaveBeenCalledWith('a', 2, true);
  });

  test('can fire again after a previous call has fired', () => {
    const fn = vi.fn();
    const d = debounce(fn, 10);
    d(1);
    vi.advanceTimersByTime(10);
    d(2);
    vi.advanceTimersByTime(10);
    expect(fn).toHaveBeenCalledTimes(2);
    expect(fn).toHaveBeenLastCalledWith(2);
  });

  test('wait of 0 still defers the call', () => {
    const fn = vi.fn();
    const d = debounce(fn, 0);
    d();
    expect(fn).not.toHaveBeenCalled();
    vi.advanceTimersByTime(0);
    expect(fn).toHaveBeenCalledTimes(1);
  });

  test('preserves `this` when used as a method', () => {
    const obj = {
      val: 5,
      result: 0,
      update: debounce(function (this: { val: number; result: number }) {
        this.result = this.val;
      }, 10),
    };
    obj.update();
    vi.advanceTimersByTime(10);
    expect(obj.result).toBe(5);
  });

  test('separate debounced functions have independent timers', () => {
    const a = vi.fn();
    const b = vi.fn();
    const da = debounce(a, 10);
    const db = debounce(b, 10);
    da();
    db();
    vi.advanceTimersByTime(10);
    expect(a).toHaveBeenCalledTimes(1);
    expect(b).toHaveBeenCalledTimes(1);
  });
});
