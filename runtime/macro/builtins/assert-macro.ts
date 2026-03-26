import type { MacroFn } from '../macro-def.js';
import { OrbitScriptError } from '../../../lang/error.js';

/**
 * assert!(condition)
 * assert!(condition, "message")
 * Throws a runtime error when condition is falsy.
 */
export const assertMacro: MacroFn = (args, _rawArgs, _env, line, col) => {
    const cond = args[0];
    if (cond === null || cond === false || cond === 0) {
        const msg = args[1] !== undefined ? String(args[1]) : 'assertion failed';
        throw new OrbitScriptError(`assert!: ${msg}`, line, col, 'runtime');
    }
    return null;
};
