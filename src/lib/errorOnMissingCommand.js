/**
 * @param {{ name: string, commands: Record<string,string> }} param0
 */
export const errorOnMissingCommand = ({ name, commands }) => {
  console.log(
    `
\u001b[31mE_COMMAND_NOT_FOUND\u001b[39m

${name}

available commands:`.trim(),
  )

  /** @type {'g'|'m'|'n'|'r'|'l'|''} */
  let cName = ''
  /** @type {{ g: number, m: number, n: number, r: number, l: number }} */
  const longest = { g: 0, m: 0, n: 0, r: 0, l: 0 }

  const cmdInfo = Object.entries(commands)
    .map(([cmd, bash]) => {
      if (longest[/** @type {'g'|'m'|'n'|'r'|'l'} */ (cmd[0])] < cmd.length) {
        longest[/** @type {'g'|'m'|'n'|'r'|'l'} */ (cmd[0])] = cmd.length
      }
      return [cmd, bash]
    })
    .map(([cmd, bash]) => {
      console.log({ cmd, bash })
      let header = ''

      /** @type {'g'|'m'|'n'|'r'|'l'|''} */
      const firstLetter = /** @type {'g'|'m'|'n'|'r'|'l'|''} */ (cmd[0])

      if (cName !== firstLetter) {
        cName = firstLetter
        /** @type {'git' | 'node' | '@magic' | 'directory listings' | 'rust' | ''} */
        let n = ''
        if (cName === 'g') {
          n = 'git'
          // } else if (cName === 'r') {
          //   n = 'rust'
        } else if (cName === 'n') {
          n = 'node'
        } else if (cName === 'm') {
          n = '@magic'
        } else if (cName === 'l') {
          n = 'directory listings'
        }
        if (n) {
          header = `\n${n}\n`
        }
      }

      if (cName) {
        while (cmd.length < longest[cName]) {
          cmd += ' '
        }
      }

      return `${header}${cmd} -> \u001b[94m${bash}\u001b[39m`
    })
    .join('\n')
    .trim()

  console.log(cmdInfo)
  process.exit(1)
}
