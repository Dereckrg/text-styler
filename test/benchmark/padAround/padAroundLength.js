import { length } from '../length/lengthStringComparison.js';
import { padEndUsingLength } from '../padEnd/padEndUsingLength.js';
import { padStartIndexOf } from '../padStart/padStartIndexOf.js';
import testStringSample from '../testStringSample.js';

function padAroundLength(text = '', maxLength = 0, fillString = '') {
	const textLength = length(text);
	const padding = maxLength - textLength;
	const padStart = padStartIndexOf(text, textLength + padding / 2, fillString);

	return padEndUsingLength(padStart, maxLength, fillString);
}

export default () => padAroundLength(testStringSample, 40, '*');
