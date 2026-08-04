#!/usr/bin/env sh
':' //; exec "$(command -v node)" "--no-warnings" "$0" "$@"

import path from 'node:path'

import * as commands from './commands.js'
import { errorOnMissingCommand, runChildProcess, shellSplit } from './lib/index.js'

/** @type {Record<string, string>} */
const cmds = commands

/** @type {string} */
const scriptName = path.basename(process.argv[1] || '')

/** @type {string} */
let cmdName
/** @type {string[]} */
let pArgv

if (scriptName in cmds) {
  // Invoked via shebang wrapper: gl, gs, etc.
  cmdName = scriptName
  pArgv = process.argv.slice(2)
} else {
  // Invoked via node directly: node src/bin.js gs [args]
  cmdName = process.argv[2] || ''
  pArgv = process.argv.slice(3)
}

const commandExists = cmdName && cmdName in cmds
if (!commandExists) {
  errorOnMissingCommand({ name: cmdName, commands: cmds })
}

/** @type {string[]} */
const [cmd, ...argv] = shellSplit(cmds[cmdName])

if (cmdName === 'gc') {
  if (!pArgv[0]) {
    console.log(`${cmdName} needs at least one argument.`)
    process.exit(1)
  }
  pArgv[0] = pArgv[0].replace(/^'|'$/g, '')
}

runChildProcess(cmd, [...argv, ...pArgv])
