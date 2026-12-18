---json
{
  "id": "systems",
  "order": 7,
  "group": "Foundations",
  "title": "Systems and the web",
  "summary": "Files, operating systems, networks, servers, and APIs in plain language.",
  "audience": "Incoming IT and Data Science students, including beginners.",
  "author": "Jerald A. Pascual",
  "authorUrl": "https://github.com/JeraldPascual",
  "lastReviewed": "2026-12-18",
  "resources": [
    {
      "label": "JavaScript",
      "url": "#javascript",
      "note": "Try the study-timer idea after tracing a browser action; begin with a button click before adding a server. This related guide page is sample content."
    }
  ]
}
---

<p class="lead">A working app is more than its interface. Understanding where things run makes errors much less mysterious.</p>

## Trace one action

When someone opens a page and presses Search, their browser may send a request to a server. The server may query a database and send a response. The browser displays the result. An API defines how these parts communicate.

## Starter vocabulary

- File, folder, path, and extension
- Process and operating system
- Browser, website, server, and URL
- Request, response, API, and database
- Local versus remote data

## Try this

Try inspecting a real network request on a public page (such as Buklat) in desktop Google Chrome:

1. Open Chrome's menu (three vertical dots in the top-right corner), choose **More tools** -> **Developer tools** (optional shortcut: `Ctrl+Shift+I` on Windows/Linux or `Cmd+Option+I` on macOS).
2. Select the **Network** tab at the top of Developer Tools.
3. Open or reload the public page (`Ctrl+R` on Windows/Linux or `Cmd+R` on macOS) so the Network panel records fresh requests.
4. Find a resource such as `pages.js` in the request list and click it.
5. Open the **Headers** sub-tab to read its **Request URL** and **Status Code**. A `200` status means the browser fetched the file successfully from the server. Note that browser caching can change what appears on later loads (for example, `304 Not Modified` or `(memory cache)` / `(disk cache)`).
6. Write down one Request URL and its Status Code, then compare with [Chrome's official Network documentation](https://developer.chrome.com/docs/devtools/network/).
