#!/usr/bin/env sh
':' //; exec "$(command -v node)" "--no-warnings" "$0" "$@"

import * as commands from './commands.js'
import { errorOnMissingCommand, runChildProcess } from './lib/index.js'

/** @type {Record<string, string>} */
const cmds = commands

/** @type {string} */
const userArg = process.argv[2]

/** @type {string} */
let cmdName
/** @type {string[]} */
let pArgv

if (userArg && userArg in cmds) {
  // First arg is a known command name
  cmdName = userArg
  pArgv = process.argv.slice(3)
} else if (userArg) {
  // First arg is not a known command — treat as args to default 'gl'
  cmdName = 'gl'
  pArgv = process.argv.slice(2)
} else {
  // No args — default to 'gl' (git log)
  cmdName = 'gl'
  pArgv = []
}

const commandExists = cmdName && cmdName in cmds
if (!commandExists) {
  errorOnMissingCommand({ name: cmdName, commands: cmds })
}

/** @type {string[]} */
let [cmd, ...argv] = cmds[cmdName].split(' ')

if (cmdName === 'gc') {
  if (!pArgv[0]) {
    console.log(`${cmdName} needs at least one argument.`)
    process.exit(1)
  }
  pArgv[0] = `'${pArgv[0]}'`
}

argv = [...argv, ...pArgv]

runChildProcess(cmd, argv)
