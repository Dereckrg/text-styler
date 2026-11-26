import testStringSample from '../testStringSample.js';

function sliceCharCodeAt(text = '', start = 0, end = text.length) {
	let textIndex = -1;
	let slicedText = '';
	let hasToReset = false;

	for (let i = 0; i < text.length; i++) {
		let charCode = text.charCodeAt(i);

		if (charCode === 27) {
			let escapeCode = text[i++];
			charCode = text.charCodeAt(i);

			if (charCode === 91) {
				escapeCode += text[i++];

				while (i < text.length) {
					charCode = text.charCodeAt(i);
					escapeCode += text[i];

					if ((charCode < 48 || charCode > 57) && charCode !== 59) {
						break;
					}

					i++;
				}

				slicedText += escapeCode;
			} else {
				slicedText += escapeCode + text[i];
			}

			hasToReset = escapeCode !== '\x1B[0m';
			escapeCode = '';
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

export default () => sliceCharCodeAt(testStringSample, 0, 6);
