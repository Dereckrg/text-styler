import { length } from '../length/lengthStringComparison.js';
import testStringSample from '../testStringSample.js';

function padEndIndexOf(text = '', maxLength = 0, fillString = '') {
	if (!fillString) return text;

	const textLength = length(text);
	if (maxLength <= textLength) return text;

	const padding = fillString.repeat(maxLength - textLength);
	let lastEscapeCode = text.lastIndexOf('\x1B');
	if (lastEscapeCode === -1) return text + fillString;

	while (lastEscapeCode > 0) {
		const prevEscapeCode = text.lastIndexOf('\x1B', lastEscapeCode - 1);
		if (prevEscapeCode === -1) break;

		let reachedLastCode = false;

		for (let i = prevEscapeCode + 2; i < lastEscapeCode; i++) {
			const charCode = text.charCodeAt(i);

			if ((charCode < 48 || charCode > 57) && charCode !== 59) {
				if (i + 1 === lastEscapeCode) {
					lastEscapeCode = prevEscapeCode;
				} else {
					reachedLastCode = true;
				}

				break;
			}
		}

		if (reachedLastCode) break;
	}

	return text.slice(0, lastEscapeCode) + padding + text.slice(lastEscapeCode);
}

export default () => padEndIndexOf(testStringSample, 40, '*');
