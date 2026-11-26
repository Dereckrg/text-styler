import { performance } from 'node:perf_hooks';
// import v8 from 'node:v8';
import { TextStyler } from '../../TextStylerTest.js';

export const textStyleTest = new TextStyler();

const sample =
	'ABC\x1B[100mABC\x1B[100m\x1B[100m\x1B[100mABC\x1B[100m\x1B[100m\x1B[0mABC\x1B[100mABC\x1B[100m\x1B[100m\x1B[100mABC\x1B[100m\x1B[100m\x1B[0mABC\x1B[100mABC\x1B[100m\x1B[100m\x1B[100mABC\x1B[100m\x1B[100m\x1B[0m';

function runBenchmaker(testName = '', func = () => {}, cycles = 5) {
	console.log('-'.repeat(60));
	console.log(' '.repeat((60 - testName.length) / 2) + testName.toUpperCase());
	console.log('-'.repeat(60));

	console.log('Warning up...\n');

	for (let i = 0; i < 10000; i++) {
		performance.now();
		// v8.getHeapStatistics();
		// func(sample);
	}

	const singleRunStart = performance.now();
	let result = func(sample);
	const singleRunEnd = performance.now();

	console.log(
		'Single run time:'.padEnd(40, ' '),
		`${(singleRunEnd - singleRunStart).toFixed(4)}ms`
	);

	// const singleRunMemoryStart = v8.getHeapStatistics().total_allocated_bytes;
	// result = func(sample);
	// const singleRunMemoryEnd = v8.getHeapStatistics().total_allocated_bytes;

	// console.log(
	// 	'Memory used:'.padEnd(40, ' '),
	// 	`${singleRunMemoryEnd - singleRunMemoryStart}bytes`
	// );

	console.log('result:', result);

	for (let t = 1; t <= cycles; t++) {
		const runs = 10 * 10 ** t;
		const executionTimes = [];
		// const memoryUsage = [];

		for (let i = 0; i < 10; i++) {
			const loopStart = performance.now();

			for (let i = 0; i < runs; i++) {
				func(sample);
			}

			const loopEnd = performance.now();
			executionTimes.push(loopEnd - loopStart);
		}

		executionTimes.sort();

		const timeAvg = executionTimes.reduce((total, cur) => total + cur, 0) / 10;

		console.log(
			`Loop ${runs} run time:`.padEnd(40, ' '),
			`P50: ${executionTimes[4].toFixed(4)}ms`.padEnd(16, ' '),
			`P99: ${executionTimes[9].toFixed(4)}ms`.padEnd(16, ' '),
			`Avg: ${timeAvg.toFixed(4)}ms`.padEnd(16, ' '),
			`Avg per exec: ${(timeAvg / runs).toFixed(10)}ms`
		);

		// for (let i = 0; i < 10; i++) {
		// 	const loopStart = v8.getHeapStatistics().total_allocated_bytes;

		// 	for (let i = 0; i < runs; i++) {
		// 		func(sample);
		// 	}

		// 	const loopEnd = v8.getHeapStatistics().total_allocated_bytes;
		// 	memoryUsage.push(loopEnd - loopStart);
		// }

		// memoryUsage.sort();

		// const memAvg = memoryUsage.reduce((total, cur) => total + cur, 0) / 10;

		// console.log(
		// 	`Loop ${runs} memory usage:`.padEnd(40, ' '),
		// 	`P50: ${(memoryUsage[4] / 1000).toFixed(4)} kbs`.padEnd(24, ' '),
		// 	`P99: ${(memoryUsage[9] / 1000).toFixed(4)} kbs`.padEnd(24, ' '),
		// 	`Avg: ${(memAvg / 1000).toFixed(4)} kbs`
		// );
	}

	const singleOptRunStart = performance.now();
	func(sample);
	const singleOptRunEnd = performance.now();

	console.log(
		'Single run optimized time:'.padEnd(40, ' '),
		`${(singleOptRunEnd - singleOptRunStart).toFixed(4)}ms`
	);
}

export default runBenchmaker;
