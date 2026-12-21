import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const STATE_PATH = path.join(ROOT_DIR, '.hoa-status-state.json');
const HTML_PATH = path.join(ROOT_DIR, 'hoa-status.html');

const MAX_BRAND_IMAGE_BYTES = 250 * 1024; // 250 KB theo docs/RULES.md
const TZ = 'Asia/Ho_Chi_Minh';

function formatVnDate(isoOrMs) {
  if (!isoOrMs) return 'Chưa có dữ liệu';
  const date = new Date(isoOrMs);
  if (Number.isNaN(date.getTime())) return 'Không hợp lệ';
  return new Intl.DateTimeFormat('vi-VN', {
    timeZone: TZ,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(date);
}

function stripAnsi(value) {
  return String(value ?? '').replace(/\u001b\[[0-9;]*m/g, '');
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function createDefaultMilestones() {
  return [
    {
      id: 'M0',
      name: 'M0 — Chuẩn bị Hạ tầng, Tài liệu & Thư viện',
      phase: 'Pre-coding',
      tasks: [
        { id: 'M0-1', title: 'Đọc đủ bộ tài liệu docs/ & khóa 5 quyết định (1A–5A)', status: 'done' },
        { id: 'M0-2', title: 'Thiết lập AGENTS.md, RULES.md, PROJECT_ROADMAP.md, DECISIONS.md', status: 'done' },
        { id: 'M0-3', title: 'Tuyển chọn & cài thư viện MIT/ISC (lucide-react, perfect-freehand, canvas-confetti)', status: 'done' },
        { id: 'M0-4', title: 'Nén 7 ảnh thương hiệu docs/ sang src/assets/brand/*.webp (<= 250 KB)', status: 'done' },
        { id: 'M0-5', title: 'Bảo vệ .gitignore (chặn nhị phân nặng) & hệ thống hoa-status.html chỉ-đọc tự cập nhật', status: 'done' },
      ],
    },
    {
      id: 'M1',
      name: 'Milestone 1 — Nhận diện Navy Blue, Splash & Trang chủ Hệ sinh thái',
      phase: 'Phase 1–2',
      tasks: [
        { id: 'M1-1', title: 'Bảng màu Navy Blue (#111D67..#4C7CDC) đạt WCAG AA >= 4.5:1 & cập nhật foundation.test.ts', status: 'pending' },
        { id: 'M1-2', title: 'SplashIntro ("Họa nên bản sắc - Tô sắc tâm hồn", sessionStorage, prefers-reduced-motion)', status: 'pending' },
        { id: 'M1-3', title: 'AppLayout mới (logo hoa-avatar, 6 tab ngang mobile/desktop, /trai-nghiem, mini Mầm cây)', status: 'pending' },
        { id: 'M1-4', title: 'HomePage (3 thẻ Hệ sinh thái + Bức Tường Màu ULIS Peer Color Mosaic qua src/services/)', status: 'pending' },
        { id: 'M1-5', title: 'Trang /ho-tro (UPC Phòng 400 B2 ULIS) & /huong-dan (4 phần sổ tay + CBT sạch từ cấm)', status: 'pending' },
      ],
    },
    {
      id: 'M2',
      name: 'Milestone 2 — Schema v2, Bánh xe Plutchik 8×3 & 4 Bài tập CBT',
      phase: 'Phase 3–4',
      tasks: [
        { id: 'M2-1', title: 'HoaStorageState v2 + migrateStorageState() bảo toàn dữ liệu v1 (8 cảm xúc & 10 mã bẫy cũ)', status: 'pending' },
        { id: 'M2-2', title: 'Bánh xe Plutchik SVG 8×3 + đủ 8 cặp Dyads tiếng Việt + Trigger Chips auto-fill', status: 'pending' },
        { id: 'M2-3', title: '/bai-tap chia 2 khu vực Nhanh/Sâu + tra cứu 12 sai lệch nhận thức 4 tab (đồng bộ 10→12)', status: 'pending' },
        { id: 'M2-4', title: '13 Context Chips ULIS + 11 Thought Starter Chips + Canvas vẽ cảm xúc (perfect-freehand)', status: 'pending' },
        { id: 'M2-5', title: '12 bẫy (4 Tab × 3 Thẻ rút gọn + ?) + Wizard 2 nấc "Mình chưa chắc"', status: 'pending' },
        { id: 'M2-6', title: 'Gợi ý từ khóa cục bộ (keywordMatcher.ts) + 3 khung phản biện + Tone Shift (#8A9A86) & 15 sắc thái', status: 'pending' },
      ],
    },
    {
      id: 'M3',
      name: 'Milestone 3 — Tab Trải nghiệm & Nhật ký Thống kê / Xuất PDF',
      phase: 'Phase 5–6',
      tasks: [
        { id: 'M3-1', title: 'Tô Màu Cảm Xúc 5 mẫu (3A), lưu vector gọn nhẹ & xuất PNG 9:16 (1080×1920)', status: 'pending' },
        { id: 'M3-2', title: 'Khu Vườn Mầm Cây Tâm Trí (giọt nước 💧 tích lũy, 3 cấp độ SVG, nở hoa ngày 7)', status: 'pending' },
        { id: 'M3-3', title: 'Xé nháp nỗi sợ (2A — animation thả trôi +1 💧, không lưu nội dung tiêu cực)', status: 'pending' },
        { id: 'M3-4', title: 'Nhật ký: Stress Reduction Delta %, biểu đồ SVG Trước/Sau, Top 3 bẫy & Weekly Insight Letter', status: 'pending' },
        { id: 'M3-5', title: 'Bảng 31 ngày tô màu, thư viện tranh & xuất PDF (@media print sạch sẽ)', status: 'pending' },
      ],
    },
    {
      id: 'M4',
      name: 'Milestone 4 — Dữ liệu Demo Sân khấu, Rà soát An toàn & Chốt thi',
      phase: 'Chốt thi',
      tasks: [
        { id: 'M4-1', title: 'Nút nạp dữ liệu demo 7 ngày mẫu tại cuối /nhat-ky (4A)', status: 'pending' },
        { id: 'M4-2', title: 'Unit test tự động quét từ cấm VI/EN trên toàn bộ src/content/ & src/i18n/', status: 'pending' },
        { id: 'M4-3', title: 'Rà soát trọn bộ nhãn EN (5A) & i18n parity 100%', status: 'pending' },
        { id: 'M4-4', title: 'QA trình duyệt thật 1280×800 & 375×812 + Print-to-PDF + npm run preview offline', status: 'pending' },
      ],
    },
  ];
}

function createInitialState() {
  const nowIso = new Date().toISOString();
  return {
    schemaVersion: 1,
    updatedAt: nowIso,
    milestones: createDefaultMilestones(),
    checks: {
      test: { status: 'unknown', ranAt: null, durationMs: null, summary: 'Chưa chạy qua qa:gate/test', detail: '' },
      lint: { status: 'unknown', ranAt: null, durationMs: null, summary: 'Chưa chạy qua qa:gate/lint', detail: '' },
      tsc: { status: 'unknown', ranAt: null, durationMs: null, summary: 'Chưa chạy qua qa:gate/tsc', detail: '' },
      build: { status: 'unknown', ranAt: null, durationMs: null, summary: 'Chưa chạy qua qa:gate/build', detail: '' },
    },
    incidents: [],
    activities: [
      {
        id: 'act-init',
        at: nowIso,
        kind: 'setup',
        message: 'Khởi tạo hệ thống theo dõi sức khỏe & tiến độ tự động (hoa-status.html)',
      },
    ],
    runHistory: [],
  };
}

function loadState() {
  try {
    if (fs.existsSync(STATE_PATH)) {
      const parsed = JSON.parse(fs.readFileSync(STATE_PATH, 'utf8'));
      if (parsed && typeof parsed === 'object') {
        const base = createInitialState();
        return {
          ...base,
          ...parsed,
          milestones: Array.isArray(parsed.milestones) && parsed.milestones.length > 0 ? parsed.milestones : base.milestones,
          checks: { ...base.checks, ...(parsed.checks ?? {}) },
          incidents: Array.isArray(parsed.incidents) ? parsed.incidents : [],
          activities: Array.isArray(parsed.activities) ? parsed.activities : base.activities,
          runHistory: Array.isArray(parsed.runHistory) ? parsed.runHistory : [],
        };
      }
    }
  } catch {
    // Fallback to clean state if JSON corrupted
  }
  return createInitialState();
}

function walkFiles(dirPath, filterFn = null) {
  const results = [];
  if (!fs.existsSync(dirPath)) return results;
  for (const entry of fs.readdirSync(dirPath, { withFileTypes: true })) {
    const full = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full, filterFn));
    } else if (!filterFn || filterFn(full)) {
      results.push(full);
    }
  }
  return results;
}

function countLines(filePath) {
  const text = fs.readFileSync(filePath, 'utf8');
  if (text.length === 0) return 0;
  return text.split(/\r?\n/).length;
}

function scanAssets() {
  const brandDir = path.join(ROOT_DIR, 'src', 'assets', 'brand');
  const assetsDir = path.join(ROOT_DIR, 'src', 'assets');
  const brandFiles = walkFiles(brandDir).map((file) => {
    const stat = fs.statSync(file);
    return {
      relPath: path.relative(ROOT_DIR, file).replace(/\\/g, '/'),
      bytes: stat.size,
      kb: Number((stat.size / 1024).toFixed(1)),
      ok: stat.size <= MAX_BRAND_IMAGE_BYTES,
    };
  });

  const otherAssetFiles = walkFiles(assetsDir)
    .filter((file) => !file.startsWith(brandDir + path.sep))
    .map((file) => {
      const stat = fs.statSync(file);
      return {
        relPath: path.relative(ROOT_DIR, file).replace(/\\/g, '/'),
        bytes: stat.size,
        kb: Number((stat.size / 1024).toFixed(1)),
        ok: stat.size <= MAX_BRAND_IMAGE_BYTES,
      };
    });

  const all = [...brandFiles, ...otherAssetFiles];
  const oversized = all.filter((item) => !item.ok);
  return {
    totalFiles: all.length,
    totalKb: Number(all.reduce((sum, item) => sum + item.kb, 0).toFixed(1)),
    oversized,
    items: all,
  };
}

function scanForbiddenWords() {
  const targetDirs = [
    path.join(ROOT_DIR, 'src', 'content'),
    path.join(ROOT_DIR, 'src', 'i18n'),
  ];
  const files = targetDirs.flatMap((dir) => walkFiles(dir, (f) => /\.(ts|tsx)$/.test(f)));

  const whitelistPatterns = [
    /không thay thế tư vấn hoặc điều trị chuyên môn/i,
    /does not replace professional counseling or clinical treatment/i,
    /chỉ mang tính chất tự hỗ trợ, không thay thế/i,
  ];

  const checks = [
    { label: 'AI', regex: /\bAI\b/g },
    { label: 'thông minh', regex: /\bthông minh\b/gi },
    { label: 'chữa khỏi', regex: /\bchữa khỏi\b/gi },
    { label: 'bệnh nhân', regex: /\bbệnh nhân\b/gi },
    { label: 'chẩn đoán', regex: /\bchẩn đoán\b/gi },
    { label: 'điều trị', regex: /\bđiều trị\b/gi },
    { label: 'diagnosis', regex: /\bdiagnosis\b/gi },
    { label: 'treatment', regex: /\btreatment\b/gi },
    { label: 'patient', regex: /\bpatients?\b/gi },
    { label: 'cure', regex: /\bcures?\b/gi },
  ];

  const violations = [];
  for (const file of files) {
    const relPath = path.relative(ROOT_DIR, file).replace(/\\/g, '/');
    const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);
    lines.forEach((line, idx) => {
      if (whitelistPatterns.some((re) => re.test(line))) {
        return;
      }
      for (const chk of checks) {
        chk.regex.lastIndex = 0;
        if (chk.regex.test(line)) {
          violations.push({
            file: relPath,
            line: idx + 1,
            word: chk.label,
            snippet: line.trim().slice(0, 110),
          });
        }
      }
    });
  }

  return {
    scannedFiles: files.length,
    violations,
    ok: violations.length === 0,
  };
}

function scanDocsImportsInSrc() {
  const srcFiles = walkFiles(path.join(ROOT_DIR, 'src'), (f) => /\.(ts|tsx|css)$/.test(f));
  const hits = [];
  for (const file of srcFiles) {
    const content = fs.readFileSync(file, 'utf8');
    if (/(from\s+['"][^'"]*docs\/|url\([^)]*docs\/)/i.test(content)) {
      hits.push(path.relative(ROOT_DIR, file).replace(/\\/g, '/'));
    }
  }
  return hits;
}

function extractTsStringKeys(filePath) {
  if (!fs.existsSync(filePath)) return [];
  const raw = fs.readFileSync(filePath, 'utf8');
  // Match object keys with nested braces tracking (heuristic for i18n/vi.ts and i18n/en.ts)
  const keys = [];
  const stack = [];
  const lines = raw.split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('//') || trimmed.startsWith('/*') || trimmed.startsWith('*')) continue;
    const objOpen = trimmed.match(/^([a-zA-Z0-9_]+)\s*:\s*\{/);
    if (objOpen) {
      stack.push(objOpen[1]);
      continue;
    }
    const leafMatch = trimmed.match(/^([a-zA-Z0-9_]+)\s*:\s*(['"`\[]|[a-zA-Z0-9_]+)?/);
    if (leafMatch && !trimmed.startsWith('export ') && !trimmed.startsWith('import ') && stack.length > 0) {
      if (!trimmed.startsWith('}') && !trimmed.startsWith(']')) {
        keys.push(`${stack.join('.')}.${leafMatch[1]}`);
      }
    }
    const closeCount = (trimmed.match(/\}/g) || []).length;
    const openCount = (trimmed.match(/\{/g) || []).length;
    if (closeCount > openCount) {
      for (let i = 0; i < closeCount - openCount; i += 1) {
        if (stack.length > 0) stack.pop();
      }
    }
  }
  return Array.from(new Set(keys)).sort();
}

function scanI18nParity() {
  const viPath = path.join(ROOT_DIR, 'src', 'i18n', 'vi.ts');
  const enPath = path.join(ROOT_DIR, 'src', 'i18n', 'en.ts');
  const viKeys = extractTsStringKeys(viPath);
  const enKeys = extractTsStringKeys(enPath);
  const viSet = new Set(viKeys);
  const enSet = new Set(enKeys);
  const missingInEn = viKeys.filter((k) => !enSet.has(k));
  const missingInVi = enKeys.filter((k) => !viSet.has(k));
  return {
    viCount: viKeys.length,
    enCount: enKeys.length,
    missingInEn,
    missingInVi,
    ok: missingInEn.length === 0 && missingInVi.length === 0 && viKeys.length > 0,
  };
}

function scanCodebase() {
  const srcRoot = path.join(ROOT_DIR, 'src');
  const srcFiles = walkFiles(srcRoot);
  let latestSrcMtimeMs = 0;
  const modules = new Map();
  const detailedFiles = [];

  for (const file of srcFiles) {
    const stat = fs.statSync(file);
    if (stat.mtimeMs > latestSrcMtimeMs) latestSrcMtimeMs = stat.mtimeMs;
    const rel = path.relative(srcRoot, file).replace(/\\/g, '/');
    const topFolder = rel.includes('/') ? rel.split('/')[0] : '(root)';
    const isCode = /\.(ts|tsx|css|js|mjs)$/.test(file);
    const lines = isCode ? countLines(file) : 0;
    const kb = Number((stat.size / 1024).toFixed(1));

    if (!modules.has(topFolder)) {
      modules.set(topFolder, { name: topFolder, files: 0, lines: 0, kb: 0 });
    }
    const mod = modules.get(topFolder);
    mod.files += 1;
    mod.lines += lines;
    mod.kb = Number((mod.kb + kb).toFixed(1));

    detailedFiles.push({
      path: `src/${rel}`,
      lines,
      kb,
      mtimeMs: stat.mtimeMs,
    });
  }

  detailedFiles.sort((a, b) => a.path.localeCompare(b.path));
  const moduleList = Array.from(modules.values()).sort((a, b) => a.name.localeCompare(b.name));

  const distDir = path.join(ROOT_DIR, 'dist');
  const distFiles = walkFiles(distDir);
  const distTotalKb = Number(
    (distFiles.reduce((sum, f) => sum + fs.statSync(f).size, 0) / 1024).toFixed(1)
  );

  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'package.json'), 'utf8'));

  return {
    latestSrcMtimeMs,
    totalSrcFiles: srcFiles.length,
    totalSrcLines: detailedFiles.reduce((sum, f) => sum + f.lines, 0),
    totalSrcKb: Number(detailedFiles.reduce((sum, f) => sum + f.kb, 0).toFixed(1)),
    modules: moduleList,
    detailedFiles,
    distFilesCount: distFiles.length,
    distTotalKb,
    dependencies: Object.entries(pkg.dependencies ?? {}),
    devDependencies: Object.entries(pkg.devDependencies ?? {}),
  };
}

function scanGit() {
  const safeExec = (cmd) => {
    try {
      return execSync(cmd, { cwd: ROOT_DIR, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
    } catch {
      return '';
    }
  };
  const branch = safeExec('git rev-parse --abbrev-ref HEAD') || 'unknown';
  const headShort = safeExec('git rev-parse --short HEAD') || 'unknown';
  const headSubject = safeExec('git log -1 --pretty=%s') || '';
  const headDate = safeExec('git log -1 --pretty=%cI') || '';
  const statusRaw = safeExec('git status --short');
  const statusLines = statusRaw ? statusRaw.split(/\r?\n/).filter(Boolean) : [];
  const modified = statusLines.filter((l) => !l.startsWith('??'));
  const untracked = statusLines.filter((l) => l.startsWith('??'));
  return {
    branch,
    headShort,
    headSubject,
    headDate,
    dirtyCount: statusLines.length,
    modified,
    untracked,
  };
}

function reconcileAutoIncident(state, id, isBroken, title, detail, severity = 'high') {
  const nowIso = new Date().toISOString();
  const existing = state.incidents.find((item) => item.id === id);
  if (isBroken) {
    if (existing) {
      existing.status = 'open';
      existing.title = title;
      existing.detail = detail;
      existing.severity = severity;
      existing.updatedAt = nowIso;
    } else {
      state.incidents.unshift({
        id,
        source: 'auto',
        severity,
        status: 'open',
        title,
        detail,
        createdAt: nowIso,
        updatedAt: nowIso,
        resolvedAt: null,
      });
    }
  } else if (existing && existing.status === 'open') {
    existing.status = 'resolved';
    existing.resolvedAt = nowIso;
    existing.updatedAt = nowIso;
  }
}

function applyCliArgs(state, argv) {
  const args = new Map();
  const multi = { mark: [], done: [], incident: [], resolve: [] };
  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (!token.startsWith('--')) continue;
    const key = token.slice(2);
    const hasVal = i + 1 < argv.length && !argv[i + 1].startsWith('--');
    const next = hasVal ? argv[++i] : 'true';
    if (key in multi) {
      multi[key].push(next);
    } else {
      args.set(key, next);
    }
  }

  const nowIso = new Date().toISOString();

  for (const pair of multi.mark) {
    const [taskId, status] = pair.split('=');
    if (!taskId || !status) continue;
    for (const ms of state.milestones) {
      const task = ms.tasks.find((t) => t.id === taskId);
      if (task) {
        task.status = status;
        task.updatedAt = nowIso;
      }
    }
  }

  for (const msg of multi.done) {
    state.activities.unshift({
      id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      at: nowIso,
      kind: 'done',
      message: msg,
    });
  }

  for (const incTitle of multi.incident) {
    state.incidents.unshift({
      id: `manual-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      source: 'manual',
      severity: args.get('severity') || 'medium',
      status: 'open',
      title: incTitle,
      detail: args.get('detail') || '',
      createdAt: nowIso,
      updatedAt: nowIso,
      resolvedAt: null,
    });
    state.activities.unshift({
      id: `act-inc-${Date.now()}`,
      at: nowIso,
      kind: 'incident',
      message: `Phát sinh sự cố: ${incTitle}`,
    });
  }

  for (const target of multi.resolve) {
    for (const inc of state.incidents) {
      if (inc.status === 'open' && (inc.id === target || inc.title.includes(target))) {
        inc.status = 'resolved';
        inc.resolvedAt = nowIso;
        inc.updatedAt = nowIso;
        state.activities.unshift({
          id: `act-res-${Date.now()}`,
          at: nowIso,
          kind: 'resolve',
          message: `Đã xử lý xong sự cố: ${inc.title}`,
        });
      }
    }
  }

  const checkName = args.get('check');
  if (checkName && state.checks[checkName]) {
    const checkStatus = args.get('status') || 'pass';
    const checkSummary = stripAnsi(args.get('summary') || (checkStatus === 'pass' ? 'Đạt' : 'Thất bại'));
    const checkDetail = stripAnsi(args.get('detail') || '');
    const durationRaw = Number(args.get('duration'));
    state.checks[checkName] = {
      status: checkStatus,
      ranAt: nowIso,
      durationMs: Number.isFinite(durationRaw) ? durationRaw : null,
      summary: checkSummary,
      detail: checkDetail,
    };
    state.runHistory.unshift({
      at: nowIso,
      check: checkName,
      status: checkStatus,
      summary: checkSummary,
      durationMs: Number.isFinite(durationRaw) ? durationRaw : null,
    });
  }

  if (args.get('from-git') === 'true') {
    const gitInfo = scanGit();
    state.activities.unshift({
      id: `act-git-${Date.now()}`,
      at: nowIso,
      kind: 'git',
      message: `Commit mới ${gitInfo.headShort}: ${gitInfo.headSubject}`,
    });
  }

  state.activities = state.activities.slice(0, 40);
  state.runHistory = state.runHistory.slice(0, 30);
}

function getEffectiveCheckState(checkEntry, latestSrcMtimeMs) {
  if (!checkEntry || !checkEntry.ranAt || checkEntry.status === 'unknown') {
    return { badge: 'UNKNOWN', tone: 'warn', label: 'Chưa chạy', stale: true };
  }
  const ranMs = Date.parse(checkEntry.ranAt);
  const stale = Number.isFinite(ranMs) && latestSrcMtimeMs > ranMs + 1000;
  if (checkEntry.status === 'fail') {
    return { badge: 'FAIL', tone: 'bad', label: 'Lỗi', stale };
  }
  if (stale) {
    return { badge: 'STALE', tone: 'warn', label: 'Mã mới sửa — cần chạy lại', stale: true };
  }
  return { badge: 'PASS', tone: 'ok', label: 'Đạt', stale: false };
}

function renderHtml(state, scan) {
  const { codebase, assets, forbidden, docsImports, i18nParity, git } = scan;

  const totalTasks = state.milestones.reduce((sum, m) => sum + m.tasks.length, 0);
  const doneTasks = state.milestones.reduce(
    (sum, m) => sum + m.tasks.filter((t) => t.status === 'done').length,
    0
  );
  const overallPct = totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0;

  const checkEntries = [
    { key: 'test', title: 'Unit & Flow Tests (Vitest)' },
    { key: 'lint', title: 'ESLint (0 warning)' },
    { key: 'tsc', title: 'TypeScript Strict (tsc --noEmit)' },
    { key: 'build', title: 'Production Build (Vite)' },
  ].map((item) => ({
    ...item,
    data: state.checks[item.key],
    effective: getEffectiveCheckState(state.checks[item.key], codebase.latestSrcMtimeMs),
  }));

  const openIncidents = state.incidents.filter((i) => i.status === 'open');
  const resolvedIncidents = state.incidents.filter((i) => i.status === 'resolved');

  const hasFatal =
    checkEntries.some((c) => c.effective.tone === 'bad') ||
    !forbidden.ok ||
    assets.oversized.length > 0 ||
    docsImports.length > 0 ||
    !i18nParity.ok;
  const hasWarn =
    !hasFatal &&
    (openIncidents.length > 0 || checkEntries.some((c) => c.effective.tone === 'warn'));

  const healthLabel = hasFatal
    ? 'CẦN XỬ LÝ LỖI'
    : hasWarn
      ? 'CẦN KIỂM TRA / CẬP NHẬT'
      : 'HỆ THỐNG KHỎE MẠNH';
  const healthClass = hasFatal ? 'bad' : hasWarn ? 'warn' : 'ok';

  const statusPill = (status) => {
    if (status === 'done') return '<span class="pill ok">Hoàn thành</span>';
    if (status === 'in_progress') return '<span class="pill warn">Đang làm</span>';
    if (status === 'blocked') return '<span class="pill bad">Vướng lỗi</span>';
    return '<span class="pill muted">Chờ triển khai</span>';
  };

  return `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Họa v2 — Bảng Sức Khỏe & Tiến Độ Hệ Thống (Chỉ Xem)</title>
  <style>
    :root {
      --navy-deep: #111D67;
      --navy-mid: #1E32B1;
      --navy-bright: #3357C2;
      --bg-page: #F3F6FC;
      --bg-card: #FFFFFF;
      --text-main: #0F172A;
      --text-muted: #475569;
      --border: #DCE3F0;
      --ok-bg: #E8F7EE;
      --ok-fg: #146C3B;
      --warn-bg: #FEF5E6;
      --warn-fg: #9A5500;
      --bad-bg: #FDECEC;
      --bad-fg: #A61B1B;
      --muted-bg: #EEF2F8;
      --muted-fg: #475569;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: 'Segoe UI', -apple-system, BlinkMacSystemFont, Roboto, sans-serif;
      background: var(--bg-page);
      color: var(--text-main);
      line-height: 1.5;
    }
    header.hero {
      background: linear-gradient(135deg, var(--navy-deep) 0%, var(--navy-mid) 100%);
      color: #FFFFFF;
      padding: 24px 20px;
      border-bottom: 4px solid #4C7CDC;
    }
    .container { max-width: 1200px; margin: 0 auto; }
    .hero-top {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: flex-start;
      gap: 16px;
    }
    .hero h1 { margin: 0 0 6px; font-size: 1.5rem; letter-spacing: -0.01em; }
    .hero p { margin: 0; color: #DCE6FF; font-size: 0.92rem; }
    .readonly-badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      background: rgba(255,255,255,0.14);
      border: 1px solid rgba(255,255,255,0.28);
      padding: 6px 12px;
      border-radius: 999px;
      font-size: 0.8rem;
      font-weight: 600;
      color: #FFFFFF;
    }
    .hero-kpis {
      margin-top: 18px;
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
      gap: 12px;
    }
    .kpi {
      background: rgba(255,255,255,0.1);
      border: 1px solid rgba(255,255,255,0.18);
      border-radius: 10px;
      padding: 12px 14px;
    }
    .kpi .k-label { font-size: 0.78rem; color: #CBD8FF; text-transform: uppercase; letter-spacing: 0.04em; }
    .kpi .k-val { font-size: 1.25rem; font-weight: 700; margin-top: 4px; font-variant-numeric: tabular-nums; }
    main { padding: 22px 20px 44px; }
    .grid-2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(340px, 1fr)); gap: 16px; margin-bottom: 16px; }
    .card {
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 18px;
      box-shadow: 0 2px 8px rgba(17, 29, 103, 0.04);
      margin-bottom: 16px;
    }
    .card h2 {
      margin: 0 0 12px;
      font-size: 1.08rem;
      color: var(--navy-deep);
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
    }
    .pill {
      display: inline-block;
      padding: 2px 9px;
      border-radius: 999px;
      font-size: 0.76rem;
      font-weight: 600;
      white-space: nowrap;
    }
    .pill.ok { background: var(--ok-bg); color: var(--ok-fg); }
    .pill.warn { background: var(--warn-bg); color: var(--warn-fg); }
    .pill.bad { background: var(--bad-bg); color: var(--bad-fg); }
    .pill.muted { background: var(--muted-bg); color: var(--muted-fg); }
    .check-row {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 12px;
      padding: 10px 0;
      border-top: 1px solid var(--border);
    }
    .check-row:first-of-type { border-top: none; padding-top: 2px; }
    .check-title { font-weight: 600; font-size: 0.92rem; }
    .check-meta { font-size: 0.8rem; color: var(--text-muted); margin-top: 2px; }
    .progress-bar {
      height: 10px;
      background: #E5ECF8;
      border-radius: 999px;
      overflow: hidden;
      margin: 8px 0 10px;
    }
    .progress-fill { height: 100%; background: var(--navy-mid); border-radius: 999px; }
    .ms-block {
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 14px;
      margin-bottom: 12px;
      background: #FAFBFD;
    }
    .ms-header { display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap; }
    .ms-title { font-weight: 700; color: var(--navy-deep); font-size: 0.96rem; }
    .task-list { list-style: none; padding: 0; margin: 8px 0 0; }
    .task-list li {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 10px;
      padding: 6px 0;
      border-top: 1px dashed #E2E8F0;
      font-size: 0.88rem;
    }
    .task-list li:first-child { border-top: none; }
    .incident-item {
      border-left: 4px solid var(--bad-fg);
      background: #FFF9F9;
      padding: 10px 12px;
      border-radius: 6px;
      margin-bottom: 10px;
    }
    .incident-item.warn-border { border-left-color: var(--warn-fg); background: #FFFBF2; }
    .incident-item.resolved-item { border-left-color: var(--ok-fg); background: #F5FBF7; }
    table { width: 100%; border-collapse: collapse; font-size: 0.85rem; }
    th, td { text-align: left; padding: 7px 8px; border-bottom: 1px solid var(--border); }
    th { color: var(--navy-deep); font-weight: 600; background: #F7F9FD; }
    td.num, th.num { text-align: right; font-variant-numeric: tabular-nums; }
    details { margin-top: 10px; }
    summary {
      cursor: pointer;
      color: var(--navy-mid);
      font-weight: 600;
      font-size: 0.86rem;
      user-select: none;
    }
    code {
      font-family: Consolas, 'Courier New', monospace;
      font-size: 0.82rem;
      background: #EEF2F8;
      padding: 1px 5px;
      border-radius: 4px;
    }
    .footer-note {
      text-align: center;
      color: var(--text-muted);
      font-size: 0.8rem;
      margin-top: 20px;
    }
  </style>
</head>
<body>
  <header class="hero">
    <div class="container">
      <div class="hero-top">
        <div>
          <h1>Họa v2 — Bảng Theo Dõi Sức Khỏe &amp; Tiến Độ Hệ Thống</h1>
          <p>Dữ liệu tự động tổng hợp từ hệ thống kiểm tra &amp; mã nguồn. Nhấn <strong>F5</strong> để tải trạng thái mới nhất.</p>
        </div>
        <div class="readonly-badge" aria-label="Chế độ chỉ xem">
          <span>CHẾ ĐỘ CHỈ XEM (READ-ONLY)</span>
        </div>
      </div>

      <div class="hero-kpis">
        <div class="kpi">
          <div class="k-label">Trạng thái chung</div>
          <div class="k-val"><span class="pill ${healthClass}">${escapeHtml(healthLabel)}</span></div>
        </div>
        <div class="kpi">
          <div class="k-label">Tiến độ tổng (M0–M4)</div>
          <div class="k-val">${overallPct}% (${doneTasks}/${totalTasks} đầu việc)</div>
        </div>
        <div class="kpi">
          <div class="k-label">Vấn đề phát sinh đang mở</div>
          <div class="k-val">${openIncidents.length} sự cố</div>
        </div>
        <div class="kpi">
          <div class="k-label">Cập nhật lần cuối (VN)</div>
          <div class="k-val" style="font-size:0.98rem;">${escapeHtml(formatVnDate(state.updatedAt))}</div>
        </div>
      </div>
    </div>
  </header>

  <main class="container">
    <section class="card" aria-labelledby="sec-incidents">
      <h2 id="sec-incidents">
        <span>1. Vấn Đề Phát Sinh &amp; Cảnh Báo Tự Động</span>
        <span class="pill ${openIncidents.length === 0 ? 'ok' : 'bad'}">${openIncidents.length === 0 ? 'Không có sự cố mở' : `${openIncidents.length} đang mở`}</span>
      </h2>
      ${
        openIncidents.length === 0
          ? '<p class="check-meta">Hiện tại toàn bộ cổng kiểm tra, ngân sách ảnh WebP, từ cấm và đồng bộ i18n đều ổn định.</p>'
          : openIncidents
              .map(
                (inc) => `
          <div class="incident-item ${inc.severity === 'medium' || inc.severity === 'low' ? 'warn-border' : ''}">
            <div class="check-title">[${escapeHtml(inc.source.toUpperCase())} • ${escapeHtml(inc.severity.toUpperCase())}] ${escapeHtml(inc.title)}</div>
            ${inc.detail ? `<div class="check-meta">${escapeHtml(inc.detail)}</div>` : ''}
            <div class="check-meta">Phát sinh lúc: ${escapeHtml(formatVnDate(inc.createdAt))}</div>
          </div>`
              )
              .join('')
      }
      ${
        resolvedIncidents.length > 0
          ? `<details>
              <summary>Xem lịch sử sự cố đã xử lý (${resolvedIncidents.length})</summary>
              <div style="margin-top:8px;">
                ${resolvedIncidents
                  .slice(0, 15)
                  .map(
                    (inc) => `
                  <div class="incident-item resolved-item">
                    <div class="check-title">${escapeHtml(inc.title)}</div>
                    <div class="check-meta">Đã khắc phục lúc: ${escapeHtml(formatVnDate(inc.resolvedAt))}</div>
                  </div>`
                  )
                  .join('')}
              </div>
            </details>`
          : ''
      }
    </section>

    <div class="grid-2">
      <section class="card" aria-labelledby="sec-quality">
        <h2 id="sec-quality"><span>2. Cổng Kiểm Tra Kỹ Thuật (Quality Gate)</span></h2>
        ${checkEntries
          .map(
            (c) => `
          <div class="check-row">
            <div>
              <div class="check-title">${escapeHtml(c.title)}</div>
              <div class="check-meta">${escapeHtml(c.data.summary || '—')}${c.data.durationMs ? ` • ${c.data.durationMs} ms` : ''}</div>
              <div class="check-meta">Chạy lúc: ${escapeHtml(formatVnDate(c.data.ranAt))}</div>
            </div>
            <span class="pill ${c.effective.tone}">${escapeHtml(c.effective.badge)}</span>
          </div>`
          )
          .join('')}
      </section>

      <section class="card" aria-labelledby="sec-compliance">
        <h2 id="sec-compliance"><span>3. Quét Tuân Thủ Quy Tắc Dự Án (Tự Động)</span></h2>
        <div class="check-row">
          <div>
            <div class="check-title">Kiểm tra từ cấm VI / EN (<code>src/content/</code> &amp; <code>src/i18n/</code>)</div>
            <div class="check-meta">Đã quét ${forbidden.scannedFiles} tệp • ${forbidden.violations.length} vi phạm ngoài tuyên bố miễn trừ</div>
          </div>
          <span class="pill ${forbidden.ok ? 'ok' : 'bad'}">${forbidden.ok ? 'SẠCH' : 'VI PHẠM'}</span>
        </div>
        <div class="check-row">
          <div>
            <div class="check-title">Ngân sách ảnh thương hiệu (<code>src/assets/brand/* &lt;= 250 KB</code>)</div>
            <div class="check-meta">${assets.totalFiles} tệp • Tổng ${assets.totalKb} KB • Quá giới hạn: ${assets.oversized.length}</div>
          </div>
          <span class="pill ${assets.oversized.length === 0 ? 'ok' : 'bad'}">${assets.oversized.length === 0 ? 'ĐẠT' : 'VƯỢT 250KB'}</span>
        </div>
        <div class="check-row">
          <div>
            <div class="check-title">Chống import file nặng trực tiếp từ <code>docs/</code></div>
            <div class="check-meta">Số tệp vi phạm trong <code>src/</code>: ${docsImports.length}</div>
          </div>
          <span class="pill ${docsImports.length === 0 ? 'ok' : 'bad'}">${docsImports.length === 0 ? 'AN TOÀN' : 'CẢNH BÁO'}</span>
        </div>
        <div class="check-row">
          <div>
            <div class="check-title">Đồng bộ khóa song ngữ (<code>vi.ts</code> vs <code>en.ts</code>)</div>
            <div class="check-meta">VI: ${i18nParity.viCount} khóa • EN: ${i18nParity.enCount} khóa • Lệch: ${i18nParity.missingInEn.length + i18nParity.missingInVi.length}</div>
          </div>
          <span class="pill ${i18nParity.ok ? 'ok' : 'bad'}">${i18nParity.ok ? 'KHỚP 100%' : 'LỆCH KHÓA'}</span>
        </div>
      </section>
    </div>

    <section class="card" aria-labelledby="sec-milestones">
      <h2 id="sec-milestones">
        <span>4. Tiến Độ 4 Milestones (Theo PROJECT_ROADMAP.md)</span>
        <span class="pill muted">${doneTasks}/${totalTasks} xong</span>
      </h2>
      <div class="progress-bar" aria-label="Tiến độ tổng ${overallPct}%">
        <div class="progress-fill" style="width:${overallPct}%;"></div>
      </div>
      ${state.milestones
        .map((ms) => {
          const msDone = ms.tasks.filter((t) => t.status === 'done').length;
          const msPct = ms.tasks.length > 0 ? Math.round((msDone / ms.tasks.length) * 100) : 0;
          return `
        <div class="ms-block">
          <div class="ms-header">
            <span class="ms-title">${escapeHtml(ms.name)} <span class="pill muted">${escapeHtml(ms.phase)}</span></span>
            <span class="pill ${msPct === 100 ? 'ok' : msDone > 0 ? 'warn' : 'muted'}">${msPct}% (${msDone}/${ms.tasks.length})</span>
          </div>
          <ul class="task-list">
            ${ms.tasks
              .map(
                (t) => `
              <li>
                <span><code>${escapeHtml(t.id)}</code> ${escapeHtml(t.title)}</span>
                ${statusPill(t.status)}
              </li>`
              )
              .join('')}
          </ul>
        </div>`;
        })
        .join('')}
    </section>

    <div class="grid-2">
      <section class="card" aria-labelledby="sec-activity">
        <h2 id="sec-activity"><span>5. Nhật Ký Đầu Việc &amp; Lịch Sử Kiểm Tra</span></h2>
        <ul class="task-list">
          ${state.activities
            .slice(0, 12)
            .map(
              (act) => `
            <li>
              <span>${escapeHtml(act.message)}</span>
              <span class="check-meta" style="white-space:nowrap;">${escapeHtml(formatVnDate(act.at))}</span>
            </li>`
            )
            .join('')}
        </ul>
        ${
          state.runHistory.length > 0
            ? `<details>
                <summary>Lịch sử chạy kiểm tra gần đây (${state.runHistory.length})</summary>
                <table style="margin-top:8px;">
                  <thead><tr><th>Thời gian</th><th>Lệnh</th><th>Trạng thái</th><th>Tóm tắt</th></tr></thead>
                  <tbody>
                    ${state.runHistory
                      .slice(0, 15)
                      .map(
                        (r) => `
                      <tr>
                        <td>${escapeHtml(formatVnDate(r.at))}</td>
                        <td><code>${escapeHtml(r.check)}</code></td>
                        <td><span class="pill ${r.status === 'pass' ? 'ok' : 'bad'}">${escapeHtml(r.status.toUpperCase())}</span></td>
                        <td>${escapeHtml(r.summary)}</td>
                      </tr>`
                      )
                      .join('')}
                  </tbody>
                </table>
              </details>`
            : ''
        }
      </section>

      <section class="card" aria-labelledby="sec-git">
        <h2 id="sec-git"><span>6. Trạng Thái Git &amp; Môi Trường Phát Hành</span></h2>
        <div class="check-row">
          <div>
            <div class="check-title">Nhánh hiện tại &amp; Commit mới nhất</div>
            <div class="check-meta"><code>${escapeHtml(git.branch)}</code> @ <code>${escapeHtml(git.headShort)}</code> — ${escapeHtml(git.headSubject)}</div>
            <div class="check-meta">Thời gian commit: ${escapeHtml(formatVnDate(git.headDate))}</div>
          </div>
          <span class="pill ${git.dirtyCount === 0 ? 'ok' : 'warn'}">${git.dirtyCount} file chưa commit</span>
        </div>
        <div class="check-row">
          <div>
            <div class="check-title">Bản dựng Production (<code>dist/</code>)</div>
            <div class="check-meta">${codebase.distFilesCount} tệp • Tổng ${codebase.distTotalKb} KB • Link chính: <code>https://ulis-pi.vercel.app</code></div>
          </div>
        </div>
        <details>
          <summary>Xem danh sách thay đổi Git cục bộ (${git.dirtyCount})</summary>
          <ul class="task-list" style="margin-top:8px;">
            ${
              git.dirtyCount === 0
                ? '<li><span>Working tree sạch</span></li>'
                : [...git.modified, ...git.untracked]
                    .slice(0, 40)
                    .map((line) => `<li><code>${escapeHtml(line)}</code></li>`)
                    .join('')
            }
          </ul>
        </details>
      </section>
    </div>

    <section class="card" aria-labelledby="sec-inventory">
      <h2 id="sec-inventory">
        <span>7. Thống Kê Mã Nguồn, Ảnh Thương Hiệu &amp; Thư Viện</span>
        <span class="pill muted">${codebase.totalSrcFiles} tệp src/ • ${codebase.totalSrcLines} dòng</span>
      </h2>
      <table>
        <thead>
          <tr><th>Thư mục (<code>src/</code>)</th><th class="num">Số tệp</th><th class="num">Số dòng code</th><th class="num">Dung lượng (KB)</th></tr>
        </thead>
        <tbody>
          ${codebase.modules
            .map(
              (m) => `
            <tr>
              <td><code>src/${escapeHtml(m.name)}/</code></td>
              <td class="num">${m.files}</td>
              <td class="num">${m.lines}</td>
              <td class="num">${m.kb}</td>
            </tr>`
            )
            .join('')}
        </tbody>
      </table>

      <details>
        <summary>Chi tiết ảnh thương hiệu đã nén trong src/assets/brand/ (${assets.items.length} tệp)</summary>
        <table style="margin-top:8px;">
          <thead><tr><th>Đường dẫn</th><th class="num">Dung lượng (KB)</th><th>Giới hạn 250 KB</th></tr></thead>
          <tbody>
            ${assets.items
              .map(
                (a) => `
              <tr>
                <td><code>${escapeHtml(a.relPath)}</code></td>
                <td class="num">${a.kb}</td>
                <td><span class="pill ${a.ok ? 'ok' : 'bad'}">${a.ok ? 'ĐẠT' : 'QUÁ TẢI'}</span></td>
              </tr>`
              )
              .join('')}
          </tbody>
        </table>
      </details>

      <details>
        <summary>Chi tiết toàn bộ ${codebase.detailedFiles.length} tệp trong src/</summary>
        <table style="margin-top:8px;">
          <thead><tr><th>Tệp</th><th class="num">Số dòng</th><th class="num">Dung lượng (KB)</th></tr></thead>
          <tbody>
            ${codebase.detailedFiles
              .map(
                (f) => `
              <tr>
                <td><code>${escapeHtml(f.path)}</code></td>
                <td class="num">${f.lines}</td>
                <td class="num">${f.kb}</td>
              </tr>`
              )
              .join('')}
          </tbody>
        </table>
      </details>

      <details>
        <summary>Thư viện đã cài trong package.json (${codebase.dependencies.length} runtime / ${codebase.devDependencies.length} dev)</summary>
        <div class="grid-2" style="margin-top:8px; margin-bottom:0;">
          <table>
            <thead><tr><th>Dependencies</th><th>Phiên bản</th></tr></thead>
            <tbody>
              ${codebase.dependencies.map(([k, v]) => `<tr><td><code>${escapeHtml(k)}</code></td><td>${escapeHtml(v)}</td></tr>`).join('')}
            </tbody>
          </table>
          <table>
            <thead><tr><th>DevDependencies</th><th>Phiên bản</th></tr></thead>
            <tbody>
              ${codebase.devDependencies.map(([k, v]) => `<tr><td><code>${escapeHtml(k)}</code></td><td>${escapeHtml(v)}</td></tr>`).join('')}
            </tbody>
          </table>
        </div>
      </details>
    </section>

    <p class="footer-note">
      Sinh tự động bởi <code>scripts/sync-status.mjs</code> • Lưu cục bộ tại <code>hoa-status.html</code> (chỉ xem, không chỉnh sửa trực tiếp).
    </p>
  </main>
</body>
</html>
`;
}

export function syncStatus(argv = process.argv.slice(2)) {
  if (process.env.HOA_SKIP_NPM_POST_SYNC === '1' && argv.includes('--from-npm-hook')) {
    return { state: null, htmlPath: HTML_PATH };
  }
  const state = loadState();
  applyCliArgs(state, argv);

  const codebase = scanCodebase();
  const assets = scanAssets();
  const forbidden = scanForbiddenWords();
  const docsImports = scanDocsImportsInSrc();
  const i18nParity = scanI18nParity();
  const git = scanGit();

  reconcileAutoIncident(
    state,
    'auto-forbidden-words',
    !forbidden.ok,
    'Phát hiện từ cấm trong kho chữ VI/EN',
    forbidden.violations.map((v) => `${v.file}:${v.line} (${v.word})`).join(', '),
    'high'
  );
  reconcileAutoIncident(
    state,
    'auto-asset-budget',
    assets.oversized.length > 0,
    'Có tệp ảnh vượt ngân sách 250 KB trong src/assets/',
    assets.oversized.map((a) => `${a.relPath} (${a.kb} KB)`).join(', '),
    'high'
  );
  reconcileAutoIncident(
    state,
    'auto-docs-import',
    docsImports.length > 0,
    'Có tệp trong src/ import trực tiếp từ thư mục docs/',
    docsImports.join(', '),
    'high'
  );
  reconcileAutoIncident(
    state,
    'auto-i18n-parity',
    !i18nParity.ok,
    'Khóa dịch vi.ts và en.ts không đồng bộ',
    `Thiếu ở EN: ${i18nParity.missingInEn.join(', ') || '0'}; Thiếu ở VI: ${i18nParity.missingInVi.join(', ') || '0'}`,
    'high'
  );

  for (const key of ['test', 'lint', 'tsc', 'build']) {
    const chk = state.checks[key];
    reconcileAutoIncident(
      state,
      `auto-check-${key}`,
      chk.status === 'fail',
      `Kiểm tra ${key.toUpperCase()} bị lỗi`,
      chk.detail || chk.summary,
      'high'
    );
  }

  state.updatedAt = new Date().toISOString();
  fs.writeFileSync(STATE_PATH, JSON.stringify(state, null, 2), 'utf8');

  const html = renderHtml(state, { codebase, assets, forbidden, docsImports, i18nParity, git });
  fs.writeFileSync(HTML_PATH, html, 'utf8');
  return { state, htmlPath: HTML_PATH };
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  const { htmlPath } = syncStatus();
  console.log(`Updated ${path.basename(htmlPath)} cleanly.`);
}
