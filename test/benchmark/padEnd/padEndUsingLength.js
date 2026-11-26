import { length } from '../length/lengthStringComparison.js';
import testStringSample from '../testStringSample.js';

export function padEndUsingLength(text = '', maxLength = 0, fillString = '') {
	if (!fillString) return text;

	const textLength = length(text);
	if (maxLength <= textLength) return text;

	const padding = fillString.repeat(maxLength - textLength);
	let lastEscapeCode = text.length;

	for (let i = text.length - 1; i > 0; i--) {
		const charCode = text.charCodeAt(i);

		if (charCode === 27) {
			for (let j = i + 2; j < lastEscapeCode; j++) {
				const charCode = text.charCodeAt(j);

				if ((charCode < 48 || charCode > 57) && charCode !== 59) {
					if (j + 1 !== lastEscapeCode) {
						return (
							text.slice(0, lastEscapeCode) +
							padding +
							text.slice(lastEscapeCode)
						);
					}
				}
			}

			lastEscapeCode = i;
		}
	}

	return text + padding;
}

export default () => padEndUsingLength(testStringSample, 40, '*');
