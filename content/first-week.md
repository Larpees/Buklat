---json
{
  "id": "first-week",
  "order": 2,
  "group": "Overview",
  "title": "Your first weekend",
  "summary": "Java setup for computers and phones, a first program, and an optional weekend route.",
  "audience": "Incoming IT and Data Science students, including beginners.",
  "author": "Jerald A. Pascual",
  "authorUrl": "https://github.com/JeraldPascual",
  "lastReviewed": "2026-12-04",
  "resources": [
    {
      "label": "Programming fundamentals",
      "url": "#programming",
      "note": "New to code? Follow the debugging steps here when your first tutorial produces an error. This related guide page is sample content."
    },
    {
      "label": "Java",
      "url": "#java",
      "note": "Once Hello, Buklat! runs, learn console input and try the quiz activity. This is the next step after setup."
    }
  ]
}
---

<p class="lead">Set up Java, run a small program, and save your work. Follow your class's language and tools if they differ.</p>

This page gets your tools working. The [Java page](#java) covers what to learn and build afterward.

[Jump to device and software setup](#first-week/section-4), then try the optional route below.

## An optional ten-hour route

<ol class="steps"><li><strong>Hours 1-2 · Set up and run.</strong> Choose one setup below and run Hello, Buklat!</li><li><strong>Hours 3-4 · Read input.</strong> Try the name-input example on the <a href="#java">Java page</a>.</li><li><strong>Hours 5-6 · Break and fix.</strong> Make one small mistake, read the error, and fix it.</li><li><strong>Hour 7 · Save your files.</strong> Find your source file and make a backup.</li><li><strong>Hour 8 · Explain it.</strong> Write two sentences about how your program works.</li><li><strong>Hours 9-10 · Practise.</strong> Try the Java page's <a href="#java/section-2">quiz activity</a> at your own pace.</li></ol>

## Leave these for later

You can wait on framework debates, competitive programming streaks, complicated setup guides, and choosing a career specialization. Your first class will give you a more relevant starting point.

## Weekend checklist

<div class="checklist" data-check-group="weekend"><div class="checkrow"><input type="checkbox" id="c1"><label for="c1">I ran a program and changed its output.</label></div><div class="checkrow"><input type="checkbox" id="c2"><label for="c2">I read an error instead of starting over immediately.</label></div><div class="checkrow"><input type="checkbox" id="c3"><label for="c3">I saved one small project and can explain what it does.</label></div></div>

## Device and software setup

These are starting options for practice, not a verified BULSU-Sarmiento software list but based on our experience. Ask your instructor which IDE, JDK version, and submission format the class will use. If you already have suitable tools, there is no need to install every option below.

### Desktop or laptop: Java

1. **Use a browser and a project folder.** Keep your source files somewhere you can find again, and save a backup of your work.
2. **Set up a Java Development Kit, or JDK.** It includes the tools that compile Java code. Follow the [Java getting-started guide](https://dev.java/learn/getting-started/) and check your class's version before installing.
3. **Choose one IDE.** [Apache NetBeans](https://netbeans.apache.org/front/main/download/index.html) is the suggested desktop option for the Java examples here. Open its release instructions to check JDK compatibility. Another IDE is fine for practice; confirm that your instructor accepts its project format for submissions.
4. **Run a small program first.** On a desktop terminal, `java --version` and `javac --version` help check that the runtime and compiler are available. Then create a console project in your IDE and try the example below.

### Android phone or tablet: Java

Choose one app to try, rather than installing both:

- [JStudio](https://play.google.com/store/apps/details?id=com.qamar.ide.java): Its developer describes support for Java/Kotlin console programs on Android. Start with a small Java console program, not an Android application project.
- [Jvdroid](https://play.google.com/store/apps/details?id=ru.iiec.jvdroid): Its developer lists an offline Java compiler and included examples. Try a basic console example first, and check its compiler version against the version your class uses.

These are Android apps, not iPhone or iPad recommendations. App availability, device compatibility, and features can vary. A phone can help you practise console code; desktop GUI assignments and full IDE project submissions may need access to a computer. Confirm the assignment requirements instead of assuming a mobile app can replace NetBeans. If you use an iPhone or iPad, ask which browser-based tool is accepted, or arrange access to a computer.

### Check your Java setup

Create a file or class named `Main` and run this program. In a file-based editor, save it as `Main.java`.

```java
public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, Buklat!");
    }
}
```

Expected output: `Hello, Buklat!`. If it fails, note the error, app or IDE, and Java version before asking for help. See [Programming fundamentals](#programming) for debugging steps.


These notes do not confirm your device's compatibility or your class's required software.
