import { removeStyleRegex } from '../removeStyle/removeStyleRegex.js';
import testStringSample from '../testStringSample.js';

function padStartRemoveStyle(text = '', maxLength = 0, fillString = '') {
	if (!fillString) return text;

	const textLength = removeStyleRegex(text).length;
	if (maxLength <= textLength) return text;

	const padding = fillString.repeat(maxLength - textLength);

	if (text[0] !== '\x1B') return padding + text;

	for (let i = 1; i < text.length; i++) {
		const char = text[i];

		if (char === 'm') {
			if (text[i + 1] !== '\x1B') {
				return text.slice(0, i + 1) + padding + text.slice(i + 1);
			}
		}
	}
}

export default () => padStartRemoveStyle(testStringSample, 40, '*');
