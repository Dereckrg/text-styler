import { length } from '../length/lengthStringComparison.js';
import testStringSample from '../testStringSample.js';

export function padStartIndexOf(text = '', maxLength = 0, fillString = '') {
	if (!fillString) return text;

	const textLength = length(text);
	if (maxLength <= textLength) return text;

	const padding = fillString.repeat(maxLength - textLength);

	if (text.charAt(0) !== 27) return padding + text;

	const codeIndex = text.indexOf('\x1B', 1);

	if (codeIndex === -1) {
		return padding + text;
	} else {
		return text.slice(0, codeIndex) + padding + text.slice(codeIndex + 1);
	}
}

export default () => padStartIndexOf(testStringSample, 40, '*');
