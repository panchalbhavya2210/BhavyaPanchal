/** Safe, dependency-free subset of Markdown. All raw HTML is escaped first. */
function escapeHtml(value: string): string {
	return value
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&#39;');
}

function safeUrl(raw: string): string | null {
	const url = raw.trim();
	if (/^(https?:|mailto:|tel:|#|\/)/i.test(url)) return url;
	return null;
}

function inlineMarkdown(text: string): string {
	let out = escapeHtml(text);
	// inline code first so formatting markers inside code are untouched
	const codeTokens: string[] = [];
	out = out.replace(/`([^`]+)`/g, (_, code: string) => {
		const token = `\uE000CODE${codeTokens.length}\uE001`;
		codeTokens.push(`<code>${code}</code>`);
		return token;
	});
	// images ![alt](src)
	out = out.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g, (_, alt: string, src: string) => {
		const href = safeUrl(src);
		return href
			? `<img src="${escapeHtml(href)}" alt="${escapeHtml(alt)}" loading="lazy" />`
			: escapeHtml(alt);
	});
	// links [text](url)
	out = out.replace(
		/\[([^\]]+)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g,
		(_, label: string, hrefRaw: string) => {
			const href = safeUrl(hrefRaw);
			if (!href) return label;
			const external = /^https?:/i.test(href) ? ' target="_blank" rel="noopener noreferrer"' : '';
			return `<a href="${escapeHtml(href)}"${external}>${label}</a>`;
		}
	);
	out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
	out = out.replace(/__([^_]+)__/g, '<strong>$1</strong>');
	out = out.replace(/(^|[\s(])\*([^*\n]+)\*(?=$|[\s).,!?:;])/g, '$1<em>$2</em>');
	out = out.replace(/~~([^~]+)~~/g, '<del>$1</del>');
	out = out.replace(
		/\uE000CODE(\d+)\uE001/g,
		(_, index: string) => codeTokens[Number(index)] ?? ''
	);
	return out;
}

export function renderMarkdown(source: string): string {
	const lines = source.replace(/\r\n/g, '\n').replace(/\r/g, '\n').split('\n');
	const html: string[] = [];
	let inCode = false;
	let codeLang = '';
	let codeLines: string[] = [];
	let listType: 'ul' | 'ol' | null = null;
	let blockquote: string[] = [];

	function closeList() {
		if (listType) {
			html.push(`</${listType}>`);
			listType = null;
		}
	}
	function flushQuote() {
		if (blockquote.length) {
			html.push(
				`<blockquote>${blockquote.map((line) => `<p>${inlineMarkdown(line)}</p>`).join('')}</blockquote>`
			);
			blockquote = [];
		}
	}
	function flushCode() {
		html.push(
			`<pre tabindex="0" aria-label="${escapeHtml(codeLang || 'code')} code"><code class="language-${escapeHtml(
				codeLang || 'text'
			)}">${escapeHtml(codeLines.join('\n'))}</code></pre>`
		);
		codeLines = [];
	}

	for (const line of lines) {
		if (inCode) {
			if (/^```\s*$/.test(line)) {
				inCode = false;
				flushCode();
			} else {
				codeLines.push(line);
			}
			continue;
		}
		const fence = line.match(/^```\s*([\w+-]*)\s*$/);
		if (fence) {
			closeList();
			flushQuote();
			inCode = true;
			codeLang = fence[1] || '';
			codeLines = [];
			continue;
		}
		if (!line.trim()) {
			closeList();
			flushQuote();
			continue;
		}
		if (/^#{1,6}\s/.test(line)) {
			closeList();
			flushQuote();
			const match = line.match(/^(#{1,6})\s+(.*)$/)!;
			const level = match[1].length;
			html.push(`<h${level}>${inlineMarkdown(match[2].replace(/\s+#+\s*$/, ''))}</h${level}>`);
			continue;
		}
		if (/^\s*(-{3,}|\*{3,}|_{3,})\s*$/.test(line)) {
			closeList();
			flushQuote();
			html.push('<hr />');
			continue;
		}
		if (/^>\s?/.test(line)) {
			closeList();
			blockquote.push(line.replace(/^>\s?/, ''));
			continue;
		}
		flushQuote();
		const ul = line.match(/^\s*[-*+]\s+(.*)$/);
		if (ul) {
			if (listType !== 'ul') {
				closeList();
				html.push('<ul>');
				listType = 'ul';
			}
			html.push(`<li>${inlineMarkdown(ul[1])}</li>`);
			continue;
		}
		const ol = line.match(/^\s*\d+\.\s+(.*)$/);
		if (ol) {
			if (listType !== 'ol') {
				closeList();
				html.push('<ol>');
				listType = 'ol';
			}
			html.push(`<li>${inlineMarkdown(ol[1])}</li>`);
			continue;
		}
		closeList();
		html.push(`<p>${inlineMarkdown(line)}</p>`);
	}
	if (inCode) flushCode();
	closeList();
	flushQuote();
	return html.join('\n');
}
