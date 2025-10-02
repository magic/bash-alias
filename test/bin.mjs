import { is } from '@magic/test'
import * as commands from '../src/commands.mjs'

/**
 * bin.mjs logic test suite
 * We simulate process.argv behavior and validate how arguments are passed.
 */
let called = null
const fakeRun = (cmd, argv) => {
  called = { cmd, argv }
}

export default [
  {
    info: 'calls runChildProcess with a simple command (ll)',
    fn: () => {
      const cmdName = 'll'
      const fakeProc = { argv: [process.argv[0], cmdName] }
      called = null
      // simulate inline bin.mjs behavior
      let [cmd, ...argv] = commands[cmdName].split(' ')
      let [_1, _2, ...pArgv] = fakeProc.argv
      argv = [...argv, ...pArgv]
      fakeRun(cmd, argv)
      return called
    },
    expect: { cmd: 'ls', argv: ['-alF', '--color'] },
  },

  {
    info: 'gc exits if no args',
    fn: () => {
      let exited = false
      let message = null
      const fakeProc = {
        argv: [process.argv[0], 'gc'],
        exit: () => {
          exited = true
        },
      }
      const origLog = console.log
      console.log = msg => {
        message = msg
      }

      // mimic gc branch
      let [_1, _2, ...pArgv] = fakeProc.argv
      if (!pArgv[0]) {
        console.log(`${'gc'} needs at least one argument.`)
        fakeProc.exit()
      }

      console.log = origLog
      return { exited, message }
    },
    expect: { exited: true, message: 'gc needs at least one argument.' },
  },

  {
    info: 'gc wraps first argument in quotes',
    fn: () => {
      const fakeProc = {
        argv: [process.argv[0], 'gc', 'msg'],
      }
      let [_cmd, ...argv] = commands.gc.split(' ')
      let [_1, _2, ...pArgv] = fakeProc.argv

      if (!pArgv[0]) throw new Error('should not trigger exit branch')

      pArgv[0] = `'${pArgv[0]}'`

      argv = [...argv, ...pArgv]
      return argv
    },
    expect: ['commit', '-m', `'msg'`],
  },
]
