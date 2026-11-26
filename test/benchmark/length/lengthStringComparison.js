import testStringSample from '../testStringSample.js';

export function length(text = '') {
	const start = text.indexOf('\x1B');
	if (start === -1) return text.length;

	let length = start;

	for (let i = start; i < text.length; i++) {
		const charCode = text.charCodeAt(i);

		if (charCode === 27) {
			while (i < text.length) {
				let charCode = text.charCodeAt(++i);

				if (charCode === 91) {
					charCode = text.charCodeAt(++i);

					if (charCode >= 48 && charCode <= 57) {
						while (i < text.length) {
							charCode = text.charCodeAt(++i);

							if ((charCode < 48 || charCode > 57) && charCode !== 59) {
								break;
							}
						}

						break;
					} else {
						break;
					}
				} else {
					break;
				}
			}
		} else {
			length++;
		}
	}

	return length;
}

export default () => length(testStringSample);
