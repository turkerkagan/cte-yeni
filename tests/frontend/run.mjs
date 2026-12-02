import { build } from 'esbuild';
import { mkdtemp, rm } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
// Keep the bundles under node_modules so CJS and ESM resolve external packages by name.
const directory = await mkdtemp(join(resolve('node_modules'), '.cte-table-tests-'));
try {
    const output = join(directory, 'table-tests.cjs');
    await build({
        entryPoints: ['tests/frontend/table.test.tsx'],
        outfile: output,
        bundle: true,
        platform: 'node',
        format: 'cjs',
        jsx: 'automatic',
    });
    const result = spawnSync(process.execPath, ['--test', output], { stdio: 'inherit' });
    process.exitCode = result.status ?? 1;
    if (process.exitCode === 0) {
        const dialogs = join(directory, 'dialog-tests.cjs');
        await build({
            entryPoints: ['tests/frontend/dialog.test.tsx'],
            outfile: dialogs,
            bundle: true,
            platform: 'node',
            format: 'cjs',
            jsx: 'automatic',
            external: ['jsdom', 'react', 'react/*', 'react-dom', 'react-dom/*'],
        });
        const checks = spawnSync(process.execPath, ['--test', dialogs], { stdio: 'inherit' });
        process.exitCode = checks.status ?? 1;
    }
} finally {
    await rm(directory, { recursive: true, force: true });
}
