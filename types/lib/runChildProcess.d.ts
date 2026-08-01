/** @typedef {import('node:child_process').ChildProcess} ChildProcess */
/** @typedef {import('node:child_process').SpawnOptions} SpawnOptions */
/** @type {SpawnOptions} */
export const options: SpawnOptions
export function runChildProcess(cmd: string, argv?: string[], opts?: SpawnOptions): ChildProcess
export type ChildProcess = import('node:child_process').ChildProcess
export type SpawnOptions = import('node:child_process').SpawnOptions
