import runBenchmaker from '../runBechmark.js';
import path from 'node:path';

runBenchmaker(
	[
		{
			testName: 'Pad around using remove style',
			filePath: path.resolve(import.meta.dirname, 'padAroundRemoveStyle.js')
		},
		{
			testName: 'Pad around using length',
			filePath: path.resolve(import.meta.dirname, 'padAroundLength.js')
		},
		{
			testName: 'Pad around without using pad funcs',
			filePath: path.resolve(import.meta.dirname, 'padAroundWithoutPadFuncs.js')
		}
	],
	4
);
