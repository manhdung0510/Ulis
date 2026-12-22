---
name: hoa-release-deploy
description: >-
  Run the Họa verification gate, safely stage changes without large docs binaries or local caches,
  and commit/push to trigger Vercel and GitHub Pages deployments on Windows PowerShell 5.1.
  Use when committing, pushing, troubleshooting Vercel build failures, or deploying updates in c:\Ulis.
---

# Họa Release & Deploy Runbook (Windows + Vercel + GitHub Pages)

## Preconditions & Shell Rules
- **Explicit Trigger Only**: **Never** auto-commit, push, or deploy after code/doc edits unless the user explicitly instructs you to commit, push, or deploy.
- Shell is Windows PowerShell 5.1: **never use `&&`**. Separate commands with `;` and check `$LASTEXITCODE`.
- Ensure [vercel.json](../../../vercel.json) keeps `"installCommand": "npm ci"` and `"outputDirectory": "dist"`.
- Ensure [.gitignore](../../../.gitignore) ignores `node_modules/`, `.vercel`, and `.env*` (never commit Windows `node_modules` without Linux `+x` permissions).
- On Vercel, GitHub repo names with capitals (`manhdung0510/Ulis`) must map to a **lowercase** Vercel Project Name (e.g. `ulis` or `ulis-hoa`).

## Steps
1. **Quality Gate (run sandboxed first)**:
   ```powershell
   npm test; if ($LASTEXITCODE -eq 0) { npm run lint }; if ($LASTEXITCODE -eq 0) { npx tsc --noEmit }; if ($LASTEXITCODE -eq 0) { npm run build }
   ```
   Sync `hoa-status.html` (`npm run status:sync` or `node scripts/sync-status.mjs`) after updating `.hoa-status-state.json` (or run `npm run qa:gate` directly).
2. **Binary & Cache Audit**:
   Run `git status --short`. **Do not** run blind `git add .` when `docs/` contains large raw `.pdf`, `.zip`, or uncompressed cover `.png` files (`> 5 MB`), or local scratch files (`prompt.ini`, gitignored `.hoa-status-state.json`, `hoa-status.html`). Stage explicit valid paths (`src/`, `docs/*.md`, `src/assets/brand/`, `vercel.json`, `AGENTS.md`, `README.md`, `package.json`, `scripts/`, `dist/` when tracked).
3. **Commit**:
   Run `git add <explicit paths>; if ($LASTEXITCODE -eq 0) { git commit -m "<clear message>" }`.
   *(In restricted sandboxes where `.git/index.lock` raises `Permission denied`, retry only the git lock command with sandbox bypass and identical `toolSummary`.)*
4. **Push & Trigger Dual Deploy**:
   Run `git push origin main` (sandboxed first; if TLS `SEC_E_UNTRUSTED_ROOT` / proxy policy `403` blocks outbound git, retry only `git push origin main` outside sandbox).
   - Primary production updates via Vercel Git Integration (`https://ulis-pi.vercel.app`).
   - Backup updates via `.github/workflows/deploy.yml` (`https://manhdung0510.github.io/Ulis/`).
5. **Verify Live Output (optional CLI/endpoint check)**:
   Run `vercel ls`, `vercel inspect https://ulis-pi.vercel.app`, or an HTTP probe (`fetch`/status check) **outside the sandbox** (`BypassSandbox: true` only for these network/Vercel CLI commands — inside the Windows sandbox, `vercel` fails with `EPERM` on `AppData\Roaming\com.vercel.cli\Data` and outbound HTTPS is blocked). Never mark live visuals verified without checking an actual browser or live deployment status.
