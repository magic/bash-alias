import child_process from 'child_process'

/** @typedef {import('node:child_process').ChildProcess} ChildProcess */
/** @typedef {import('node:child_process').SpawnOptions} SpawnOptions */

/** @type {SpawnOptions} */
export const options = {
  windowsHide: true,
  stdio: 'inherit',
  shell: '/bin/bash',
}

/**
 *
 * @param {string[]} args
 * @returns {string[]}
 */
const escapeShellArg = args => args.flat(2000).map(arg => `'${arg.replace(/'/g, "'\\''")}'`)

/**
 * @param {string} cmd
 * @param {string[]} argv
 * @param {SpawnOptions} [opts={}]
 *
 * @returns {ChildProcess}
 */
export const runChildProcess = (cmd, argv = [], opts = {}) => {
  const command = `${cmd} ${escapeShellArg(argv).join(' ')}`

  opts = { ...options, ...opts }

  const cp = child_process.spawn(command, opts)

  return cp
}
