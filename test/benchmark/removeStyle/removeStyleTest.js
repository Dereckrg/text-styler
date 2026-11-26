import runBenchmaker from '../runBechmark.js';
import path from 'node:path';

runBenchmaker([
	{
		testName: 'Remove style string comparison',
		filePath: path.resolve(
			import.meta.dirname,
			'removeStyleStringComparison.js'
		)
	},
	{
		testName: 'Remove style index of',
		filePath: path.resolve(import.meta.dirname, 'removeStyleIndexOf.js')
	},
	{
		testName: 'Remove style regex',
		filePath: path.resolve(import.meta.dirname, 'removeStyleRegex.js')
	}
]);
