---json
{
  "id": "sloppy-direction",
  "order": 17,
  "group": "Explore",
  "title": "Sloppy direction",
  "summary": "AI-assisted coding, small experiments, and checking what a tool generates.",
  "audience": "Students curious about AI coding tools who want to keep understanding their own programs.",
  "author": "Jerald A. Pascual",
  "authorUrl": "https://github.com/JeraldPascual",
  "lastReviewed": "2026-12-04",
  "resources": [
    {
      "label": "Programming fundamentals",
      "url": "#programming",
      "note": "Use the debugging steps when a generated answer does not match what your program does."
    },
    {
      "label": "Git and GitHub",
      "url": "#git",
      "note": "Save a working version and review changes before accepting a larger AI-assisted edit."
    },
    {
      "label": "GitHub Copilot's capabilities and limitations",
      "url": "https://docs.github.com/en/copilot/responsible-use/inline-suggestions",
      "note": "One product's official explanation of code-completion use and limitations. Read it as an example, not a requirement to use that product."
    }
  ]
}
---

<p class="lead">AI can help explain an error or draft code. You still need to understand what changed and check that it works.</p>

This corner of Explore is for AI-assisted development, rapid prototypes, and the
habits that keep an experiment understandable. You do not need an AI subscription
to follow the rest of this guide.

## What these tools do

- **Code completion** suggests code while you type. Read the suggestion before accepting it.
- **Chat** can explain a concept or propose a fix. Include the expected result, actual result, and a small example.
- **Coding agents** can work across files; some can run commands. Check their permissions and inspect the changes they make.
- **Prompt-driven prototyping**, sometimes called vibe coding, uses repeated prompts to build something quickly. Keep the project small enough that you can explain it afterward.

Tools differ. A convincing answer can still use a nonexistent method, miss an
edge case, or introduce a dependency you do not need. Check documentation and run
the program instead of treating the explanation as proof.

## A small workflow

1. Write the expected behavior and one example input before asking for help.
2. Save a working version, then ask for one explanation or one small change.
3. Read the changed lines. Ask about anything you cannot explain.
4. Test the normal case, an empty case, and a case that failed before.
5. Keep the change only when you can explain the result. If it gets harder to follow, return to the last working version.

For classwork, follow the instructor's AI rules and acknowledge help when required.
Use fictional examples in prompts. Keep credentials, personal data, and private
class materials out of tools unless you have permission to share them.

## Try this

Inside a Java program's `main` method, this loop has a boundary error:

```java
int[] numbers = {2, 5};
for (int i = 0; i <= numbers.length; i++) {
    System.out.println(numbers[i]);
}
```

Ask a tool: "Trace the index values before proposing a fix. What happens on the
last iteration? Explain the smallest change; do not add a library."

Check its answer yourself. The valid indexes are 0 and 1; index 2 is outside the
array. Change the condition to `i < numbers.length`, then test both the two-item
array and an empty array. The corrected loop should print 2 and 5, and print
nothing for the empty array.

## When to step back

If you are repeatedly pasting code you cannot explain, reduce the task. Ask for a
hint or work through [the fundamentals](#programming) first. A completed-looking
project is not useful practice if you cannot change it without another prompt.
