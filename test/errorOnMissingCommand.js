import * as commands from '../src/commands.js'
import { errorOnMissingCommand } from '../src/lib/errorOnMissingCommand.js'

export default [
  {
    info: 'prints available commands and exits',
    fn: () => {
      let logged = []
      let exited = false
      const origLog = console.log
      const origExit = process.exit
      console.log = msg => logged.push(msg)
      process.exit = () => {
        exited = true
      }

      errorOnMissingCommand({ name: 'fake', commands })

      console.log = origLog
      process.exit = origExit
      return { exited, hasGit: logged.some(l => /git/.test(l)) }
    },
    expect: { exited: true, hasGit: true },
  },
]
