import { readFile, readdir, mkdir, writeFile, copyFile, cp } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { marked } from 'marked';

export const root = fileURLToPath(new URL('../', import.meta.url));
const groups = ['Overview', 'Choose a path', 'Foundations', 'Languages', 'Student life', 'Explore', 'More'];
const escape = value => String(value).replace(/[&<>"']/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[char]);
const fail = (file, message) => { throw new Error(`${file}: ${message}`); };

export async function loadPages(directory = path.join(root, 'content')) {
  const studentPackCard = await readFile(path.join(root, 'partials/student-pack.html'), 'utf8');
  const files = (await readdir(directory)).filter(file => file.endsWith('.md'));
  const pages = [];
  for (const file of files) {
    const source = await readFile(path.join(directory, file), 'utf8');
    const match = source.match(/^---json\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
    if (!match) fail(file, 'expected JSON metadata between ---json and ---');
    const meta = JSON.parse(match[1]);
    for (const field of ['id', 'group', 'title', 'summary', 'audience', 'author', 'lastReviewed']) {
      if (typeof meta[field] !== 'string' || !meta[field].trim()) fail(file, `missing ${field}`);
    }
    if (!/^[a-z][a-z0-9-]*$/.test(meta.id) || file !== `${meta.id}.md`) fail(file, 'ID must match the filename');
    if (!Number.isInteger(meta.order) || meta.order < 1) fail(file, 'order must be a positive integer');
    if (!groups.includes(meta.group)) fail(file, 'unknown navigation group');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(meta.lastReviewed) || !Number.isFinite(Date.parse(meta.lastReviewed)) || new Date(meta.lastReviewed).toISOString().slice(0, 10) !== meta.lastReviewed || meta.lastReviewed > new Date().toISOString().slice(0, 10)) fail(file, 'use a real, non-future review date (YYYY-MM-DD)');
    if ([meta.title, meta.summary, meta.group].some(value => /[<>]/.test(value))) fail(file, 'navigation metadata must be plain text');
    if (meta.authorUrl && (!URL.canParse(meta.authorUrl) || new URL(meta.authorUrl).protocol !== 'https:')) fail(file, 'authorUrl must be an HTTPS URL');
    if (!Array.isArray(meta.resources) || meta.resources.length < 1 || meta.resources.length > 3) fail(file, 'add 1-3 annotated next resources');
    for (const resource of meta.resources) {
      if (!resource.label?.trim() || !resource.note?.trim() || !/^(https:\/\/|#[a-z])/.test(resource.url)) fail(file, 'each resource needs a label, safe URL, and annotation');
    }
    const body = await marked.parse(match[2]
      .replaceAll('{{student-pack-card}}', studentPackCard));
    if (/<script\b|\son\w+\s*=|\b(?:href|src|action|formaction)\s*=\s*["']?\s*(?:javascript|data):/i.test(body)) fail(file, 'scripts, inline event handlers, and unsafe URLs are forbidden');
    if (/<h1\b/i.test(body)) fail(file, 'the template supplies the page title; start headings at ##');
    if (!/try this|practice|build one thing|first contribution|one campus example|weekend checklist|what counts as finished/i.test(body)) fail(file, 'include a concrete practice activity in the Markdown body');
    const resources = `<h2>Where to go next</h2><ul>${meta.resources.map(resource => `<li><a href="${escape(resource.url)}">${escape(resource.label)}</a> - ${escape(resource.note)}</li>`).join('')}</ul>`;
    const author = meta.authorUrl ? `<a href="${escape(meta.authorUrl)}">${escape(meta.author)}</a>` : escape(meta.author);
    const review = `<div class="review-note"><p><strong>Author:</strong> ${author}<br><strong>Last reviewed:</strong> <time datetime="${meta.lastReviewed}">${meta.lastReviewed}</time></p></div>`;
    pages.push({ ...meta, html: body + resources + review });
  }
  pages.sort((a, b) => a.order - b.order);
  if (!pages.length || pages[0].id !== 'home') fail(directory, 'home must be first');
  if (new Set(pages.map(page => page.id)).size !== pages.length || new Set(pages.map(page => page.order)).size !== pages.length) fail(directory, 'duplicate page ID or order');
  for (const page of pages) {
    for (const match of page.html.matchAll(/(?:href="#|data-go=")([^"/]+)(?:\/[^" ]*)?"/g)) {
      if (!pages.some(target => target.id === match[1])) fail(page.id, `broken guide link: ${match[1]}`);
    }
    for (const match of page.html.matchAll(/<a\b[^>]*href="(https:[^"]+)"[^>]*>([\s\S]*?)<\/a>/g)) {
      if (/\.pdf(?:[?#]|$)/i.test(match[1])) fail(page.id, 'PDF links need explicit license/source review before acceptance');
    }
  }
  return pages;
}

if (import.meta.main) {
  const pages = await loadPages();
  if (!process.argv.includes('--check')) {
    const output = path.join(root, 'dist');
    await mkdir(output, { recursive: true });
    await cp(path.join(root, 'assets'), path.join(output, 'assets'), { recursive: true });
    for (const file of ['index.html', 'styles.css', 'app.js', 'LICENSE']) await copyFile(path.join(root, file), path.join(output, file));
    const data = 'const pages = ' + JSON.stringify(pages, null, 2) + ';\n';
    await writeFile(path.join(root, 'pages.js'), data);
    await writeFile(path.join(output, 'pages.js'), data);
    await writeFile(path.join(output, '.nojekyll'), '');
  }
  console.log(`${pages.length} pages: metadata, activities, resource annotations, and internal links passed.${process.argv.includes('--check') ? '' : ' Built dist/.'}`);
}
