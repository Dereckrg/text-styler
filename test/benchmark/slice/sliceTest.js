import runBenchmaker from '../runBechmark.js';
import path from 'node:path';

runBenchmaker([
	{
		testName: 'Slice string comparison',
		filePath: path.resolve(import.meta.dirname, 'slice.js')
	},
	{
		testName: 'Slice charCodeAt',
		filePath: path.resolve(import.meta.dirname, 'sliceCharCodeAt.js')
	}
]);
