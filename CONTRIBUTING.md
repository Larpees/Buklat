# Contributing to Buklat

You can help by fixing a sentence, explaining an error, trying an exercise, or
checking a resource. Pick one change and explain which student question it answers.
You do not need to know JavaScript to edit the guide.

## Small corrections without local setup

You can propose a typo fix or short clarification with GitHub's file editor. Open the page in [content/](content/), choose Edit, and
submit a pull request. A maintainer can run the checks for you.

Use the local setup below when adding a page, changing the layout, or checking how
an example appears in the guide.

## Prerequisites

| Tool | What it is for |
| --- | --- |
| [Git](https://git-scm.com/downloads/) | Download the project, create a branch, and record changes. |
| [Bun](https://bun.com/docs/installation) | Install dependencies, build the guide, and run the preview. Use 1.4.5, the version recorded in the project, or a compatible newer version. |
| A text editor | Edit Markdown and source files. VS Code works; use whichever editor you know. |
| A browser | Preview pages and check keyboard navigation. |
| A GitHub account | Submit an issue or pull request to Larpees/Buklat. |

For automated browser tests, also install [Node.js LTS](https://nodejs.org/en/download).
The Playwright test CLI runs through Node.js. You do not need Node.js to edit
Markdown or run the Bun preview.

Check your tools in a terminal:

```sh
git --version
bun --version
```

Install Bun on your computer, outside the repository. After installing it, restart
your terminal. Restart VS Code too if its terminal still cannot find `bun`.

## Get the project running

If you already have this project open locally, skip cloning and run the commands
from the repository root, the folder containing [package.json](package.json).

Otherwise, fork the GitHub repository and copy your fork's HTTPS clone URL from
the Code button. Replace `YOUR_FORK_URL` below with that URL:

```sh
git clone YOUR_FORK_URL Buklat
cd Buklat
```

Install the versions recorded in [bun.lock](bun.lock), then start the preview:

```sh
bun install --frozen-lockfile
bun run dev
```

Open http://127.0.0.1:3000/. Keep that terminal running; use a second terminal for
Git commands and checks. Press Ctrl+C to stop the preview. After an edit, stop it,
run `bun run dev` again, and refresh the page. There is no automatic reload.

Install dependencies once when setting up a checkout, then again when the lockfile
changes. For an ordinary content edit, you only need to restart the preview.

## Choose a file and make a branch

```sh
git switch -c docs/clarify-debugging
```

Use one branch per feature or focused documentation change, with a short name
describing that change. Treat each separately requested bullet as its own change:
give it a branch and pull request rather than bundling it with the other bullets.
Start each branch from an up-to-date `main`, so unrelated work does not enter its
diff. Open pull requests into `main`; do not push feature work directly to `main`.

These are the files most contributors will need:

| Change | Edit here |
| --- | --- |
| An explanation, example, or resource | Its Markdown page in [content/](content/) |
| A new guide page | Copy [content-template.md](content-template.md) into [content/](content/) |
| Typography, colors, or responsive layout | [styles.css](styles.css) |
| Header or navigation shell | [index.html](index.html) |
| Search, page navigation, or saved preferences | [app.js](app.js) |
| Shared page context and editorial checks | [scripts/build.mjs](scripts/build.mjs) |

The build produces [pages.js](pages.js) and the files in [dist/](dist/). They are
ignored by Git. Edit their sources and rebuild; changes made directly to generated
files will be overwritten.

## Edit an existing page

Open the relevant Markdown file. For a small correction, change the explanation
or example in its body and keep the existing attribution.

- Keep the page's `id` and filename. Links such as `#programming` depend on them.
- Preserve existing heading order where possible. Section links use numbered IDs.
  The resource shelf uses explicit HTML heading IDs to preserve links when its
  categories move. Keep those IDs when editing its headings.
- Start body headings at `##`. The shared template supplies the page title.
- Use links such as `[SQL](#sql)` for another guide page. Avoid root-relative paths
  such as `/sql`, which will not follow this site's hash navigation.
- Use ordinary Markdown for prose. Existing reading lists, track controls, tables,
  and checklists also use HTML. Preserve their control attributes and checkbox IDs
  `c1`, `c2`, and `c3` so readers keep their saved progress.

A useful correction names the missing step. For example, replace "debug the
program" with "Read the error, find the line it names, and rerun with one input."

## Add a page

Copy [content-template.md](content-template.md) into [content/](content/) and give
it a matching filename and `id`. For example, in PowerShell:

```powershell
Copy-Item content-template.md content/study-habits.md
```

On macOS or Linux:

```sh
cp content-template.md content/study-habits.md
```

The opening `---json` block is metadata. Use double quotes and no trailing commas.
Replace the template values rather than leaving its sample author or date behind.

| Field | What to put in it |
| --- | --- |
| `id` | A unique lowercase ID matching the filename, such as `study-habits`. |
| `order` | A unique positive integer controlling page order. Check existing values before choosing one. |
| `group` | An existing sidebar group: Overview, Choose a path, Foundations, Languages, Student life, Explore, or More. |
| `title`, `summary` | The page title and the question it answers. |
| `audience` | Who the page helps and what they should already know. |
| `author`, `authorUrl` | A consenting contributor's public name and optional HTTPS profile link. |
| `lastReviewed` | The actual editorial review date in `YYYY-MM-DD` format. |
| `resources` | One to three next resources, each with a label, URL, and note explaining who it helps and what to open first. |

Write an explanation and one small example before adding more resources. Run the
checks below; the new page will appear in its sidebar group automatically.

The full Student Developer Pack card is in
[partials/student-pack.html](partials/student-pack.html), inserted with
`{{student-pack-card}}`. The Student Pack navbar badge is in
[index.html](index.html). Keep application requirements in the Git and GitHub tutorial. GitHub mark attribution is in [assets/README.md](assets/README.md).

Write activities directly in the Markdown body under `## Practice`, `## Try this`,
or a descriptive task heading. There is no JSON activity or review-scope field.
Readers can use On this page to find an activity on desktop or mobile.

## Content review checklist

- [ ] Sample material is identified. A prototype editorial date does not verify
  academic requirements or resource accuracy.
- [ ] Curriculum claims have a current official source, program, and academic year.
  Tools and trends are not described as required without that evidence.
- [ ] Personal experience is identified as experience. Names and stories have the
  contributor's consent; student testimonials are not invented.
- [ ] The editorial pass checked clarity, examples, and guide links, and updated
  the page's `lastReviewed` date. Open external sources when adding or changing
  their claims. Keep any limits on resource review visible; an editorial date
  does not imply an entire linked course or curriculum has been verified.
- [ ] Books link to an authorized publisher or open edition. No book PDFs are
  uploaded. PDF links are flagged by the check; use the authorized landing page.
- [ ] Examples use fictional or approved public data. They contain no secrets,
  personal identifiers, coursework answers, or private class materials.
- [ ] The wording describes an independent student guide and implies no university
  endorsement. Another student can follow the example.

The automated checks cannot establish whether a source is accurate, authorized,
or suitable for freshies. Review those details before marking a page reviewed.

## Run the checks

For content changes:

```sh
bun run check
bun run build
```

For changes to navigation, controls, layout, generation, or paths, run browser tests
as well. Install Chromium once before your first browser test run:

```sh
node --version
bun x playwright install chromium
bun run test
```

Tests build the site and start their own server on port 3002, so the preview on
port 3000 can stay running. On Linux, if Playwright reports missing system
libraries, follow its installation instructions or run
`bun x playwright install --with-deps chromium` on a machine where you can install
the required packages.

For layout changes, inspect desktop and 320px-wide views in light and dark mode.
Check keyboard focus, search, track selection, saved checklists, and the mobile
menu. Also open http://127.0.0.1:3000/Buklat/ to check a project hosting path.
Use the existing font families and color variables in [styles.css](styles.css).
Font attribution and license files are in [assets/fonts/](assets/fonts/).

## Add yourself to the contributors

With your change, you may add yourself to the People list in
[content/contributors.md](content/contributors.md) in the same pull request:

```md
- [Your public name](https://github.com/YOUR_HANDLE) - Java examples and resource review.
```

Use a public name or handle; a profile link is optional. If already listed, update
your existing line. Credit only work you did. Listing yourself is optional. Do not
include email addresses, student IDs, or someone else's name without consent.
The list appears under More in the sidebar.

## Submit a pull request

Review the changed files before committing:

```sh
git status --short
git diff
```

Commits must be signed with your own SSH or GPG signing key. Follow GitHub's
[commit-signing setup](https://docs.github.com/en/authentication/managing-commit-signature-verification/signing-commits),
add the public signing key to your GitHub account, and enable signing for this
checkout:

```sh
git config --local commit.gpgsign true
```

Never copy someone else's key or commit as another contributor.
Stage only the files you intended to change. For a correction to the programming
page, for example:

```sh
git add content/programming.md
git commit -S -m "docs: clarify the debugging steps"
git verify-commit HEAD
```

When ready to share the branch with your GitHub fork:

```sh
git push -u origin docs/clarify-debugging
```

Open a pull request against the main project and fill in the
[pull request template](.github/pull_request_template.md). Use the `/pr` format
below. If your coding assistant provides the `/pr` skill, invoke it when drafting
the body. You can use the same format by hand; no assistant is required.

### Pull request body

Use these three sections and keep the description specific to the change:

````markdown
## Summary

```diff
- Previous behavior or content
+ New behavior or content
```

## Evidence

- **Before:** Screenshot, observed output, or failing test.
  **After:** Screenshot, observed output, or passing test.

## Merge Danger

**Door:** two-way

Describe how to roll back, or explain why the change is hard to reverse.

**Blast Radius:** content

Name the readers, pages, or behavior affected.
````

For Summary, choose the smallest useful view: a diff, a short file tree, or a
diagram. Evidence must report what you actually checked. Include desktop and
mobile screenshots for visual changes, relevant commands and results, and sources
for changed factual claims. Keep sample content and limits on review explicit.

For Merge Danger, use `two-way` when reverting restores the previous behavior and
`one-way` when the change destroys data or is otherwise hard to undo. Use a short
blast-radius label such as `content`, `navigation`, or `deployment`, then explain
the concrete impact. Remove all unused placeholder instructions before submitting.

Ask another student to review before merging. Publishing a branch or opening a PR
does not authorize merging it. Keep changes local when local review is requested.

By submitting a contribution, you agree to license your original contribution
under the project's [MIT License](LICENSE). Only submit material you have the right
to share. Preserve third-party attribution and licenses.
Publishing or deploying the site is separate from proposing a contribution.

## Deployment for maintainers

In repository Settings > Pages, select **GitHub Actions** as the source.
[The Pages workflow](.github/workflows/pages.yml) installs locked dependencies,
checks content, builds the guide, and runs browser tests. Pull requests run these
checks without deploying. A merge into `main` uploads only `dist/` and deploys it
to GitHub Pages. You can also run the workflow manually from `main`.

Do not deploy the repository root. It contains the HTML shell but excludes the
generated `pages.js`, so readers would see navigation with no guide content.
The built output includes `pages.js`, `.nojekyll`, fonts, the icon, and licenses.

Assets use relative paths and page links use hashes, so the same output works
at `/` and a project path such as `/Buklat/`. Preview both paths before release.
Local development and tests do not deploy the site. See
[GitHub's Pages instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site)
for hosting configuration.

## Troubleshooting

| Problem | What to check |
| --- | --- |
| `bun` is not recognized | Confirm Bun is installed on your computer, then restart the terminal or VS Code so it picks up PATH. |
| Dependencies cannot be found | Run `bun install --frozen-lockfile` from the repository root. |
| The page still shows old content | Restart `bun run dev` and refresh the browser. |
| Metadata or internal-link check fails | Read the page name in the error. Check JSON quotes, required fields, duplicate IDs or order values, and the destination page ID. |
| A port is already in use | Use the preview already running, or stop the earlier process you started before launching another on that port. |
| Chromium is missing | Run `bun x playwright install chromium`, then rerun the tests. |

If you get stuck, include the command, error message, page ID, and expected result
in an issue or review comment. Leave out personal data, private paths, and tokens.
