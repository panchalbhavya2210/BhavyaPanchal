<script lang="ts">
	import CopyButton from '$lib/components/resource/CopyButton.svelte';

	type Decoded = {
		header: Record<string, unknown>;
		payload: Record<string, unknown>;
		headerText: string;
		payloadText: string;
		signature: string;
	};

	let token = $state('');
	let decoded = $state<Decoded | null>(null);
	let error = $state('');
	let nowMs = $state(Date.now());

	function base64UrlDecode(segment: string): string {
		const normalized = segment.replace(/-/g, '+').replace(/_/g, '/');
		const padded = normalized.padEnd(Math.ceil(normalized.length / 4) * 4, '=');
		const binary = atob(padded);
		const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
		return new TextDecoder().decode(bytes);
	}

	function base64UrlEncode(value: string): string {
		const bytes = new TextEncoder().encode(value);
		let binary = '';
		bytes.forEach((byte) => (binary += String.fromCharCode(byte)));
		return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
	}

	function decode(value = token) {
		const trimmed = value.trim();
		error = '';
		if (!trimmed) {
			decoded = null;
			error = 'Paste a JWT to decode its header and payload.';
			return;
		}
		const parts = trimmed.split('.');
		if (parts.length !== 3) {
			decoded = null;
			error = 'A JWT must contain three dot-separated segments: header.payload.signature.';
			return;
		}
		try {
			const headerRaw = base64UrlDecode(parts[0]);
			const payloadRaw = base64UrlDecode(parts[1]);
			const header = JSON.parse(headerRaw) as Record<string, unknown>;
			const payload = JSON.parse(payloadRaw) as Record<string, unknown>;
			decoded = {
				header,
				payload,
				headerText: JSON.stringify(header, null, 2),
				payloadText: JSON.stringify(payload, null, 2),
				signature: parts[2]
			};
			nowMs = Date.now();
		} catch {
			decoded = null;
			error =
				'Could not decode the token. Check that the header and payload are valid Base64URL-encoded JSON.';
		}
	}

	function loadSample() {
		const header = base64UrlEncode(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
		const payload = base64UrlEncode(
			JSON.stringify({
				sub: 'demo-user',
				name: 'Bhavya Panchal',
				role: 'developer',
				iat: 1735689600,
				exp: 4102444800
			})
		);
		token = `${header}.${payload}.ZGVtby1zaWduYXR1cmU`;
		decode();
	}

	function clearAll() {
		token = '';
		decoded = null;
		error = '';
	}

	function timestamp(value: unknown): string | null {
		if (typeof value !== 'number' || !Number.isFinite(value)) return null;
		return new Date(value * 1000).toISOString();
	}

	const expiry = $derived.by(() => {
		const exp = decoded?.payload?.exp;
		if (typeof exp !== 'number')
			return { status: 'No expiry claim (exp) found.', expired: null as boolean | null };
		const expired = exp * 1000 <= nowMs;
		return {
			status: expired ? 'Expired according to exp.' : 'Not expired according to exp.',
			expired
		};
	});
</script>

<div class="tool-workspace">
	<div class="tool-panel">
		<div class="tool-panel__head">
			<span class="tool-panel__label">Encoded JWT</span>
			<div class="tool-row">
				<button type="button" class="tool-btn tool-btn--sm tool-btn--ghost" onclick={loadSample}
					>Sample token</button
				>
				<button type="button" class="tool-btn tool-btn--sm tool-btn--ghost" onclick={clearAll}
					>Clear</button
				>
			</div>
		</div>
		<label class="visually-hidden" for="jwt-token">JWT token</label>
		<textarea
			id="jwt-token"
			class="tool-textarea"
			style="min-height: 120px;"
			bind:value={token}
			placeholder="eyJhbGciOi..."
			spellcheck="false"
			autocomplete="off"
		></textarea>
		<div class="tool-row" style="margin-top:12px;">
			<button type="button" class="tool-btn tool-btn--primary" onclick={() => decode()}
				>Decode token</button
			>
		</div>
		{#if error}<p class="tool-status tool-status--error" role="alert" style="margin-top:10px;">
				{error}
			</p>{/if}
		<p class="tool-notice" style="margin-top:10px;">
			<strong>Decoding is not verification.</strong> This tool never checks the signature and never sends
			or stores your token. Do not treat decoded claims as trusted or authenticated.
		</p>
	</div>

	{#if decoded}
		<div class="tool-grid tool-grid--two">
			<div class="tool-panel">
				<div class="tool-panel__head">
					<span class="tool-panel__label">Header</span>
					<CopyButton text={decoded.headerText} label="Copy header" resourceId="jwt-decoder" />
				</div>
				<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
				<pre class="tool-output" tabindex="0">{decoded.headerText}</pre>
			</div>
			<div class="tool-panel">
				<div class="tool-panel__head">
					<span class="tool-panel__label">Signature segment</span>
					<CopyButton text={decoded.signature} label="Copy signature" resourceId="jwt-decoder" />
				</div>
				<pre class="tool-output" style="word-break: break-all;">{decoded.signature}</pre>
				<p class="tool-muted" style="margin-top:8px;">
					Shown as received. It has not been verified.
				</p>
			</div>
		</div>

		<div class="tool-panel">
			<div class="tool-panel__head">
				<span class="tool-panel__label">Payload</span>
				<CopyButton text={decoded.payloadText} label="Copy payload" resourceId="jwt-decoder" />
			</div>
			<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
			<pre class="tool-output" tabindex="0">{decoded.payloadText}</pre>
			<div class="tool-grid tool-grid--two" style="margin-top:14px;">
				<div class="tool-status">
					<strong>Issued at (iat):</strong>
					{timestamp(decoded.payload.iat)
						? `${timestamp(decoded.payload.iat)} (${new Date(Number(decoded.payload.iat) * 1000).toLocaleString()})`
						: 'Not provided'}
				</div>
				<div class="tool-status">
					<strong>Not before (nbf):</strong>
					{timestamp(decoded.payload.nbf)
						? `${timestamp(decoded.payload.nbf)} (${new Date(Number(decoded.payload.nbf) * 1000).toLocaleString()})`
						: 'Not provided'}
				</div>
				<div
					class="tool-status"
					class:tool-status--error={expiry.expired === true}
					class:tool-status--success={expiry.expired === false}
				>
					<strong>Expiry (exp):</strong>
					{timestamp(decoded.payload.exp)
						? `${timestamp(decoded.payload.exp)} — ${expiry.status}`
						: expiry.status}
				</div>
				<div class="tool-status">
					<strong>Current time:</strong>
					{new Date(nowMs).toISOString()}
				</div>
			</div>
		</div>
	{/if}
</div>
