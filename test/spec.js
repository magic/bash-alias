import { is } from '@magic/test'

import * as lib from '../src/lib/index.js'

export default [
  {
    fn: is.function(lib.errorOnMissingCommand),
    info: 'lib.errorOnMissingCommand is a function',
  },
  { fn: is.function(lib.runChildProcess), info: 'lib.runChildProcess is a function' },
]
