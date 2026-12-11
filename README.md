<p align="center">
  <img src="assets/icon.svg" width="96" height="96" alt="Buklat logo">
</p>

# Buklat

A student-written guide for incoming IT and Data Science students, with a
BULSU-Sarmiento focus. Find a starting point, try a small example, and return
when you need a topic explained.

Authored by [Jerald A. Pascual](https://github.com/JeraldPascual).

## Where to start

- [Your first weekend](content/first-week.md): Set up Java on a computer or Android device and run your first program.
- [Which language first?](content/languages.md): Choose one focus instead of juggling several languages at once.
- [Programming fundamentals](content/programming.md): Understand the ideas that carry across languages.
- [IT and Data Science](content/paths.md): Compare the fields and explore their shared foundations.
- [Resource shelf](content/resources.md): Find tools, tutorials, references, and practice exercises by category.
- [Sloppy direction](content/sloppy-direction.md): Use AI coding tools while keeping control of what you build.

## Using the guide

Pick the page that answers your current question. Use the sidebar to switch
topics and On this page to jump to a section, including on mobile. Practice
activities give you something small to try before moving on.

Dark mode is the default. Your theme choice, track choice, and checklist progress are saved in your browser when
storage is available. No account is needed to read the guide.

This is an independent student project, not an official university publication.
Use current course instructions for academic requirements. DS-specific setup
notes and sample student advice still need review by relevant contributors.

## Preview on your computer

Install [Bun](https://bun.com/docs/installation), then run from this folder:

```sh
bun install --frozen-lockfile
bun run dev
```

Open http://127.0.0.1:3000/. After editing, restart the command and refresh.
The guide is a static site and can be hosted on GitHub Pages.

To validate and build the site:

```sh
bun run check
bun run build
```

The build writes the site to `dist/`. See [deployment instructions](CONTRIBUTING.md#deployment-for-maintainers) for publishing that output at a root or project path.

## Help improve Buklat

Fix an unclear sentence, test an example, or suggest a resource with a reason
for using it. Read [CONTRIBUTING.md](CONTRIBUTING.md) for setup, page editing,
checks, and the pull request process.

## Licensing

Buklat's original code, guide content, and book icon are licensed under the
[MIT License](LICENSE). You may use, modify, and share them while preserving the
copyright and license notice.

Bundled fonts and the GitHub mark retain their own [license notices](assets/README.md).
External resources linked by the guide are not covered by Buklat's license.
