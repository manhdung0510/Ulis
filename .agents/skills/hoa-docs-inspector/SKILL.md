---
name: hoa-docs-inspector
description: >-
  Extract text, embedded images, and page layouts from heavy DOCX, ZIP, and PDF design files
  in docs/ on Windows without requiring pypdf or pdftotext. Use when read_file omits large PDF/DOCX
  payloads or when checking new ULIS design specs, handbooks, or experience notebooks.
---

# Họa Heavy Docs Inspector Runbook

## Rules
- Never extract temporary inspection files into the repository (`c:\Ulis`). Always write temporary extracts under the conversation's `<scratch>/inspect_docs/` directory.

## Workflow by File Type

### 1. DOCX files (`read_file` omitted due to embedded images or blank check)
- Use Python `zipfile` + `xml.etree.ElementTree` to extract the `.docx` to `<scratch>/inspect_docs/<name>/`.
- Parse `word/document.xml` in order alongside `word/_rels/document.xml.rels` to capture both text paragraphs and the exact placement of `word/media/image*`.
- Check for empty paragraphs only (e.g. a 6 KB `.docx` with only an empty `<w:p>`) before assuming content exists; inspect extracted media images individually via `read_file` with `MediaResolution: "low"`.

### 2. ZIP bundles
- Extract to `<scratch>/inspect_docs/<zip_name>/` via Python `zipfile`, list extracted sizes, and view assets with `read_file`.

### 3. PDF files (>10–15 MB or omitted pages in `read_file`)
- First try smaller page ranges (**3–5 pages per `read_file` call**, `MediaResolution: "low"`).
- If a PDF still returns `omitted: unavailable` (e.g. >15 MB print export or Canva flattened images):
  1. Check compressed `FlateDecode` streams and `/ToUnicode` CMaps (`beginbfchar` / `beginbfrange`) via built-in Python `zlib` to decode embedded Vietnamese Unicode text.
  2. Never guess unseen hand-drawn artwork/diagrams; ask the user for compressed PDF splits (`< 8–10 MB`) or `.png`/`.jpg` screenshots of those specific pages.
