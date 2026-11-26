import runBenchmaker from '../runBechmark.js';
import path from 'node:path';

runBenchmaker([
	{
		testName: 'Remove ANSI string comparison',
		filePath: path.resolve(import.meta.dirname, 'removeANSIStringComparison.js')
	},
	{
		testName: 'Remove ANSI regex',
		filePath: path.resolve(import.meta.dirname, 'removeANSIRegex.js')
	},
	{
		testName: 'Remove ANSI regex full',
		filePath: path.resolve(import.meta.dirname, 'removeANSIRegexFull.js')
	}
	// {
	// 	testName: 'Remove ANSI buffer',
	// 	filePath: path.resolve(import.meta.dirname, 'removeANSIBuffer.js')
	// }
]);
