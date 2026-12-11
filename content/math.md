---json
{
  "id": "math",
  "order": 5,
  "group": "Foundations",
  "title": "Math for freshies",
  "summary": "A BulSU student guide to Mathematics in the Modern World and Discrete Mathematics.",
  "audience": "Incoming IT and Data Science students, including beginners.",
  "author": "Jerald A. Pascual",
  "authorUrl": "https://github.com/JeraldPascual",
  "lastReviewed": "2026-12-04",
  "resources": [
    {
      "label": "MIT Mathematics for Computer Science",
      "url": "https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/",
      "note": "Optional depth on discrete mathematics. Start with predicates, sets, and proofs; the full MIT course goes beyond this introduction."
    },
    {
      "label": "Programming fundamentals",
      "url": "#programming",
      "note": "Connect propositions and truth tables to program conditions, then practise the quiz activity."
    }
  ]
}
---

<p class="lead">Yes, may math ang IT, hindi pindot-pindot lang. They might appear just theories but understanding the logic and pattern behind them is pretty much useful the same in approaching a problem in programming or building a new feature in your next first project.</p>

This BulSU-focused overview follows the topic list shared by Jerald. MMW connects
math to patterns and everyday decisions. Discrete Mathematics develops the logic
and proof skills behind computing. Use your instructor's lessons for notation,
assessment rules, and the order of topics. All worked examples below are for practice.

<h2 id="modern-world">Mathematics in the Modern World</h2>

**ELI5:** Notice a pattern, describe it clearly, and use numbers or reasoning to
explain what is happening. The goal is to understand the answer, not just get one.

### Nature of mathematics and patterns

Explore symmetry, spirals, and number patterns in nature and the environment.
The Fibonacci sequence builds each new term by adding the previous two:
`0, 1, 1, 2, 3, 5, 8`. Ratios of successive positive terms approach the Golden Ratio,
about `1.618`. Study examples in art, architecture, and nature, but check measurements
before claiming every spiral or attractive design follows that ratio.

**Why it matters:** You practise distinguishing a pattern you can demonstrate from
one that only looks convincing. Try finding the next two Fibonacci terms: 13 and 21.

### Language of mathematics

Learn mathematical symbols and conventions, and translate English into expressions
or statements. An expression such as `x + 3` names a value; a statement such as
`x + 3 = 7` makes a claim. "Three more than twice a number" becomes `2x + 3`.

Set theory describes collections: notation, subsets, unions, intersections, and
Cartesian products, also called product sets. If `A = {1, 2}` and `B = {2, 3}`,
their union is `{1, 2, 3}`, their intersection is `{2}`, and `{1}` is a subset of `A`.
The product `A x B` contains ordered pairs: `{(1, 2), (1, 3), (2, 2), (2, 3)}`.
Here `x` means Cartesian product, not ordinary multiplication.

**ELI5:** Symbols are short ways to say exactly what you mean. Sets help you
organize things and compare groups without losing track of their members.

### Problem solving and reasoning

Inductive reasoning uses observations to suggest a rule. Deductive reasoning
starts with given facts or rules and reaches a conclusion that follows from them.
Spotting several examples supports a guess; it does not prove every case.

Use Polya's four steps for word problems:

1. Understand the problem. Identify the known values and the question.
2. Make a plan. Try a diagram, a table, a simpler case, or an equation.
3. Carry out the plan. Keep track of units and assumptions.
4. Look back. Check whether your result answers the question and makes sense.

**Why it matters:** These steps also help when a programming task feels too large.
For a 500-peso item discounted by 20%, the discount is `500 * 0.20 = 100` pesos,
so the price is 400 pesos before extra charges. Check the original price and the
amount saved separately.

### Logic

A proposition is a statement with a truth value, true or false. "4 is even" is
true. "Close the door" is a command, not a proposition. Combine statements with
AND, OR, and NOT, and explain when the combined statement is true.

**ELI5:** Logic helps you check whether a conclusion follows, instead of accepting
it because it sounds right. DM takes these ideas further with truth tables and gates.

### Data management and statistics

Collect and organize data before calculating summaries. Identify what each value
measures, keep units consistent, and check missing or inconsistent entries.

- **Central tendency:** Mean, median, and mode describe a typical or common value.
- **Location:** Quartiles and percentiles describe a value's position in ordered data.
- **Variability:** Range, variance, and standard deviation describe spread.
- **Probability:** Describe how likely an event is under stated assumptions.

**ELI5:** An average tells part of the story. You also need to know how far apart
the values are and where a value sits among the others.

For the fictional values `2, 3, 3, 8`, the mean is 4, the median and mode are 3,
and the range is 6. For a fair six-sided die, the probability of an even result
is `3/6 = 1/2`. State the fair-die assumption rather than treating every situation
as equally likely.

<h2 id="discrete-mathematics">Discrete Mathematics</h2>

**ELI5:** Work with separate values, statements, and connections. Explain why a
rule works for all the cases it claims to cover. These habits help you reason
about programs and digital systems.

### Logic and digital logic

Build compound propositions, make truth tables, and test logical equivalences.
Two expressions are logically equivalent when they have the same truth value
for every possible assignment of their inputs.

Basic gates implement Boolean operations in digital systems: AND needs both
inputs to be 1, OR needs at least one, and NOT flips 0 and 1.

| P | Q | P AND Q | P OR Q |
| --- | --- | --- | --- |
| 0 | 0 | 0 | 0 |
| 0 | 1 | 0 | 1 |
| 1 | 0 | 0 | 1 |
| 1 | 1 | 1 | 1 |

**Why it matters:** A program condition and a logic circuit both need precise rules.
For fictional access control, `hasAccount AND knowsPassword` grants access only
when both statements are true. Use a truth table to check every combination.

### Sets, relations, and functions

Build on set operations and natural numbers. Some courses include zero in the
natural numbers and others start at one; follow the definition used in your class.
A relation connects members of sets. A function assigns each input exactly one output.

Study mappings and function types: injective means different inputs have different
outputs, surjective means every member of the target set is reached, and bijective
means both conditions hold.

**ELI5:** A student can join several clubs, so membership is a relation. Assigning
each student one adviser can be a function, even when several students share an adviser.
This distinction helps you describe rules and data without ambiguity.

### Proof techniques, sequences, and series

Direct proofs work forward from definitions and assumptions. Indirect approaches
include proving the contrapositive or deriving a contradiction. Mathematical
induction proves a starting case and then shows why one case implies the next.
Do both parts; checking a few values is not enough.

A sequence is an ordered list of terms. A series adds terms of a sequence.
Summation notation uses the capital Greek sigma to specify which terms to add.
For example, the sum of `k` for `k = 1` through `4` is `1 + 2 + 3 + 4 = 10`.

**ELI5:** A proof explains why a rule must work. Induction establishes the first
case and a repeatable step that reaches all the following cases. This is useful
when reasoning about repeated calculations and algorithms.

## If a topic feels impossible

Translate each symbol into words and work through one small example. Write the
first step you cannot explain and ask about that step. Practise the reasoning
before trying to memorize a whole solution.

## Practice

1. Continue `1, 1, 2, 3, 5` by two terms and explain the rule.
2. Translate "five less than twice a number" into an expression. Test it with `x = 4`.
3. Rebuild the AND column without looking. Explain the difference from OR.
4. Find the mean, median, mode, and range of `1, 2, 2, 7`.
5. Write a relation that is not a function, then change it so every input has one output.
6. Use induction to show that `1 + 2 + ... + n = n(n + 1)/2` for positive integers.
   Start at `n = 1`, assume the rule at `n = k`, then add `k + 1` to both sides.
