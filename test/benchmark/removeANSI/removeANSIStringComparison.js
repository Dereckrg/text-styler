import testStringSample from '../testStringSample.js';

function removeANSIEscapeCodes(text = '') {
	const start = text.indexOf('\x1B');
	if (start === -1) return text;

	let cleanText = '';

	for (let i = start; i < text.length; i++) {
		let charCode = text.charCodeAt(i);

		if (charCode === 27) {
			charCode = text.charCodeAt(++i);

			if (charCode === 91) {
				charCode = text.charCodeAt(++i);

				if (charCode >= 48 && charCode <= 57) {
					for (++i; i < text.length; i++) {
						const charCode = text.charCodeAt(i);

						if ((charCode < 48 || charCode > 57) && charCode !== 59) {
							break;
						}
					}
				}
			}
		} else {
			cleanText += text[i];
		}
	}

	return cleanText;
}

export default () => removeANSIEscapeCodes(testStringSample);
