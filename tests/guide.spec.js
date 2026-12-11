import { test, expect } from '@playwright/test';
import { mkdtemp, readdir, readFile, writeFile, copyFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { loadPages, root } from '../scripts/build.mjs';

const ids = ['home', 'first-week', 'paths', 'programming', 'math', 'databases', 'systems', 'git', 'languages', 'java', 'javascript', 'sql', 'python', 'coursework', 'trends', 'projects', 'resources', 'notes', 'about', 'contributors'];

test('student benefits badge opens the enrollment guide on desktop and mobile', async ({ page }) => {
  for (const width of [1280, 375]) {
    await page.setViewportSize({ width, height: 850 });
    await page.goto('/Buklat/#home');
    await page.evaluate(() => document.documentElement.dataset.theme = 'light');
    await page.locator('.student-pack-badge').hover();
    await expect(page.locator('.student-pack-badge')).toHaveCSS('color', 'rgb(217, 240, 251)');
    await expect(page.locator('.student-pack-discover')).toHaveCount(0);
    await page.getByRole('link', { name: 'GitHub Student Developer Pack', exact: true }).click();
    await expect(page).toHaveURL(/#git\/student-developer-pack$/);
    await expect(page.locator('#student-developer-pack')).toBeFocused();
    await expect(page.locator('#content .student-pack-card:not(.student-pack-discover)')).toHaveCount(1);
    await expect(page.locator('.student-pack-badge')).toBeVisible();
    await expect(page.getByRole('link', { name: 'Education benefits settings', exact: true })).toHaveAttribute('href', 'https://github.com/settings/education/benefits');
    await expect(page.locator('#section-3')).toHaveText('Where to go next');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
});

test('resource categories keep their links after reordering', async ({ page }) => {
  await page.goto('/Buklat/#resources');
  const headings = await page.locator('#content h2').allTextContents();
  expect(headings.slice(-3)).toEqual(['Books and long-form material', 'Practice', 'Where to go next']);
  await expect(page.locator('#section-5')).toHaveText('Editors and IDEs');
  await expect(page.locator('#section-6')).toHaveText('Git and collaboration');
  await expect(page.getByRole('link', { name: 'The Odin Project', exact: true })).toHaveAttribute('href', 'https://www.theodinproject.com/paths/foundations/courses/foundations');
  await expect(page.getByRole('link', { name: 'Codewars', exact: true })).toHaveAttribute('href', 'https://www.codewars.com/');
  await expect(page.getByRole('link', { name: 'LeetCode', exact: true })).toHaveAttribute('href', 'https://leetcode.com/explore/');
  await page.goto('/Buklat/#resources/section-3');
  await expect(page.locator('#section-3')).toHaveText('Books and long-form material');
  await expect(page.locator('#section-3')).toBeFocused();
  await page.locator('#sidebar .side-link[href="#sloppy-direction"]').click();
  await expect(page.locator('h1')).toHaveText('Sloppy direction');
});

test('mobile contents reaches Java practice and device setup', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/Buklat/#java');
  const outline = page.locator('.page-outline');
  await outline.locator('summary').click();
  await outline.getByRole('link', { name: 'Build one thing', exact: true }).click();
  await expect(page.locator('#section-2')).toHaveText('Build one thing');
  await expect(page.locator('#section-2')).toBeFocused();
  await expect(outline).not.toHaveAttribute('open', '');
  await page.goto('/Buklat/#first-week');
  await outline.locator('summary').click();
  await outline.getByRole('link', { name: 'Device and software setup', exact: true }).click();
  await expect(page.locator('#section-4')).toBeFocused();
  await expect(page.getByRole('link', { name: 'Apache NetBeans', exact: true })).toHaveAttribute('href', 'https://netbeans.apache.org/front/main/download/index.html');
  await expect(page.getByRole('link', { name: 'JStudio', exact: true })).toHaveAttribute('href', /com\.qamar\.ide\.java/);
  await expect(page.getByRole('link', { name: 'Jvdroid', exact: true })).toHaveAttribute('href', /ru\.iiec\.jvdroid/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.goto('/Buklat/#home/section-4');
  await expect(page.locator('h1')).toHaveText('Your first weekend');
  await expect(page.locator('#section-4')).toHaveText('Device and software setup');
  await expect(page.locator('#section-4')).toBeFocused();
});

test('section tabs select the right guide group and local fonts load under a project path', async ({ page }) => {
  await page.goto('/Buklat/');
  await expect(page.locator('.page-context')).toHaveCount(0);
  await expect(page.locator('.brand-mark')).toHaveJSProperty('complete', true);
  expect(await page.locator('.brand-mark').evaluate(image => image.naturalWidth)).toBeGreaterThan(0);
  const icon = await page.request.get('/Buklat/assets/icon.svg');
  expect(icon.status()).toBe(200);
  expect(icon.headers()['content-type']).toContain('image/svg+xml');
  const tabs = page.getByRole('navigation', { name: 'Guide sections', exact: true });
  await expect(tabs.locator('[aria-current="page"]')).toHaveText('Start here');
  await tabs.getByRole('link', { name: 'Foundations', exact: true }).click();
  await expect(page.locator('h1')).toHaveText('Programming fundamentals');
  await expect(tabs.locator('[aria-current="page"]')).toHaveText('Foundations');
  await page.locator('#sidebar .side-link[href="#java"]').click();
  await expect(tabs.locator('[aria-current="page"]')).toHaveText('Languages');
  await expect(page.getByRole('navigation', { name: 'Breadcrumb' })).toContainText('Languages');
  const fonts = await page.evaluate(async () => {
    await document.fonts.ready;
    return { inter: document.fonts.check('400 15px Inter'), headings: document.fonts.check('800 25px "Bricolage Grotesque"') };
  });
  expect(fonts).toEqual({ inter: true, headings: true });
  for (const name of ['inter-latin.woff2', 'bricolage-grotesque-latin.woff2']) {
    const response = await page.request.get(`/Buklat/assets/fonts/${name}`);
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('font/woff2');
  }
});

test('editorial checks catch broken reader links and impossible review dates', async () => {
  const directory = await mkdtemp(path.join(tmpdir(), 'buklat-check-'));
  try {
    for (const file of await readdir(path.join(root, 'content'))) {
      if (file.endsWith('.md')) await copyFile(path.join(root, 'content', file), path.join(directory, file));
    }
    const home = path.join(directory, 'home.md');
    const source = await readFile(home, 'utf8');
    await writeFile(home, source + '\n[Broken page](#not-a-guide-page)\n');
    await expect(loadPages(directory)).rejects.toThrow('broken guide link');
    await writeFile(home, source.replace(/"lastReviewed":\s*"[^"]+"/, '"lastReviewed": "2026-02-30"'));
    await expect(loadPages(directory)).rejects.toThrow('real, non-future review date');
    await writeFile(home, source + '\nFor data: start with one question.\n');
    await expect(loadPages(directory)).resolves.toBeDefined();
    await writeFile(home, source + '\n<a href="javascript:alert(1)">Unsafe link</a>\n');
    await expect(loadPages(directory)).rejects.toThrow('unsafe URLs are forbidden');
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});

test('all existing pages, sidebar links, and project base paths work', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('response', response => { if (response.status() >= 400) errors.push(response.url()); });
  await page.goto('/Buklat/');
  await expect(page.locator('h1')).toHaveText('The freshie guide');
  const linkedIds = await page.locator('#sidebar .side-link').evaluateAll(links => links.map(link => link.hash.slice(1)));
  expect(linkedIds).toEqual(expect.arrayContaining(ids));
  for (const id of linkedIds) {
    await page.locator(`#sidebar .side-link[href="#${id}"]`).click();
    await expect(page.locator('#sidebar [aria-current="page"]')).toHaveAttribute('href', `#${id}`);
    await expect(page.locator('#content h1')).toHaveCount(1);
    await expect(page.locator('.page-context')).toHaveCount(0);
    await expect(page.locator('#content')).toBeFocused();
    await expect(page.locator('.review-note time')).toHaveAttribute('datetime', /^\d{4}-\d{2}-\d{2}$/);
  }
  await page.goto('/Buklat/#paths/section-1');
  await expect(page.locator('#section-1')).toHaveText('Where they meet');
  await expect(page.locator('#section-1')).toBeFocused();
  await page.goto('/Buklat/#missing');
  await expect(page.locator('h1')).toHaveText('Page not found');
  await page.getByRole('link', { name: 'Return to the welcome page' }).click();
  await expect(page.locator('h1')).toHaveText('The freshie guide');
  expect(errors).toEqual([]);
});

test('search opens by keyboard, finds body text, handles no results, and navigates', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Control+k');
  const input = page.getByRole('searchbox');
  await expect(input).toBeFocused();
  await input.fill('scanner.nextLine');
  await expect(page.locator('.result')).toHaveCount(1);
  await page.keyboard.press('Enter');
  await expect(page.locator('h1')).toHaveText('Java');
  await expect(page.locator('#content')).toBeFocused();
  await page.getByRole('button', { name: 'Search pages', exact: true }).click();
  await input.fill('zzzz-no-match');
  await expect(page.locator('.empty')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('#search-dialog')).not.toBeVisible();
  await expect(page.locator('#search-open')).toBeFocused();
});

test('track choice, checklist, and theme preference survive navigation and reload', async ({ page }) => {
  await page.goto('/#paths');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(page.locator('#theme-btn')).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('button', { name: 'Data Science', exact: true }).click();
  await expect(page.locator('#track-panel h2')).toHaveText('Data Science');
  await page.reload();
  await expect(page.getByRole('button', { name: 'Data Science', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await page.goto('/#first-week');
  await page.locator('#c1').check();
  await page.getByRole('button', { name: 'Toggle color theme' }).click();
  await page.locator('#sidebar .side-link[href="#home"]').click();
  await page.locator('#sidebar .side-link[href="#first-week"]').click();
  await expect(page.locator('#c1')).toBeChecked();
  await page.reload();
  await expect(page.locator('#c1')).toBeChecked();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await expect(page.locator('#theme-btn')).toHaveAttribute('aria-pressed', 'false');
  await page.locator('#c1').uncheck();
  await page.reload();
  await expect(page.locator('#c1')).not.toBeChecked();
});

test('mobile menu hides closed links, supports Escape, and closes after navigation', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/Buklat/');
  await expect(page.locator('#sidebar')).toHaveJSProperty('inert', true);
  const menu = page.locator('#menu-btn');
  await menu.click();
  await expect(menu).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('#sidebar .side-link').first()).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(menu).toBeFocused();
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
  await menu.click();
  await page.locator('#sidebar .side-link[href="#paths"]').click();
  await expect(page.locator('h1')).toHaveText('IT and Data Science');
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
  await expect(page.locator('#content')).toBeFocused();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.setViewportSize({ width: 320, height: 740 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.setViewportSize({ width: 1280, height: 800 });
  await expect(page.locator('#sidebar')).toHaveJSProperty('inert', false);
});

test('mobile contributor links wrap without page-wide scrolling', async ({ page }) => {
  for (const width of [320, 440]) {
    await page.setViewportSize({ width, height: 936 });
    await page.goto('/Buklat/#contributors');
    await page.reload();
    await page.evaluate(() => {
      const link = document.querySelector('.article li a');
      link.textContent = 'https://github.com/' + 'contributor'.repeat(8);
      link.dataset.testLongLink = '';
      const block = document.createElement('pre');
      block.textContent = 'sample code '.repeat(40);
      document.querySelector('.article').append(block);
    });
    const fits = await page.locator('[data-test-long-link]').evaluate(link => {
      const bounds = link.getBoundingClientRect();
      const article = link.closest('.article').getBoundingClientRect();
      return bounds.left >= article.left && bounds.right <= article.right + 1;
    });
    expect(fits).toBe(true);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
    expect(await page.locator('.article pre').evaluate(block => block.scrollWidth > block.clientWidth)).toBe(true);
    await page.getByRole('button', { name: 'Open navigation', exact: true }).click();
    await expect(page.locator('#sidebar')).toHaveClass(/open/);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
  }
});

test('disabled browser storage does not break reading or session controls', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('Disabled', 'SecurityError'); } });
  });
  await page.goto('/#first-week');
  await page.locator('#c1').check();
  await page.getByRole('button', { name: 'Toggle color theme' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.locator('#sidebar .side-link[href="#paths"]').click();
  await page.getByRole('button', { name: 'Data Science', exact: true }).click();
  await expect(page.locator('#track-panel h2')).toHaveText('Data Science');
});

test('skip link keeps the current page and history navigation restores the right page', async ({ page }) => {
  await page.goto('/#java');
  await page.locator('.skip-link').focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
  await expect(page.locator('h1')).toHaveText('Java');
  await page.locator('#sidebar .side-link[href="#python"]').click();
  await expect(page.locator('h1')).toHaveText('Python');
  await page.goBack();
  await expect(page.locator('h1')).toHaveText('Java');
});
