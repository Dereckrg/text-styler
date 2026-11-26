import path from 'node:path';
import { Worker } from 'node:worker_threads';
import { performance } from 'node:perf_hooks';

const workerPath = path.resolve(import.meta.dirname, 'benchmarkWorker.js');

async function runBenchmaker(
	tests = [{ testName: '', filePath: '' }],
	cycles = 5
) {
	console.log('-'.repeat(60));
	console.log(' '.repeat(25) + 'BENCHMARK');
	console.log('-'.repeat(60));
	console.log('Running tests...\n');

	const testTimeStart = performance.now();
	const results = [];

	for (let test of tests) {
		const result = await new Promise((resolve, reject) => {
			const worker = new Worker(workerPath, {
				workerData: { ...test, cycles }
			});

			worker.on('message', (result) => resolve(result));

			worker.on('error', (err) => {
				console.log(err);
				reject();
			});
		});

		results.push(result);
	}

	const testTimeEnd = performance.now();

	console.log('[TEST RETURNS]');

	for (let result of results) {
		console.log(result.testName.padEnd(40, ' '), result.funcReturn, [
			result.funcReturn
		]);
	}

	console.log('\n[SINGLE RUN TIME]');

	for (let result of results) {
		console.log(
			result.testName.padEnd(40, ' '),
			`${result.singleRunTime.toFixed(4)}ms`
		);
	}

	console.log('\n[SINGLE RUN OPTIMIZE CODE TIME]');

	for (let result of results) {
		console.log(
			result.testName.padEnd(40, ' '),
			`${result.singleOptRunTime.toFixed(4)}ms`
		);
	}

	for (let i = 0; i < cycles; i++) {
		console.log(`\n[LOOP ${10 ** (i + 2)} RUN TIME]`);

		for (let result of results) {
			const run = result.runs[i];

			console.log(
				result.testName.padEnd(40, ' '),
				`P50: ${run.p50.toFixed(4)}ms`.padEnd(16, ' '),
				`P99: ${run.p99.toFixed(4)}ms`.padEnd(16, ' '),
				`Avg: ${run.timeAvg.toFixed(4)}ms`.padEnd(16, ' '),
				`Avg per exec: ${run.timeAvgPerExec.toFixed(10)}ms`
			);
		}
	}

	console.log(
		'\nTotal test time:'.padEnd(40),
		`${(testTimeEnd - testTimeStart).toFixed(4)}ms`
	);
}

export default runBenchmaker;
