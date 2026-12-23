import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const manifest = fileURLToPath(import.meta.resolve('vitest/package.json'));
const vitest = resolve(
    dirname(manifest),
    JSON.parse(readFileSync(manifest, 'utf8')).bin.vitest
);
const directory = mkdtempSync(join(tmpdir(), 'framework-benchmarks-'));
const rawReport = join(directory, 'vitest.json');
const stdout = process.argv[2] === '--stdout';

try {
    execFileSync(
        process.execPath,
        [
            vitest,
            'bench',
            '--run',
            '--project',
            'benchmarks (bench)',
            '--reporter=json',
            '--outputFile',
            rawReport
        ],
        { cwd: root, stdio: ['ignore', stdout ? 2 : 'inherit', 'inherit'] }
    );
    const report = JSON.parse(readFileSync(rawReport, 'utf8'));
    const files = report.testResults.map(file => {
        const filepath = relative(root, file.name);
        const groups = file.assertionResults.flatMap(test =>
            (test.benchmarks ?? []).map(comparison => ({
                fullName: [filepath, ...test.ancestorTitles, test.title].join(
                    ' > '
                ),
                benchmarks: comparison.tasks.map(
                    ({
                        name,
                        rank,
                        latency,
                        throughput,
                        period,
                        totalTime
                    }) => ({
                        name,
                        rank,
                        hz: throughput.mean,
                        period,
                        totalTime,
                        ...latency
                    })
                )
            }))
        );
        return { filepath, groups };
    });
    if (!files.some(file => file.groups.length > 0)) {
        throw new Error('Vitest produced no benchmark results');
    }

    const result = JSON.stringify({ files }, null, 2) + '\n';
    if (stdout) process.stdout.write(result);
    else
        writeFileSync(
            process.argv[2] ?? join(root, 'bench-results.json'),
            result
        );
} finally {
    rmSync(directory, { recursive: true, force: true });
}
