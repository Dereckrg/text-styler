import { removeStyleRegex } from '../removeStyle/removeStyleRegex.js';
import testStringSample from '../testStringSample.js';

function padEndRemoveStyle(text = '', maxLength = 0, fillString = '') {
	if (!fillString) return text;

	const textLength = removeStyleRegex(text).length;
	if (maxLength <= textLength) return text;

	const padding = fillString.repeat(maxLength - textLength);

	let lastEscapeCode = text.length;

	for (let i = text.length - 1; i > 0; i--) {
		const char = text[i];

		if (char === '\x1B') {
			for (let j = i + 1; j < lastEscapeCode; j++) {
				const char = text[j];

				if (char === 'm' && text[j + 1] && text[j + 1] !== '\x1B') {
					return (
						text.slice(0, lastEscapeCode) + padding + text.slice(lastEscapeCode)
					);
				}
			}

			lastEscapeCode = i;
		}
	}

	return text + padding;
}

export default () => padEndRemoveStyle(testStringSample, 40, '*');
