import runBenchmaker from '../runBechmark.js';
import path from 'node:path';

runBenchmaker(
	[
		{
			testName: 'Pad end using remove style',
			filePath: path.resolve(import.meta.dirname, 'padEndRemoveStyle.js')
		},
		{
			testName: 'Pad end using length',
			filePath: path.resolve(import.meta.dirname, 'padEndUsingLength.js')
		},
		{
			testName: 'Pad end using indexOf',
			filePath: path.resolve(import.meta.dirname, 'padEndIndexOf.js')
		}
	],
	4
);
