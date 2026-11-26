import testStringSample from '../testStringSample.js';

const ANSI_STYLE_REGEX = /\x1B(?:\[[0-9;]*m|c)/g;

export function removeStyleRegex(text = '') {
	if (text.indexOf('\x1B') === -1) return text;
	return text.replace(ANSI_STYLE_REGEX, '');
}

export default () => removeStyleRegex(testStringSample);
