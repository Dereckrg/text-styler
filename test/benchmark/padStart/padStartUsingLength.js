import { length } from '../length/lengthStringComparison.js';
import testStringSample from '../testStringSample.js';

function padStartUsingLength(text = '', maxLength = 0, fillString = '') {
	if (!fillString) return text;

	const textLength = length(text);
	if (maxLength <= textLength) return text;

	const padding = fillString.repeat(maxLength - textLength);

	if (text.charAt(0) !== 27) return padding + text;

	for (let i = 1; i < text.length; i++) {
		const charCode = text.charCodeAt(i);

		if ((charCode < 48 || charCode > 57) && charCode !== 59) {
			if (text.charCodeAt(i + 1) !== 27) {
				return text.slice(0, i + 1) + padding + text.slice(i + 1);
			}
		}
	}
}

export default () => padStartUsingLength(testStringSample, 40, '*');
