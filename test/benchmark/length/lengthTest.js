import runBenchmaker from '../runBechmark.js';
import path from 'node:path';

runBenchmaker([
	{
		testName: 'length string comparison',
		filePath: path.resolve(import.meta.dirname, 'lengthStringComparison.js')
	},
	{
		testName: 'length index of',
		filePath: path.resolve(import.meta.dirname, 'lengthIndexOf.js')
	},
	{
		testName: 'length regex',
		filePath: path.resolve(import.meta.dirname, 'lengthRegex.js')
	}
]);
