function escapeHtml(value: string): string {
	return value
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&#39;');
}

/** Lightweight safe syntax highlighter. Returns escaped HTML with span tokens. */
export function highlightCode(rawCode: string, language = ''): string {
	const lang = language.toLowerCase().split(/\s+/)[0];
	const code = rawCode.replace(/\r\n/g, '\n');
	const tokens: string[] = [];
	const token = (html: string) => {
		const index = tokens.length;
		tokens.push(html);
		return `\uE000T${index}\uE001`;
	};

	let work = escapeHtml(code);
	const commentPattern = lang === 'css' ? /\/\*[\s\S]*?\*\//g : /\/\/[^\n]*|\/\*[\s\S]*?\*\//g;
	work = work.replace(commentPattern, (match) =>
		token(`<span class="code-token-comment">${match}</span>`)
	);

	// Strings; allow simple single/double and template strings without spanning complicated escapes.
	work = work.replace(
		/(`(?:\\[\s\S]|[^`])*`|'(?:\\.|[^'\\\n])*'|&quot;(?:\\.|[^&\\\n])*?&quot;)/g,
		(match) => token(`<span class="code-token-string">${match}</span>`)
	);

	if (lang === 'css') {
		work = work.replace(
			/(--?[a-zA-Z][\w-]*|#[0-9a-fA-F]{3,8}|-?\d*\.?\d+(?:px|rem|em|%|vh|vw|svh|ms|s|deg|fr)?)/g,
			(match) => token(`<span class="code-token-number">${match}</span>`)
		);
	} else if (lang === 'html' || lang === 'xml' || lang === 'svg' || lang === 'svelte') {
		work = work.replace(/(&lt;\/?[\w:-]+)([^&]*?)(\/?&gt;)/g, (match) =>
			token(`<span class="code-token-tag">${match}</span>`)
		);
	} else {
		const keywords =
			lang === 'json'
				? /\b(?:true|false|null)\b/g
				: /\b(?:import|export|from|default|const|let|var|function|return|if|else|for|while|switch|case|break|continue|new|class|extends|async|await|try|catch|finally|throw|typeof|instanceof|in|of|interface|type|enum|implements|public|private|protected|readonly|as|void|undefined|null|true|false|this|super|yield|delete|static)\b/g;
		work = work.replace(keywords, (match) =>
			token(`<span class="code-token-keyword">${match}</span>`)
		);
		work = work.replace(/\b(0x[\da-fA-F]+|\d+(?:\.\d+)?)\b/g, (match) =>
			token(`<span class="code-token-number">${match}</span>`)
		);
	}
	work = work.replace(/\uE000T(\d+)\uE001/g, (_, index) => tokens[Number(index)] ?? '');
	return work;
}
