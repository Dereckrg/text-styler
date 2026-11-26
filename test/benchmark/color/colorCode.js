import runBenchmaker, { textStyleTest } from '../runBechmark.js';

runBenchmaker('color code', () => textStyleTest.redCode('This is a red text'));
