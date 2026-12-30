export type ChildProcess = import('node:child_process').ChildProcess
export type SpawnOptions = import('node:child_process').SpawnOptions
/** @typedef {import('node:child_process').ChildProcess} ChildProcess */
/** @typedef {import('node:child_process').SpawnOptions} SpawnOptions */
/** @type {SpawnOptions} */
export declare const options: SpawnOptions
/**
 * @param {string} cmd
 * @param {string[]} argv
 * @param {SpawnOptions} [opts={}]
 *
 * @returns {ChildProcess}
 */
export declare const runChildProcess: (
  cmd: string,
  argv?: string[],
  opts?: SpawnOptions,
) => ChildProcess
