<script lang="ts">
	import { page } from '#lib/links.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const u = $derived(data.upcoming);
</script>

<svelte:head>
	<title>Release notes · OpenLog</title>
	<meta name="description" content="What changed in each version of the OpenLog contest logger, and what is coming next." />
</svelte:head>

<h1>Release notes</h1>
<p class="lead">What changed in each version of OpenLog, newest first.</p>

{#if data.releases.length}
	<nav class="jump" aria-label="Versions">
		{#if data.upcoming}
			<a class="next" href="#upcoming">Coming in {data.upcoming.next}</a>
		{/if}
		{#each data.releases as r (r.tag)}
			<a href="#{r.tag}">{r.version}</a>
		{/each}
	</nav>
{/if}

{#if u}
	<section class="release upcoming" aria-labelledby="upcoming">
		<h2 id="upcoming">Coming in {u.next}</h2>
		<p class="meta">
			In testing as <strong>{u.version}</strong>, from {u.date}. Alpha builds are for testers:
			<a href={page('/')}>download the alpha</a>, and report what you find on the
			<a href="https://github.com/muumif/openlog/issues" rel="noopener">issues page</a>.
		</p>
		{@html u.html}
	</section>
{/if}

{#each data.releases as r (r.tag)}
	<section class="release" aria-labelledby={r.tag}>
		<h2 id={r.tag}>{r.version}</h2>
		<p class="meta">{r.date} · <a href={r.page} rel="noopener">downloads and full notes on GitHub</a></p>
		{@html r.html || '<p class="muted">No notes for this release.</p>'}
	</section>
{:else}
	<p>The release notes are on <a href={data.all} rel="noopener">GitHub's releases page</a>.</p>
{/each}

<style>
	.lead {
		color: var(--muted);
		font-size: 1.05rem;
	}
	.jump {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem 1rem;
		margin: 1.75rem 0 2.25rem;
	}
	.jump a {
		padding: 0.35rem 1rem;
		border: 1px solid var(--border);
		border-radius: 999px;
		font-size: 0.9rem;
		font-family: var(--mono);
		color: var(--text);
		background: var(--panel);
	}
	.jump a:hover {
		border-color: var(--primary);
		text-decoration: none;
	}
	.jump a.next {
		font-family: var(--sans);
		color: var(--warning);
		border-color: color-mix(in srgb, var(--warning) 45%, transparent);
	}
	.release {
		background: var(--panel);
		border: 1px solid var(--border);
		border-radius: var(--radius);
		padding: 1.25rem 1.5rem 0.5rem;
		margin-bottom: 1.25rem;
	}
	.release h2 {
		margin: 0 0 0.2rem;
		font-family: var(--mono);
		font-size: 1.35rem;
	}
	.upcoming {
		border-color: color-mix(in srgb, var(--warning) 45%, transparent);
		background: color-mix(in srgb, var(--warning) 6%, var(--panel));
	}
	.upcoming h2 {
		font-family: var(--sans);
		color: var(--warning);
	}
	.meta {
		color: var(--muted);
		font-size: 0.9rem;
		margin-bottom: 0.5rem;
	}
	.meta strong {
		color: var(--text);
		font-family: var(--mono);
		font-weight: 500;
	}
	.release :global(h3) {
		font-size: 0.8rem;
		text-transform: uppercase;
		letter-spacing: 0.06em;
		color: var(--muted);
		margin: 1.25rem 0 0.5rem;
	}
	.release :global(ul) {
		padding-left: 1.2em;
	}
	/* The commit each line comes from, after the line. */
	.release :global(a[href*='/commit/']) {
		font-family: var(--mono);
		font-size: 0.8em;
		color: var(--muted);
	}
</style>
