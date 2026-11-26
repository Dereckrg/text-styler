import runBenchmaker, { textStyleTest } from '../runBechmark.js';

runBenchmaker('color name', () => textStyleTest.red('This is a red text'));
