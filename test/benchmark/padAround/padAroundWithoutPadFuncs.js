import { length } from '../length/lengthStringComparison.js';
import testStringSample from '../testStringSample.js';

function padAroundWithoutPadFuncs(text = '', maxLength = 0, fillString = '') {
	if (!fillString) return text;

	const textLength = length(text);
	if (maxLength <= textLength) return text;

	let firstPadding = '';
	let lastPadding = '';

	if ((maxLength - textLength) % 2 === 0) {
		firstPadding = lastPadding = fillString.repeat(
			(maxLength - textLength) / 2
		);
	} else {
		lastPadding = fillString.repeat((maxLength - textLength - 1) / 2);
		firstPadding = lastPadding + fillString;
	}

	let firstPaddingIndex = 0;
	let lastPaddingIndex = text.length;

	if (text.charCodeAt(0) === 27) {
		for (let i = 1; i < text.length; i++) {
			const charCode = text.charCodeAt(i);

			if ((charCode < 48 || charCode > 57) && charCode !== 59) {
				if (text.charCodeAt(i + 1) !== 27) {
					firstPaddingIndex = i + 1;
					break;
				}
			}
		}
	}

	for (let i = text.length - 1; i > 0; i--) {
		const charCode = text.charCodeAt(i);

		if (charCode === 27) {
			let reachedFinalCode = false;

			for (let j = i + 2; j < lastPaddingIndex; j++) {
				const charCode = text.charCodeAt(j);

				if ((charCode < 48 || charCode > 57) && charCode !== 59) {
					if (text[j + 1] && text.charCodeAt(j + 1) !== 27) {
						reachedFinalCode = true;
					}

					break;
				}
			}

			if (reachedFinalCode) break;
			lastPaddingIndex = i;
		}
	}

	return (
		text.slice(0, firstPaddingIndex) +
		firstPadding +
		text.slice(firstPaddingIndex, lastPaddingIndex) +
		lastPadding +
		text.slice(lastPaddingIndex)
	);
}

export default () => padAroundWithoutPadFuncs(testStringSample, 40, '*');
