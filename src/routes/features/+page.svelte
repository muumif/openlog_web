<script lang="ts">
	import { page } from '#lib/links.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>Features · OpenLog</title>
	<meta name="description" content="What the OpenLog contest logger can do, and what it can't yet." />
</svelte:head>

<h1>Features</h1>
<p class="lead">
	What OpenLog can do today, and what it can't yet. To try it, see <a href={page('/')}>the downloads</a> and
	<a href="{page('/docs')}#installing">installing</a>.
</p>

<nav class="jump" aria-label="Sections">
	{#each data.sections as s (s.id)}
		<a href="#{s.id}">{s.title}</a>
	{/each}
</nav>

{#each data.sections as s (s.id)}
	<section class={["panel", { later: s.id === "not-yet" }]} aria-labelledby={s.id}>
		<h2 id={s.id}>{s.title}</h2>
		{@html s.html}
	</section>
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
		color: var(--text);
		background: var(--panel);
	}
	.jump a:hover {
		border-color: var(--primary);
		text-decoration: none;
	}
	.panel {
		background: var(--panel);
		border: 1px solid var(--border);
		border-radius: var(--radius);
		padding: 1.25rem 1.5rem 0.5rem;
		margin-bottom: 1.25rem;
	}
	.panel h2 {
		margin-top: 0;
		font-size: 1.3rem;
	}
	.panel :global(li strong:first-child) {
		color: var(--text);
		font-weight: 600;
	}
	.panel :global(ul) {
		padding-left: 1.2em;
	}
	.panel :global(li + li) {
		margin-top: 0.55em;
	}
	.later {
		background: transparent;
		color: var(--muted);
	}
	.later h2 {
		color: var(--text);
	}
	.later :global(li strong:first-child) {
		color: var(--muted);
	}
</style>
