
export default function debounce<T extends (...args: any[]) => any>(
	func: T,
	wait: number,
) {
	let timerID: ReturnType<typeof setTimeout> | null = null;

	return function (this: unknown, ...args: Parameters<T>) {
		if (timerID) clearTimeout(timerID);

		timerID = setTimeout(() => {
			timerID = null;
			func.apply(this, args);
		}, wait);
	};
}