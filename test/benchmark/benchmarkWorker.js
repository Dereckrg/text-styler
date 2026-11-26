import { workerData, parentPort } from 'node:worker_threads';
import { performance } from 'node:perf_hooks';
import { pathToFileURL } from 'node:url';

const { filePath, cycles, testName } = workerData;
const func = (await import(pathToFileURL(filePath))).default;
const results = {
	testName,
	runs: []
};

for (let i = 0; i < 10000; i++) {
	performance.now();
}

const singleRunStart = performance.now();
let funcReturn = func();
const singleRunEnd = performance.now();
results.funcReturn = funcReturn;
results.singleRunTime = singleRunEnd - singleRunStart;

for (let t = 1; t <= cycles; t++) {
	const runs = 10 ** (t + 1);
	const executionTimes = [];

	for (let i = 0; i < 10; i++) {
		const loopStart = performance.now();

		for (let i = 0; i < runs; i++) {
			func();
		}

		const loopEnd = performance.now();
		executionTimes.push(loopEnd - loopStart);
	}

	executionTimes.sort();
	const timeAvg = executionTimes.reduce((total, cur) => total + cur, 0) / 10;

	results.runs.push({
		time: runs,
		executionTimes,
		p50: executionTimes[4],
		p99: executionTimes[9],
		timeAvg,
		timeAvgPerExec: timeAvg / runs
	});
}

const singleOptRunStart = performance.now();
func();
const singleOptRunEnd = performance.now();

results.singleOptRunTime = singleOptRunEnd - singleOptRunStart;
parentPort.postMessage(results);
