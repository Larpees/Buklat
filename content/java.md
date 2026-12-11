---json
{
  "id": "java",
  "order": 10,
  "group": "Languages",
  "title": "Java",
  "summary": "Read console input, learn program flow, and build a small Java quiz.",
  "audience": "Freshies who can already run a Java program and want to practise the language.",
  "author": "Jerald A. Pascual",
  "authorUrl": "https://github.com/JeraldPascual",
  "lastReviewed": "2026-12-11",
  "resources": [
    {
      "label": "Programming fundamentals",
      "url": "#programming",
      "note": "Return to the debugging steps when a quiz program fails; reduce the input before changing several lines. This related guide page is sample content."
    },
    {
      "label": "Bro Code on YouTube",
      "url": "https://www.youtube.com/@BroCodez",
      "note": "For video learners: find a beginner Java course and start with setup and variables. Pause to recreate each example yourself. The full course has not been reviewed."
    }
  ]
}
---

<p class="lead">Java can feel intimidating at first. Start with input, conditions, and small methods before moving to classes and objects.</p>

**ELI5:** Tell the computer what to do one step at a time: ask a question, read the answer, and choose what happens next.

**Why learn it?** A menu-driven Java quiz lets you practise input, conditions, loops, and methods together. Those ideas carry over to other languages. Start here if your class uses Java; you do not need to build a large app to learn something useful.

Not running Java yet? Follow [Your first weekend's setup](#first-week/section-4) first. This page continues after Hello, Buklat! works.

## Start with

- Read input and store it in a variable.
- Use conditions, then practise loops, methods, and arrays.
- Learn classes and objects after you can follow program flow.

Replace the contents of your `Main.java` file with this example:

```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        System.out.print("Enter your name: ");
        String name = scanner.nextLine();
        System.out.println("Hello, " + name + "!");
        scanner.close();
    }
}
```

Enter `Alex` when prompted. The program should print `Hello, Alex!`.

## Build one thing

Make a console program that asks for three quiz answers and reports the result. Add input validation once the basic version works.

## Common sticking points

File names matching public classes, types that do not match, braces in the wrong place, and confusing the idea of a class with a single program run.

## Next resource

- [Java learning resources ↗](https://dev.java/learn/): For Java beginners, open the language-basics material and try printing text before moving to classes. Resource suitability and link review are pending.
- [w3resource Java exercises ↗](https://www.w3resource.com/java-exercises/): For hands-on practice, start with Basic Exercises Part-I. Try a problem before opening its solution. Individual solutions have not been fully reviewed.
