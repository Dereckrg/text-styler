import testStringSample from '../testStringSample.js';

function removeStyleIndexOf(text = '') {
	let cleanText = '';
	let startIndex = 0;
	const lastIndex = text.length - 1;

	while (startIndex < lastIndex) {
		let ansiIndex = -1;

		for (let i = startIndex; i < text.length; i++) {
			if (text.charCodeAt(i) === 27) {
				ansiIndex = i;
				break;
			}
		}

		if (ansiIndex === -1) {
			if (startIndex === 0) {
				return text;
			} else {
				cleanText += text.slice(startIndex);
				break;
			}
		}

		cleanText += text.slice(startIndex, ansiIndex);
		let ansiEnd = -1;

		for (let i = ansiIndex + 1; i < text.length; i++) {
			if (text.charCodeAt(i) === 109) {
				ansiEnd = i;
				break;
			}
		}

		if (ansiEnd === -1) break;
		startIndex = ansiEnd + 1;
	}

	return cleanText;
}

export default () => removeStyleIndexOf(testStringSample);
