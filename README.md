# obsidian-latex-close-dollar
Tiny extension for automatically closing LaTeX dollar signs in Obsidian.

Typing `$` in the editor inserts `$$` and places the cursor between the two dollar signs.

Typing `$` again while the cursor is inside an empty inline pair upgrades it to an empty block-math pair: `$$|$$`.

Pressing `Enter` inside an empty `$$|$$` pair expands it to a formatted block:

```text
$$
|
$$
```

It also supports two related cases:
- If text is selected, pressing `$` wraps the selection as `$selected text$`.
- If the cursor is already in front of a closing `$`, pressing `$` moves across it instead of inserting another one.
- If the cursor is inside an empty `$|$` or `$$|$$` pair, pressing backspace removes the whole pair.

To avoid breaking common non-LaTeX input, the plugin does not auto-close when the dollar sign looks like part of an escaped dollar (`\$`) or a number such as currency.
