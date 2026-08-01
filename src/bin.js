#!/usr/bin/env sh
':' //; exec "$(command -v node)" "--no-warnings" "$0" "$@"

import path from 'node:path'

import * as commands from './commands.js'
import { errorOnMissingCommand, runChildProcess } from './lib/index.js'

/** @type {Record<string, string>} */
const cmds = commands

/** @type {string} */
const cmdName = path.basename(process.argv[2] || '')

const commandExists = cmdName && cmdName in cmds
if (!commandExists) {
  errorOnMissingCommand({ name: cmdName, commands: cmds })
}

/** @type {string[]} */
let [cmd, ...argv] = cmds[cmdName].split(' ')

/** @type {string[]} */
let pArgv = process.argv.slice(3)

if (cmdName === 'gc') {
  if (!pArgv[0]) {
    console.log(`${cmdName} needs at least one argument.`)
    process.exit(1)
  }
  pArgv[0] = `'${pArgv[0]}'`
}

argv = [...argv, ...pArgv]

runChildProcess(cmd, argv)
