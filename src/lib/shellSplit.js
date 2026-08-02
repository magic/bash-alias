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
export const shellSplit = str => {
  /** @type {string[]} */
  const tokens = []
  /** @type {string} */
  let current = ''
  let i = 0

  while (i < str.length) {
    const char = str[i]

    if (char === ' ' || char === '\t') {
      if (current.length > 0) {
        tokens.push(current)
        current = ''
      }
      i++
      continue
    }

    if (char === "'" || char === '"') {
      const quote = char
      i++
      while (i < str.length && str[i] !== quote) {
        current += str[i]
        i++
      }
      i++ // skip closing quote
      continue
    }

    current += str[i]
    i++
  }

  if (current.length > 0) {
    tokens.push(current)
  }

  return tokens
}
