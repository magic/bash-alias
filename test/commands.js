import fs from 'fs'
import path from 'path'

import { is, log } from '@magic/test'

import * as commands from '../src/commands.js'

const cmdEntries = Object.entries(commands)

const pkgContent = fs.readFileSync(path.join(process.cwd(), 'package.json'), 'utf8')
const pkg = JSON.parse(pkgContent)
const bin = pkg.bin

/**
 * @param {string[]} keys
 * @param {Record<string, string>} binMap
 * @returns {string[]}
 */
const findMissingBinEntries = (keys, binMap) =>
  keys.filter(a => {
    if (!binMap[a]) {
      log.error('E_MISSING_BIN', `package.json bin entry is missing ${a}`)
      return true
    }
    return false
  })

const expectedCommands = {
  // ls
  ll: 'ls -alF --color',
  la: 'ls -A --color',
  l: 'ls -CF --color',

  // git
  ga: 'git add',
  gaa: 'git add --all',
  gb: 'git branch',
  gbb: 'git checkout -b',
  gc: 'git commit -m',
  gca: 'git commit --amend',
  gd: 'git -c color.ui=always diff',
  gl: 'git -c color.ui=always log',
  gp: 'git push',
  gps: 'git push --set-upstream',
  gpt: 'git push && git push --tags',
  gr: 'git remote -v',
  gra: 'git remote add',
  grr: 'git remote remove',
  gs: 'git -c color.status=always status',

  // git shortcuts
  gcbump: "git commit -m 'version: bump' ./package.json ./package-lock.json",
  gcdeps: "git commit -m 'deps: update' ./package.json ./package-lock.json",
  gcdevdeps: "git commit -m 'devdeps: update' ./package.json ./package-lock.json",
  gcdist: "git commit -m 'dist: update' dist",
  gcdocs: "git add ./docs && git commit -m 'docs: update'",
  gclog:
    'sh -c \'git add ./README.md && { [ -f CHANGELOG.md ] && git add CHANGELOG.md || true; } && git commit -m "readme: update changelog" ./README.md $([ -f CHANGELOG.md ] && echo CHANGELOG.md)\'',
  gcread: "git commit -m 'readme: update' ./README.md",

  // node
  nb: 'npm run build',
  nd: 'npm run dev',
  nf: 'npm run format',
  ni: 'npm install',
  np: 'npm run prod',
  nr: 'npm run',
  ns: 'npm start',
  nt: 'npm test',
  nu: 'npm update',

  // @magic
  m: 'magic dev',
  mb: 'magic build',
  mc: 'magic clean',
  md: 'magic dev',
  mp: 'magic prod',
  ms: 'magic serve',

  // rust

  cr: 'cargo run',
  cb: 'cargo build',
  cf: 'cargo fmt -v',
  ci: 'cargo install',
  cch: 'cargo check',
  cw: 'cargo watch',
  cwr: 'cargo watch -x run',
  ct: 'cargo test',
}

const expectedCmdKeys = Object.keys(expectedCommands)

export default [
  ...cmdEntries.map(([k]) => ({
    fn: expectedCmdKeys.includes(k),
    expect: true,
    info: `expectedCommands includes ${k}`,
  })),

  ...cmdEntries.map(([k, cmd]) => ({
    fn: cmd,
    expect: expectedCommands[k],
    info: `expectedCommands[k] equals ${cmd}`,
  })),

  {
    fn: Object.keys(bin).length,
    expect: expectedCmdKeys.length,
    info: 'pkg.bin and expected have same length',
  },
  {
    fn: Object.keys(bin).length,
    expect: cmdEntries.length,
    info: 'pkg.bin and commands have same length',
  },

  {
    fn: findMissingBinEntries(expectedCmdKeys, bin),
    expect: is.len.eq(0),
    info: 'no missing bin entries',
  },

  {
    info: 'logs error for missing bin entry',
    fn: () => {
      let logged = []
      const fakeBin = { ...bin }
      delete fakeBin['fakecmd']
      const origError = log.error
      log.error = (...args) => logged.push(args)
      const fakeKeys = [...expectedCmdKeys, 'fakecmd']
      const missing = findMissingBinEntries(fakeKeys, fakeBin)
      log.error = origError
      return { missingLen: missing.length, loggedLen: logged.length }
    },
    expect: { missingLen: 1, loggedLen: 1 },
  },
]
