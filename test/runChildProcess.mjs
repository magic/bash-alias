import { is } from '@magic/test'
import child_process from 'child_process'
import { runChildProcess, options } from '../src/lib/runChildProcess.mjs'

export default [
  {
    info: 'spawns child process with given command',
    fn: () => {
      let called = null
      const orig = child_process.spawn
      child_process.spawn = (cmd, argv, opts) => {
        called = { cmd, argv, opts }
        return { pid: 1234 }
      }
      const res = runChildProcess('echo', ['hi'])
      child_process.spawn = orig
      return called
    },
    expect: {
      cmd: 'echo',
      argv: ['hi'],
      opts: options,
    },
  },
]
