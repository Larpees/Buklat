---json
{
  "id": "databases",
  "order": 6,
  "group": "Foundations",
  "title": "Data and databases",
  "summary": "Save records in text files first, then understand the move to databases and SQL.",
  "audience": "Incoming IT and Data Science students, including beginners.",
  "author": "Jerald A. Pascual",
  "authorUrl": "https://github.com/JeraldPascual",
  "lastReviewed": "2026-12-04",
  "resources": [
    {
      "label": "Java",
      "url": "#java",
      "note": "Practise input, conditions, and loops before adding file storage to a small console program."
    },
    {
      "label": "SQL",
      "url": "#sql",
      "note": "For later study: explore tables and queries when your class or project moves beyond text files. No SQL is needed for the practice task here."
    }
  ]
}
---

<p class="lead">Start by saving a small record and reading it back. You do not need SQL to learn how a program keeps data.</p>

Jerald's experience at BulSU: freshman exercises used `.txt` files, with SQL and
relational database work coming later, around sophomore year and beyond. Follow
your class's sequence; this page starts with the file-handling skills you can use now.

## The basic picture

**ELI5:** A variable holds a value while your program runs. A file lets you save
that value and read it again after closing the program.

For a fictional book list, a plain text file called `books.txt` might contain:

```text
B001|Learning Java|available
B002|Everyday Math|borrowed
```

Each line is one record. The vertical bar separates its fields: book ID, title,
and borrowing status. Your program decides what that format means. For this small
example, do not put a vertical bar or a line break inside a field.

People sometimes call this a "txt database." More precisely, it is text-file
storage: your code handles reading, searching, validation, and updates. A database
management system provides tools for organizing and querying records and enforcing
rules; simply changing a file extension does not provide those tools.

## What to learn

**ELI5:** Agree on how to write a record, then make sure your program can read it
without guessing what each part means.

1. **Choose a format.** Use the same field order and separator on every line.
2. **Write and read.** Save a record, close the program, and load it again.
3. **Find a record.** Use an ID such as `B001` instead of relying on titles being unique.
4. **Check input.** Reject empty IDs, duplicate IDs, missing fields, and invalid statuses.
5. **Handle files carefully.** Know where the file is saved. Distinguish a missing file from an empty one, and keep a backup before practising edits or deletion.

Writing in overwrite mode replaces a file's contents; appending adds to the end. Check which
operation your code uses so adding a book does not erase the earlier records.
Use fictional data while practising.

### Moving from text files to a database

Text files are useful for learning and small, simple storage tasks. As records
and relationships grow, repeatedly scanning and rewriting files becomes harder
to manage. Several people editing the same file can also overwrite each other's work.
A database still needs careful design, but it can help manage queries, constraints,
and coordinated updates.

**ELI5:** Instead of making your program search every line and enforce every rule
itself, you can ask a database system to do those jobs using a defined structure.

The ideas you already practised carry over:

| Text-file exercise | Later relational database idea |
| --- | --- |
| One book per line | One book per table row |
| ID, title, and status fields | Columns with defined data types |
| Reject a repeated book ID in code | A primary key or unique constraint |
| Read lines until you find borrowed books | A SQL query that filters rows |

Later, separate **books** from **loans**. A loan stores the book ID and borrowing
details, so the same title does not need to be copied everywhere. This introduces
relationships and eventually joins. You can sketch the tables on paper before
learning SQL; installing a database is not part of this page's beginner task.

## A small practice task

Make a console book-list program using fictional records and a `.txt` file.

1. Add one book with an ID, title, and status. Reject a duplicate ID.
2. Close and reopen the program. Confirm that the saved book still appears.
3. Find a book by ID and report when it does not exist.
4. Add a second book and check that the first one remains.
5. Try an empty file, a missing file, and a line with a missing field. Show a useful message instead of crashing or silently discarding the problem.

Start with add and list before attempting updates or deletion. When those work,
sketch a books table and a loans table as a later exercise. No SQL is required yet.
