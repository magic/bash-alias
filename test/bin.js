import { is, tryCatch } from '@magic/test'

import { runBin } from './.lib/runBin.js'

export default [
  {
    info: 'll returns code 0',
    fn: tryCatch(runBin, ['ll']),
    expect: t => t.code === 0,
  },
  {
    info: 'll prints directory listing',
    fn: tryCatch(runBin, ['ll']),
    expect: t => !is.empty(t.stdout) && is.string(t.stdout) && t.stdout.includes('total'),
  },

  {
    info: 'll does not output to stderr on a normal run',
    fn: tryCatch(runBin, ['ll']),
    expect: t => is.empty(t.stderr),
  },

  {
    info: 'll prints directory listing',
    fn: tryCatch(runBin, 'll'),
    expect: t => is.str(t.stdout) && !is.empty(t.stdout),
  },

  {
    info: 'la prints directory listing',
    fn: tryCatch(runBin, 'la'),
    expect: t => is.str(t.stdout) && !is.empty(t.stdout),
  },
  {
    info: 'l prints directory listing',
    fn: tryCatch(runBin, 'l'),
    expect: t => is.str(t.stdout) && !is.empty(t.stdout),
  },

  // --- Git commands ---
  {
    info: 'gb runs git branch',
    fn: tryCatch(runBin, 'gb'),
    expect: t => is.num(t.code) && !is.empty(t.stdout),
  },
  {
    info: 'gs runs git status',
    fn: tryCatch(runBin, 'gs'),
    expect: t => is.num(t.code) && !is.empty(t.stdout),
  },
  {
    info: 'gl runs git log',
    fn: tryCatch(runBin, 'gl'),
    expect: t => is.num(t.code) && !is.empty(t.stdout),
  },
  {
    info: 'gc without args errors',
    fn: tryCatch(runBin, 'gc'),
    expect: t => t.stdout.includes('gc needs at least one argument.'),
  },
  {
    info: 'gc with arg quotes first arg',
    fn: tryCatch(runBin, ['gc', '-m', 'no-such-path-xyz']),
    expect: t => is.num(t.code) && t.stderr.includes('did not match any file'),
  },

  // --- npm run ---
  {
    info: 'nr runs npm run',
    fn: tryCatch(runBin, 'nr'),
    expect: t => is.num(t.code) && !is.empty(t.stdout),
  },

  // --- cargo check ---
  {
    info: 'cch runs cargo check',
    fn: tryCatch(runBin, 'cch'),
    expect: t => is.num(t.code) && (!is.empty(t.stdout) || !is.empty(t.stderr)),
  },
  {
    info: 'undefined command emits error',
    fn: tryCatch(runBin, ['echo', 'hi']),
    expect: t => t.stdout.includes('E_COMMAND_NOT_FOUND'),
  },
  {
    info: 'empty command uses fallback',
    fn: tryCatch(runBin, ''),
    expect: t => t.stdout.includes('E_COMMAND_NOT_FOUND'),
  },
]
