import reference from './terminalStyleReference.js';

const ANSI_STYLE_REGEX = /\x1B(?:\[[0-9;]*m|c)/g;
const ANSI_REGEX = /\x1B(?:c|s|u|\[(?:[0-9;]*[mJKABCDH]))/g;

const setMode = Symbol('setMode');
const setForeground = Symbol('setForeground');
const setBackground = Symbol('setBackground');

//Plane is the code for foreground colors (38) and background colors (48)
function resolveColorFunctionArguments(plane = 38, ...args) {
	let color = '';
	let text = undefined;

	if (args.length === 3) {
		color = `\x1B[${plane};2;${args[0]};${args[1]};${args[2]}m`;
	} else if (args.length === 4) {
		text = args[0];
		color = `\x1B[${plane};2;${args[1]};${args[2]};${args[3]}m`;
	} else {
		let colorArg;

		if (args.length === 1) {
			colorArg = args[0];
		} else if (args.length === 2) {
			text = args[0];
			colorArg = args[1];
		}

		if (typeof colorArg === 'number') {
			color = `\x1B[${plane};5;${colorArg}m`;
		} else if (typeof colorArg === 'string') {
			const hex = colorArg.length < 7 ? colorArg.padStart(7, '0') : colorArg;
			const red = Number('0x' + hex[1] + hex[2]);
			const green = Number('0x' + hex[3] + hex[4]);
			const blue = Number('0x' + hex[5] + hex[6]);

			color = `\x1B[${plane};2;${red};${green};${blue}m`;
		}
	}

	return [color, text];
}

class Background {
	#setBackgroundFunc;

	intense = {
		black: (text) => this.#setBackgroundFunc('\x1b[100m', text),
		blue: (text) => this.#setBackgroundFunc('\x1b[104m', text),
		cyan: (text) => this.#setBackgroundFunc('\x1b[106m', text),
		gray: (text) => this.#setBackgroundFunc('\x1b[100m', text),
		green: (text) => this.#setBackgroundFunc('\x1b[102m', text),
		magenta: (text) => this.#setBackgroundFunc('\x1b[105m', text),
		red: (text) => this.#setBackgroundFunc('\x1b[101m', text),
		white: (text) => this.#setBackgroundFunc('\x1b[107m', text),
		yellow: (text) => this.#setBackgroundFunc('\x1b[103m', text)
	};

	constructor(setBackgroundFunc = () => {}) {
		this.#setBackgroundFunc = setBackgroundFunc;
	}

	black = (text) => this.#setBackgroundFunc('\x1b[40m', text);
	blue = (text) => this.#setBackgroundFunc('\x1b[44m', text);
	cyan = (text) => this.#setBackgroundFunc('\x1b[46m', text);
	gray = (text) => this.#setBackgroundFunc('\x1b[100m', text);
	green = (text) => this.#setBackgroundFunc('\x1b[42m', text);
	magenta = (text) => this.#setBackgroundFunc('\x1b[45m', text);
	red = (text) => this.#setBackgroundFunc('\x1b[41m', text);
	white = (text) => this.#setBackgroundFunc('\x1b[47m', text);
	yellow = (text) => this.#setBackgroundFunc('\x1b[43m', text);

	color(...args) {
		const [color, text] = resolveColorFunctionArguments(48, ...args);
		return this.#setBackgroundFunc(color, text);
	}
}

class TextStyler {
	background = new Background((color, text) =>
		this[setBackground](color, text)
	);

	intense = {
		black: (text) => this[setForeground]('\x1b[90m', text),
		blue: (text) => this[setForeground]('\x1b[94m', text),
		cyan: (text) => this[setForeground]('\x1b[96m', text),
		gray: (text) => this[setForeground]('\x1b[90m', text),
		green: (text) => this[setForeground]('\x1b[92m', text),
		magenta: (text) => this[setForeground]('\x1b[95m', text),
		red: (text) => this[setForeground]('\x1b[91m', text),
		white: (text) => this[setForeground]('\x1b[97m', text),
		yellow: (text) => this[setForeground]('\x1b[93m', text)
	};

	[setMode](modeCode, text) {
		if (text === undefined) {
			return new TextStylerChain({ mode: modeCode });
		} else {
			return `${modeCode}${text}${'\x1B[0m'}`;
		}
	}

	[setForeground](colorCode, text) {
		if (text === undefined) {
			return new TextStylerChain({ foreground: colorCode });
		} else {
			return `${colorCode}${text}${'\x1B[0m'}`;
		}
	}

	[setBackground](colorCode, text) {
		if (text === undefined) {
			return new TextStylerChain({ background: colorCode });
		} else {
			return `${colorCode}${text}${'\x1B[0m'}`;
		}
	}

	blink = (text) => this[setMode]('\x1B[5m', text);
	bold = (text) => this[setMode]('\x1b[1m', text);
	dim = (text) => this[setMode]('\x1b[2m', text);
	doubleUnderscore = (text) => this[setMode]('\x1B[21m', text);
	hidden = (text) => this[setMode]('\x1b[8m', text);
	italic = (text) => this[setMode]('\x1B[3m', text);
	reverse = (text) => this[setMode]('\x1b[7m', text);
	strikethrough = (text) => this[setMode]('\x1B[9m', text);
	underscore = (text) => this[setMode]('\x1b[4m', text);

	black = (text) => this[setForeground]('\x1b[30m', text);
	blue = (text) => this[setForeground]('\x1b[34m', text);
	cyan = (text) => this[setForeground]('\x1b[36m', text);
	gray = (text) => this[setForeground]('\x1b[90m', text);
	green = (text) => this[setForeground]('\x1b[32m', text);
	magenta = (text) => this[setForeground]('\x1b[35m', text);
	red = (text) => this[setForeground]('\x1b[31m', text);
	white = (text) => this[setForeground]('\x1b[37m', text);
	yellow = (text) => this[setForeground]('\x1b[33m', text);

	color(...args) {
		const [color, text] = resolveColorFunctionArguments(38, ...args);
		return this[setForeground](color, text);
	}

	applyStyle({ text = '', textColor = '', bgColor = '', mode = '' } = {}) {
		let textMode = '';

		if (mode) {
			if (Array.isArray(mode)) {
				textMode = mode.reduce((modes, mode) => {
					return modes + (reference.mode[mode] || '');
				}, '');
			} else {
				textMode = reference.mode[mode] || '';
			}
		}

		if (textColor) {
			if (Array.isArray(textColor)) {
				textColor = `\x1B[38;2;${textColor[0]};${textColor[1]};${textColor[2]}m`;
			} else if (typeof textColor === 'number') {
				textColor = `\x1B[38;5;${textColor}m`;
			} else {
				textColor = reference.foreground[textColor] || '';
			}
		}

		if (bgColor) {
			if (Array.isArray(bgColor)) {
				bgColor = `\x1B[48;2;${bgColor[0]};${bgColor[1]};${bgColor[2]}m`;
			} else if (typeof bgColor === 'number') {
				bgColor = `\x1B[48;5;${bgColor}m`;
			} else {
				bgColor = reference.background[bgColor] || '';
			}
		}

		if (!textColor && !bgColor && !textMode) {
			return text;
		}

		return '\x1B[0m' + textColor + bgColor + textMode + text + '\x1B[0m';
	}

	length(text = '') {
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

	removeStyle(text = '') {
		if (text.indexOf('\x1B') === -1) return text;
		return text.replace(ANSI_STYLE_REGEX, '');
	}

	removeANSIEscapeCodes(text = '') {
		if (text.indexOf('\x1B') === -1) return text;
		return text.replace(ANSI_REGEX, '');
	}

	getANSIEscapeCodes(text = '') {
		const escapeCodes = [];
		const style = [];
		const cursor = [];
		const eraser = [];
		let escapeCode = '';

		for (let i = 0; i < text.length; i++) {
			const char = text[i];
			escapeCode = '';

			if (char === '\x1B') {
				escapeCode = char;
				const nextChar = text[++i];
				escapeCode += nextChar;

				if (nextChar === 'c') {
					eraser.push(escapeCode);
					escapeCodes.push(escapeCode);
				} else if (nextChar === '[') {
					const nextChar = text[++i];
					escapeCode += nextChar;

					if (nextChar === '{') {
						for (++i + 1; i < text.length; i++) {
							const char = text[i];
							escapeCode += char;

							if (char === '}') {
								const nextChar = text[++i];
								escapeCode += nextChar;

								if (nextChar !== ';') {
									cursor.push(escapeCode);
									escapeCodes.push(escapeCode);
									break;
								}
							}
						}
					} else if (!isNaN(+nextChar)) {
						const nextChar = text[++i];
						escapeCode += nextChar;

						if (nextChar === 'J' || nextChar === 'K') {
							eraser.push(escapeCode);
							escapeCodes.push(escapeCode);
						} else if (nextChar === 'm') {
							style.push(escapeCode);
							escapeCodes.push(escapeCode);
						} else {
							for (++i; i < text.length; i++) {
								const char = text[i];
								escapeCode += char;

								if (char === 'm') {
									style.push(escapeCode);
									escapeCodes.push(escapeCode);
									break;
								}
							}
						}
					} else {
						if (nextChar === 'K') {
							eraser.push(escapeCode);
							escapeCodes.push(escapeCode);
						} else {
							cursor.push(escapeCode);
							escapeCodes.push(escapeCode);
						}
					}
				}
			}
		}

		return {
			style,
			cursor,
			eraser,
			escapeCodes
		};
	}

	slice(text = '', start = 0, end = text.length) {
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

	padStart(text = '', maxLength = 0, fillString = '') {
		if (!fillString) return text;

		const textLength = this.length(text);
		if (maxLength <= textLength) return text;

		const padding = fillString.repeat(maxLength - textLength);

		if (text.charAt(0) !== 27) return padding + text;

		const codeIndex = text.indexOf('\x1B', 1);

		if (codeIndex === -1) {
			return padding + text;
		} else {
			return text.slice(0, codeIndex) + padding + text.slice(codeIndex + 1);
		}
	}

	padEnd(text = '', maxLength = 0, fillString = '') {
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

	padAround(text = '', maxLength = 0, fillString = '') {
		if (!fillString) return text;

		const textLength = this.length(text);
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
}

class TextStylerChain extends TextStyler {
	#foreground = '';
	#background = '';
	#mode = '';

	constructor({ foreground = '', background = '', mode = '' } = {}) {
		super();

		this.#foreground = foreground;
		this.#background = background;
		this.#mode = mode;
	}

	[setMode](modeCode = '', text = '') {
		this.#mode += modeCode;
		return text ? this.#returnText(text) : this;
	}

	[setForeground](colorCode = '', text = '') {
		this.#foreground = colorCode;
		return text ? this.#returnText(text) : this;
	}

	[setBackground](colorCode = '', text = '') {
		this.#background = colorCode;
		return text ? this.#returnText(text) : this;
	}

	#returnText(text = '') {
		return `${this.#mode}${this.#background}${this.#foreground}${text}${'\x1B[0m'}`;
	}
}

class Typer extends TextStyler {
	#text = '';

	constructor() {
		super();
	}

	[setMode](modeCode = '', text = '') {
		this.#text += modeCode + text;
		return this;
	}

	[setForeground](colorCode = '', text = '') {
		this.#text += colorCode + text;
		return this;
	}

	[setBackground](colorCode = '', text = '') {
		this.#text += colorCode + text;
		return this;
	}

	linebreak() {
		this.#text += '\n';
		return this;
	}

	reset(text = '') {
		this.#text += '\x1B[0m' + text;
		return this;
	}

	end() {
		return this.#text + '\x1B[0m';
	}
}

export { TextStyler, Background, Typer };
