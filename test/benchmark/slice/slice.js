import testStringSample from '../testStringSample.js';

function slice(text = '', start = 0, end = text.length) {
	let textIndex = -1;
	let slicedText = '';
	let escapeCode = '';
	let hasToReset = false;

	for (let i = 0; i < text.length; i++) {
		const charCode = text.charCodeAt(i);
		// 'ABC\x1B[100mABC\x1B[100m\x1B[100m\x1B[100mABC\x1B[100m\x1B[100m\x1B[0mABC\x1B[100mABC\x1B[100m\x1B[100m\x1B[100mABC\x1B[100m'
		if (escapeCode) {
			escapeCode += text[i];

			if (
				(charCode < 48 || charCode > 57) &&
				charCode !== 59 &&
				charCode !== 91
			) {
				slicedText += escapeCode;
				hasToReset = escapeCode !== '\x1B[0m';
				escapeCode = '';
			}
		} else if (charCode === 27) {
			escapeCode += text[i];
		} else {
			textIndex++;

			if (textIndex >= start && textIndex < end) {
				slicedText += text[i];
			}

			if (textIndex + 1 === end) {
				if (hasToReset) {
					slicedText += '\x1B[0m';
				}

				break;
			}
		}
	}

	return slicedText;
}

export default () => slice(testStringSample, 0, 6);
