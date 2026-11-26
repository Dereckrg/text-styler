import testStringSample from '../testStringSample.js';

function indexOfEscapeCode(string = '', start = 0) {
	for (let i = start; i < string.length; i++) {
		if (string.charCodeAt(i) === 27) {
			return i;
		}
	}

	return -1;
}

function lengthIndexOf(text = '') {
	let start = indexOfEscapeCode(text);

	if (start === -1) return text.length;

	let length = start;

	for (let i = start + 1; i < text.length; i++) {
		let charCode = text.charCodeAt(i);

		if (charCode === 91) {
			// '['
			charCode = text.charCodeAt(++i);

			if (charCode >= 48 && charCode <= 57) {
				while (i < text.length) {
					charCode = text.charCodeAt(++i);

					if ((charCode < 48 || charCode > 57) && charCode !== 59) {
						break;
					}
				}
			}
		}

		i++;
		let nextCode = -1;

		for (let j = i; j < text.length; j++) {
			if (text.charCodeAt(j) === 27) {
				nextCode = j;
				break;
			}
		}

		if (nextCode === -1) {
			nextCode = text.length;
		}

		length += nextCode - i;
		i = nextCode;
	}

	return length;
}

export default () => lengthIndexOf(testStringSample);
