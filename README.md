# obsidian-latex-close-dollar
Tiny extension for automatically closing LaTeX dollar signs in Obsidian.

Typing `$` in the editor inserts `$$` and places the cursor between the two dollar signs.

It also supports two related cases:
- If text is selected, pressing `$` wraps the selection as `$selected text$`.
- If the cursor is already in front of a closing `$`, pressing `$` moves across it instead of inserting another one.

To avoid breaking common non-LaTeX input, the plugin does not auto-close when the dollar sign looks like part of an escaped dollar (`\$`) or a number such as currency.
