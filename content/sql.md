---json
{
  "id": "sql",
  "order": 13,
  "group": "Languages",
  "title": "SQL",
  "summary": "Ask useful questions about structured records.",
  "audience": "Freshies exploring a language; check your class instructions before installing tools.",
  "author": "Jerald A. Pascual",
  "authorUrl": "https://github.com/JeraldPascual",
  "lastReviewed": "2026-12-04",
  "resources": [
    {
      "label": "Data and databases",
      "url": "#databases",
      "note": "Read the text-file-to-database transition, then sketch books and loans before writing a join; it helps distinguish design errors from query errors. This related guide page is sample content."
    }
  ]
}
---

<p class="lead">SQL is how you work with relational data. Start by asking clear questions about a tiny database.</p>

**ELI5:** Ask a database for the records you want, such as "show the books that have not been returned."

**Why learn it?** It saves you from checking every row by hand and helps combine related records. Start with a small fictional library table and find overdue loans. SQL is an optional next step when your class or project uses a database; a beginner text-file exercise does not require it.

Jerald encountered SQL later in his BulSU studies, around sophomore year and beyond. If you are still practising `.txt` file handling, finish the [text-file activity](#databases/section-3) first and return here when you need database queries.

## Start with

- Tables, columns, and identifiers
- `SELECT`, `WHERE`, and `ORDER BY`
- Grouping results
- Joining records across tables

## Build one thing

Use fictional books and loans data to answer: which books are borrowed, and by whom?

## Common sticking points

Missing join conditions, duplicated rows, and confusing a table design problem with a query problem.

## Next resource

[PostgreSQL tutorial ↗](https://www.postgresql.org/docs/current/tutorial.html)

For SQL beginners: begin with table creation and simple SELECT queries before joins. PostgreSQL setup may be optional for your class. Resource suitability and link review are pending.
