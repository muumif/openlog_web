<script lang="ts">
	import { page } from '$app/state';
	import { page as pageLink } from '#lib/links.ts';
	import { REPO } from '#lib/repo.ts';
	import Logo from './Logo.svelte';

	const links = [
		{ id: '/features', label: 'Features' },
		{ id: '/docs', label: 'Docs' },
		{ id: '/release-notes', label: 'Release notes' }
	] as const;
</script>

<header>
	<div class="bar">
		<a class="brand" href={pageLink('/')}><Logo size={30} /><span>OpenLog</span></a>
		<nav aria-label="Site">
			{#each links as l (l.id)}
				<a href={pageLink(l.id)} aria-current={page.route.id === l.id ? 'page' : undefined}>{l.label}</a>
			{/each}
			<a href={REPO} rel="noopener">GitHub</a>
		</nav>
	</div>
</header>

<style>
	header {
		background: var(--header);
		border-bottom: 1px solid var(--border);
	}
	.bar {
		max-width: var(--width);
		margin: 0 auto;
		padding: 0.7rem 1.25rem;
		display: flex;
		align-items: center;
		gap: 1.5rem;
		flex-wrap: wrap;
	}
	.brand {
		display: flex;
		align-items: center;
		gap: 0.6rem;
		color: var(--text);
		font-weight: 600;
		font-size: 1.1rem;
	}
	.brand:hover {
		text-decoration: none;
	}
	nav {
		margin-left: auto;
		display: flex;
		gap: 0.25rem;
	}
	nav a {
		color: var(--muted);
		padding: 0.35rem 0.7rem;
		border-radius: var(--radius);
	}
	nav a:hover {
		color: var(--text);
		background: var(--hover);
		text-decoration: none;
	}
	nav a[aria-current='page'] {
		color: var(--text);
		background: var(--button);
	}
</style>
