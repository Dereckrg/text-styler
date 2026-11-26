import testStringSample from '../testStringSample.js';

const ANSI_REGEX = /\x1B(?:c|s|u|\[(?:[0-9;]*[mJKABCDH]))/g;

// const ANSI_REGEX =
// 	/[\u001B\u009B](?:\[\{[^}]*\}(?:;\{[^}]*\})*|\[[()#;?]*(?:[0-9]{1,4}(?:;[0-9]{0,4})*)?[0-9A-ORZcf-nqry=><~]|\][^\u0007\u001B]*(?:\u0007|\u001B\\)|[78cDEHMNOPVWXZ\\^_])/g;

function removeANSIEscapeCodesRegex(text = '') {
	if (text.indexOf('\x1B') === -1) return text;
	return text.replace(ANSI_REGEX, '');
}

export default () => removeANSIEscapeCodesRegex(testStringSample);
