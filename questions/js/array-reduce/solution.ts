// tsconfig has `moduleDetection: "force"`, so this file is a module: augment the
// global Array explicitly, otherwise `interface Array<T>` is just a local type.
declare global {
	interface Array<T> {
		// Overloads mirror lib.d.ts: without an initial value the accumulator is a T.
		myReduce(
			callbackFn: (previousValue: T, currentValue: T, currentIndex: number, array: T[]) => T,
		): T;
		myReduce<U>(
			callbackFn: (previousValue: U, currentValue: T, currentIndex: number, array: T[]) => U,
			initialValue: U,
		): U;
	}
}

export { };

Array.prototype.myReduce = function <T, U>(
	this: T[],
	callbackFn: (previousValue: U, currentValue: T, currentIndex: number, array: T[]) => U,
	initialValue?: U,
): U {
	let accumulatorSet = arguments.length >= 2;
	let accumulator = initialValue as U;

	for (let i = 0; i < this.length; i++) {
		if (!Object.hasOwn(this, i)) continue;

		if (!accumulatorSet) {
			accumulator = this[i] as unknown as U;
			accumulatorSet = true;
		} else {
			accumulator = callbackFn(accumulator, this[i], i, this);
		}
	}

	if (!accumulatorSet) {
		throw new TypeError('Reduce of empty array with no initial value');
	}

	return accumulator;
};