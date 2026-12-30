<script lang="ts">
	import { REPO } from '#lib/repo.ts';
</script>

<footer>
	<div class="inner">
		<p>
			OpenLog is free software under the
			<a href="{REPO}/blob/main/LICENSE" rel="noopener">GPL-3.0-or-later</a>. Its contest definitions are
			<a href="{REPO}/blob/main/contests/LICENSE" rel="noopener">CC BY 4.0</a>. Copyright © 2026 muumif.
		</p>
		<p class="links">
			<a href="{REPO}/releases" rel="noopener">Releases</a>
			<a href="{REPO}/issues" rel="noopener">Report a problem</a>
			<a href={REPO} rel="noopener">Source code</a>
		</p>
	</div>
</footer>

<style>
	footer {
		border-top: 1px solid var(--border);
		margin-top: 4rem;
		color: var(--muted);
		font-size: 0.85rem;
	}
	.inner {
		max-width: var(--width);
		margin: 0 auto;
		padding: 1.5rem 1.25rem 2rem;
	}
	p {
		margin: 0 0 0.6em;
	}
	.links {
		display: flex;
		gap: 1.25rem;
		flex-wrap: wrap;
	}
</style>
