/**
 * Split a shell command string into tokens, respecting single and double quotes.
 *
 * Unlike `String.prototype.split(' ')`, this keeps quoted substrings
 * (e.g. `'deps: update'`) together as a single token and strips the
 * surrounding quotes, so downstream escaping re-quotes the literal value
 * instead of mangling the quote characters.
 *
 * Only the quoting rules needed by the command definitions in commands.js
 * are supported: single and double quotes are handled, backslash escapes
 * inside double quotes are preserved as-is (sh handles them).
 *
 * @param {string} str
 * @returns {string[]}
 */
export declare const shellSplit: (str: string) => string[]
