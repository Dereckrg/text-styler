import runBenchmaker from '../runBechmark.js';
import path from 'node:path';

runBenchmaker(
	[
		{
			testName: 'Pad start using remove style',
			filePath: path.resolve(import.meta.dirname, 'padStartRemoveStyle.js')
		},
		{
			testName: 'Pad start using length',
			filePath: path.resolve(import.meta.dirname, 'padStartUsingLength.js')
		},
		{
			testName: 'Pad start using indexOf',
			filePath: path.resolve(import.meta.dirname, 'padStartIndexOf.js')
		}
	],
	4
);
