import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { syncStatus } from './sync-status.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

function runCheck(commandLine) {
  const started = Date.now();
  const res = spawnSync(commandLine, {
    cwd: ROOT_DIR,
    encoding: 'utf8',
    shell: true,
    env: { ...process.env, HOA_SKIP_NPM_POST_SYNC: '1', NO_COLOR: '1' },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  const durationMs = Date.now() - started;
  const combined = `${res.stdout ?? ''}\n${res.stderr ?? ''}`.trim();
  return {
    ok: res.status === 0,
    statusCode: res.status ?? 1,
    durationMs,
    output: combined,
  };
}

function summarizeTestOutput(output) {
  const filesMatch = output.match(/Test Files\s+([^\r\n]+)/);
  const testsMatch = output.match(/Tests\s+([^\r\n]+)/);
  if (filesMatch && testsMatch) {
    return `${filesMatch[1].trim()} | ${testsMatch[1].trim()}`;
  }
  return 'Vitest hoàn tất';
}

function main() {
  const steps = [
    {
      key: 'test',
      commandLine: 'npx vitest run',
      okSummary: (out) => summarizeTestOutput(out),
      failSummary: 'Vitest có test thất bại',
    },
    {
      key: 'lint',
      commandLine: 'npm run lint',
      okSummary: () => '0 lỗi, 0 cảnh báo ESLint',
      failSummary: 'ESLint báo lỗi/cảnh báo',
    },
    {
      key: 'tsc',
      commandLine: 'npx tsc --noEmit',
      okSummary: () => '0 lỗi kiểu TypeScript (strict)',
      failSummary: 'TypeScript báo lỗi kiểu',
    },
    {
      key: 'build',
      commandLine: 'npm run build',
      okSummary: (out) => {
        const builtMatch = out.match(/✓ built in\s+([^\r\n]+)/);
        return builtMatch ? `Build dist/ thành công trong ${builtMatch[1].trim()}` : 'Build dist/ thành công';
      },
      failSummary: 'Vite build thất bại',
    },
  ];

  let allOk = true;
  for (const step of steps) {
    console.log(`\n▶ Running [${step.key}]...`);
    const result = runCheck(step.commandLine);
    if (result.output) {
      console.log(result.output);
    }

    const summary = result.ok ? step.okSummary(result.output) : step.failSummary;
    const detail = result.ok ? '' : result.output.split(/\r?\n/).slice(-12).join('\n');

    syncStatus([
      '--check',
      step.key,
      '--status',
      result.ok ? 'pass' : 'fail',
      '--summary',
      summary,
      '--detail',
      detail,
      '--duration',
      String(result.durationMs),
    ]);

    if (!result.ok) {
      allOk = false;
    }
  }

  syncStatus([
    '--done',
    allOk
      ? 'Chạy full Quality Gate (test, lint, tsc, build): 100% ĐẠT'
      : 'Chạy full Quality Gate: có bước thất bại — xem mục Vấn đề phát sinh',
  ]);

  if (!allOk) {
    process.exitCode = 1;
  }
}

main();
