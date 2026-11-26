import testStringSample from '../testStringSample.js';

function removeANSIEscapeCodesBuffer(text = '') {
	const start = text.indexOf('\x1B');
	if (start === -1) return text;

	const cleanText = new Array(text.length);
	let bufferIndex = 0;

	for (let i = start; i < text.length; i++) {
		const char = text[i];

		if (char === '\x1B') {
			const nextChar = text[++i];

			if (nextChar === '[') {
				const nextChar = text[++i];

				if (nextChar === '{') {
					for (++i; i < text.length; i++) {
						const char = text[i];

						if (char === '}') {
							const nextChar = text[++i];
							if (nextChar !== ';') break;
						}
					}
				} else {
					const charCode = nextChar.charCodeAt(0);

					if (charCode >= 48 && charCode <= 57) {
						for (++i; i < text.length; i++) {
							const char = text[i];

							if (char === 'J' || char === 'K' || char === 'm') {
								break;
							}
						}
					}
				}
			}
		} else {
			cleanText[bufferIndex] = char;
			bufferIndex++;
		}
	}

	return cleanText.join('');
}

export default () => removeANSIEscapeCodesBuffer(testStringSample);
