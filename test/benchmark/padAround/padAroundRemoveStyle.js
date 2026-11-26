import { padEndUsingLength } from '../padEnd/padEndUsingLength.js';
import { padStartIndexOf } from '../padStart/padStartIndexOf.js';
import { removeStyleRegex } from '../removeStyle/removeStyleRegex.js';
import testStringSample from '../testStringSample.js';

function padAroundRemoveStyle(text = '', maxLength = 0, fillString = '') {
	const textLength = removeStyleRegex(text).length;
	const padding = maxLength - textLength;
	const padStart = padStartIndexOf(text, textLength + padding / 2, fillString);
	return padEndUsingLength(padStart, maxLength, fillString);
}

export default () => padAroundRemoveStyle(testStringSample, 40, '*');
