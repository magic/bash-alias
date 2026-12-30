import path from 'node:path'

import { runChildProcess } from '../../src/lib/index.js'

/**
 * @typedef {object} Result
 * @property {string} stdout
 * @property {string} stderr
 * @property {number} code
 */

const binPath = path.join(process.cwd(), 'src', 'bin.js')

/**
 *
 * @param {string} cmd
 * @param {string[]} [argv]
 * @returns {Promise<Result>}
 */
export const runBin = (cmd, argv = []) =>
  new Promise(resolve => {
    /** @type {import('node:child_process').ChildProcess} */
    const ps = runChildProcess(binPath, [cmd, ...argv], { stdio: 'pipe' })

    /** @type {Result} */
    const result = {
      stdout: '',
      stderr: '',
      code: -1,
    }

    ps.stdout.on('data', data => {
      // console.log('data', data.toString())
      result.stdout += data.toString()
    })

    ps.stderr.on('data', data => {
      // console.log('error', data.toString())
      result.stderr += data.toString()
    })

    ps.on('close', code => {
      result.code = code
      // console.log('close', {result, command})
      resolve(result)
    })
  })
