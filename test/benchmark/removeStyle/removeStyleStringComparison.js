import testStringSample from '../testStringSample.js';

function removeStyle(text = '') {
	const start = text.indexOf('\x1B');
	if (start === -1) return text;

	let cleanText = text.slice(0, start);
	let inEscapeCode = true;

	for (let i = start + 1; i < text.length; i++) {
		const charCode = text.charCodeAt(i);

		if (inEscapeCode) {
			if (charCode === 109) {
				inEscapeCode = false;
			}
		} else if (charCode === 27) {
			inEscapeCode = true;
		} else {
			cleanText += text[i];
		}
	}

	return cleanText;
}

export default () => removeStyle(testStringSample);
