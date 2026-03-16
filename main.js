const { MarkdownView, Plugin } = require("obsidian");

module.exports = class LatexCloseDollarPlugin extends Plugin {
	onload() {
		this.registerDomEvent(document, "keydown", (event) => {
			this.handleEditorKey(event);
		}, true);

		this.registerDomEvent(document, "beforeinput", (event) => {
			this.handleBeforeInput(event);
		}, true);
	}

	handleEditorKey(event) {
		if (event.key === "Backspace") {
			this.handleBackspaceKey(event);
			return;
		}

		if (event.key === "Enter") {
			this.handleEnterKey(event);
			return;
		}

		this.handleDollarKey(event);
	}

	handleBeforeInput(event) {
		if (event.inputType !== "deleteContentBackward") {
			return;
		}

		this.handleBackspaceKey(event);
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

		if (before.endsWith("$") && after.startsWith("$")) {
			event.preventDefault();
			editor.replaceRange(
				"$$$$",
				{ line: cursor.line, ch: cursor.ch - 1 },
				{ line: cursor.line, ch: cursor.ch + 1 },
			);
			editor.setCursor({ line: cursor.line, ch: cursor.ch + 1 });
			return;
		}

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

	handleBackspaceKey(event) {
		if (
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
		if (editor.getSelection()) {
			return;
		}

		const cursor = editor.getCursor();
		if (cursor.ch === 0) {
			return;
		}

		const line = editor.getLine(cursor.line);
		const leftPair = line.slice(Math.max(0, cursor.ch - 2), cursor.ch);
		const rightPair = line.slice(cursor.ch, cursor.ch + 2);
		const leftChar = line[cursor.ch - 1];
		const rightChar = line[cursor.ch];

		if (leftPair === "$$" && rightPair === "$$") {
			event.preventDefault();
			editor.replaceRange(
				"",
				{ line: cursor.line, ch: cursor.ch - 2 },
				{ line: cursor.line, ch: cursor.ch + 2 },
			);
			editor.setCursor({ line: cursor.line, ch: cursor.ch - 2 });
			return;
		}

		if (leftChar !== "$" || rightChar !== "$") {
			return;
		}

		event.preventDefault();
		editor.replaceRange(
			"",
			{ line: cursor.line, ch: cursor.ch - 1 },
			{ line: cursor.line, ch: cursor.ch + 1 },
		);
		editor.setCursor({ line: cursor.line, ch: cursor.ch - 1 });
	}

	handleEnterKey(event) {
		if (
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
		if (editor.getSelection()) {
			return;
		}

		const cursor = editor.getCursor();
		const line = editor.getLine(cursor.line);
		const leftPair = line.slice(Math.max(0, cursor.ch - 2), cursor.ch);
		const rightPair = line.slice(cursor.ch, cursor.ch + 2);
		const linePrefix = line.slice(0, Math.max(0, cursor.ch - 2));
		const lineSuffix = line.slice(cursor.ch + 2);

		if (
			leftPair !== "$$" ||
			rightPair !== "$$" ||
			!/^[\t ]*$/.test(linePrefix) ||
			!/^[\t ]*$/.test(lineSuffix)
		) {
			return;
		}

		event.preventDefault();
		editor.replaceRange(
			`$$\n${linePrefix}\n${linePrefix}$$`,
			{ line: cursor.line, ch: cursor.ch - 2 },
			{ line: cursor.line, ch: cursor.ch + 2 },
		);
		editor.setCursor({ line: cursor.line + 1, ch: linePrefix.length });
	}
};
