import reference from './terminalStyleReference.js';

const ANSI_STYLE_REGEX = /\x1B(?:\[[0-9;]*m|c)/g;

const ANSI_REGEX = /\x1B(?:c|s|u|\[(?:[0-9;]*[mJKABCDH]))/g;

// const ANSI_REGEX =
// 	/[\u001B\u009B](?:\[\{[^}]*\}(?:;\{[^}]*\})*|\[[()#;?]*(?:[0-9]{1,4}(?:;[0-9]{0,4})*)?[0-9A-ORZcf-nqry=><~]|\][^\u0007\u001B]*(?:\u0007|\u001B\\)|[78cDEHMNOPVWXZ\\^_])/g;

const setMode = Symbol('setMode');
const setForeground = Symbol('setForeground');
const setBackground = Symbol('setBackground');

const styleStrings = [
	reference.reset,
	...Object.values(reference.mode),
	...Object.values(reference.background),
	...Object.values(reference.foreground)
];

function indexOfEscapeCode(string = '', start = 0) {
	for (let i = start; i < string.length; i++) {
		if (string.charCodeAt(i) === 27) {
			return i;
		}
	}

	return -1;
}

function resolveColorFunctionArguments(plane = '', ...args) {
	const code = plane === 'foreground' ? '38' : '48';
	let color = '';
	let text = undefined;

	if (args.length === 3) {
		color = `\x1B[${code};2;${args[0]};${args[1]};${args[2]}m`;
	} else if (args.length === 4) {
		text = args[0];
		color = `\x1B[${code};2;${args[1]};${args[2]};${args[3]}m`;
	} else {
		let colorArg;

		if (args.length === 1) {
			colorArg = args[0];
		} else if (args.length === 2) {
			text = args[0];
			colorArg = args[1];
		}

		if (typeof colorArg === 'number') {
			color = `\x1B[${code};5;${colorArg}m`;
		} else if (typeof colorArg === 'string') {
			const hex = colorArg.length < 7 ? colorArg.padStart(7, '0') : colorArg;
			const red = Number('0x' + hex[1] + hex[2]);
			const green = Number('0x' + hex[3] + hex[4]);
			const blue = Number('0x' + hex[5] + hex[6]);

			color = `\x1B[${code};2;${red};${green};${blue}m`;
		}
	}

	return [color, text];
}

class HighIntensityColor {
	#setColorFunc;

	constructor(setColorFunc = () => {}) {
		this.#setColorFunc = setColorFunc;
	}

	black = (text) => this.#setColorFunc('brightBlack', text);
	blue = (text) => this.#setColorFunc('brightBlue', text);
	cyan = (text) => this.#setColorFunc('brightCyan', text);
	gray = (text) => this.#setColorFunc('brightGray', text);
	green = (text) => this.#setColorFunc('brightGreen', text);
	magenta = (text) => this.#setColorFunc('brightMagenta', text);
	red = (text) => this.#setColorFunc('brightRed', text);
	white = (text) => this.#setColorFunc('brightWhite', text);
	yellow = (text) => this.#setColorFunc('brightYellow', text);
}

class Background {
	#setBackgroundFunc;

	intense = new HighIntensityColor((color, text) =>
		this.#setBackgroundFunc(color, text)
	);

	constructor(setBackgroundFunc = () => {}) {
		this.#setBackgroundFunc = setBackgroundFunc;
	}

	black = (text) => this.#setBackgroundFunc('black', text);
	blue = (text) => this.#setBackgroundFunc('blue', text);
	cyan = (text) => this.#setBackgroundFunc('cyan', text);
	gray = (text) => this.#setBackgroundFunc('gray', text);
	green = (text) => this.#setBackgroundFunc('green', text);
	magenta = (text) => this.#setBackgroundFunc('magenta', text);
	red = (text) => this.#setBackgroundFunc('red', text);
	white = (text) => this.#setBackgroundFunc('white', text);
	yellow = (text) => this.#setBackgroundFunc('yellow', text);

	color(...args) {
		const [color, text] = resolveColorFunctionArguments('background', ...args);
		return this.#setBackgroundFunc(color, text);
	}
}

class TextStyler {
	background = new Background((color, text) =>
		this[setBackground](color, text)
	);
	intense = new HighIntensityColor((color, text) =>
		this[setForeground](color, text)
	);

	[setMode](mode, text) {
		const modeCode = reference.mode[mode];

		if (text === undefined) {
			return new TextStylerChain({ mode: modeCode });
		} else {
			return `${modeCode}${text}${reference.reset}`;
		}
	}

	[setForeground](color, text) {
		const colorCode = color[0] === '\x1B' ? color : reference.foreground[color];

		if (text === undefined) {
			return new TextStylerChain({ foreground: colorCode });
		} else {
			return `${colorCode}${text}${reference.reset}`;
		}
	}

	[setBackground](color, text) {
		const colorCode = color[0] === '\x1B' ? color : reference.background[color];

		if (text === undefined) {
			return new TextStylerChain({ background: colorCode });
		} else {
			return `${colorCode}${text}${reference.reset}`;
		}
	}

	blink = (text) => this[setMode]('blink', text);
	bright = (text) => this[setMode]('bright', text);
	dim = (text) => this[setMode]('dim', text);
	doubleUnderscore = (text) => this[setMode]('doubleUnderscore', text);
	hidden = (text) => this[setMode]('hidden', text);
	italic = (text) => this[setMode]('italic', text);
	reverse = (text) => this[setMode]('reverse', text);
	strikethrough = (text) => this[setMode]('strikethrough', text);
	underscore = (text) => this[setMode]('underscore', text);

	black = (text) => this[setForeground]('black', text);
	blue = (text) => this[setForeground]('blue', text);
	cyan = (text) => this[setForeground]('cyan', text);
	gray = (text) => this[setForeground]('gray', text);
	green = (text) => this[setForeground]('green', text);
	magenta = (text) => this[setForeground]('magenta', text);
	red = (text) => this[setForeground]('red', text);
	redCode = (text) => this[setForeground]('\x1B[31m', text);
	white = (text) => this[setForeground]('white', text);
	yellow = (text) => this[setForeground]('yellow', text);

	color(...args) {
		const [color, text] = resolveColorFunctionArguments('foreground', ...args);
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

		return (
			reference.reset + textColor + bgColor + textMode + text + reference.reset
		);
	}

	removeStyleIndexOf(text = '') {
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

	[setMode](mode = '', text = '') {
		this.#mode += reference.mode[mode];
		return text ? this.#returnText(text) : this;
	}

	[setForeground](color = '', text = '') {
		this.#foreground =
			color[0] === '\x1B' ? color : reference.foreground[color];
		return text ? this.#returnText(text) : this;
	}

	[setBackground](color = '', text = '') {
		this.#background =
			color[0] === '\x1B' ? color : reference.background[color];
		return text ? this.#returnText(text) : this;
	}

	#returnText(text = '') {
		return `${this.#mode}${this.#background}${this.#foreground}${text}${reference.reset}`;
	}
}

class Typer extends TextStyler {
	#text = '';

	constructor() {
		super();
	}

	[setMode](mode = '', text = '') {
		this.#text += reference.mode[mode] + text;
		return this;
	}

	[setForeground](color = '', text = '') {
		const colorCode = color[0] === '\x1B' ? color : reference.foreground[color];
		this.#text += colorCode + text;
		return this;
	}

	[setBackground](color = '', text = '') {
		const colorCode = color[0] === '\x1B' ? color : reference.background[color];
		this.#text += colorCode + text;
		return this;
	}

	linebreak() {
		this.#text += '\n';
		return this;
	}

	reset(text = '') {
		this.#text += reference.reset + text;
		return this;
	}

	end() {
		return this.#text + reference.reset;
	}
}

export { TextStyler, Background, Typer };
