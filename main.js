const { MarkdownView, Plugin } = require("obsidian");

module.exports = class LatexCloseDollarPlugin extends Plugin {
	onload() {
		this.registerDomEvent(document, "keydown", (event) => {
			this.handleDollarKey(event);
		});
	}

	handleDollarKey(event) {
		if (
			event.key !== "$" ||
			event.defaultPrevented ||
			event.isComposing ||
			event.metaKey ||
			event.ctrlKey ||
			event.altKey
		) {
			return;
		}

		const view = this.app.workspace.getActiveViewOfType(MarkdownView);
		if (!view || !view.editor) {
			return;
		}

		const editor = view.editor;
		const selection = editor.getSelection();
		if (selection) {
			event.preventDefault();
			editor.replaceSelection(`$${selection}$`);
			return;
		}

		const cursor = editor.getCursor();
		const line = editor.getLine(cursor.line);
		const before = line.slice(0, cursor.ch);
		const after = line.slice(cursor.ch);

		if (after.startsWith("$")) {
			event.preventDefault();
			editor.setCursor({ line: cursor.line, ch: cursor.ch + 1 });
			return;
		}

		if (before.endsWith("\\") || /\d$/.test(before) || /^\d/.test(after)) {
			return;
		}

		event.preventDefault();
		editor.replaceRange("$$", cursor);
		editor.setCursor({ line: cursor.line, ch: cursor.ch + 1 });
	}
};
