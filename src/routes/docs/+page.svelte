<script lang="ts">
	import { asset } from '$app/paths';
	import Meta from '#lib/components/Meta.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<Meta
	title="Documentation · OpenLog"
	description="Installing and using the OpenLog contest logger, setting up radios and the multi-op server, and contributing contests and code."
/>

<svelte:head>
	<script src={asset('docs-toc.js')} defer></script>
</svelte:head>

<div class="layout">
	<nav class="toc" aria-label="Contents" data-toc>
		{#each data.parts as p (p.id)}
			<a class="part" href="#{p.id}">{p.title}</a>
			<ul>
				{#each p.sections as s (s.id)}
					<li data-toc-section>
						<a href="#{s.id}">{s.title}</a>
						{#if s.subsections.length}
							<ul class="subs">
								{#each s.subsections as h (h.id)}
									<li><a href="#{h.id}">{h.title}</a></li>
								{/each}
							</ul>
						{/if}
					</li>
				{/each}
			</ul>
		{/each}
	</nav>

	<article>
		<h1>Documentation</h1>
		{#each data.parts as p (p.id)}
			<h2 class="part" id={p.id}>{p.title}</h2>
			{#each p.sections as s (s.id)}
				<section aria-labelledby={s.id}>
					<h3 id={s.id}>{s.title}</h3>
					{@html s.html}
				</section>
			{/each}
		{/each}
	</article>
</div>

<style>
	.layout {
		display: grid;
		grid-template-columns: 14rem minmax(0, 1fr);
		gap: 3rem;
		align-items: start;
	}
	.toc {
		position: sticky;
		top: 1.5rem;
		max-height: calc(100vh - 3rem);
		overflow-y: auto;
		font-size: 0.92rem;
	}
	.toc .part {
		display: block;
		color: var(--muted);
		font-size: 0.75rem;
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.06em;
		margin: 0 0 0.4rem;
	}
	.toc ul {
		list-style: none;
		padding: 0;
		margin: 0 0 1.5rem;
		border-left: 1px solid var(--border);
	}
	.toc li {
		margin: 0;
	}
	.toc li a {
		display: block;
		padding: 0.25rem 0 0.25rem 0.9rem;
		margin-left: -1px;
		border-left: 2px solid transparent;
		color: var(--text);
	}
	.toc li a:hover {
		color: var(--primary);
		text-decoration: none;
	}
	.toc .subs {
		border: 0;
		margin: 0 0 0.35rem;
	}
	.toc .subs a {
		padding: 0.15rem 0 0.15rem 1.7rem;
		font-size: 0.85rem;
		color: var(--muted);
	}
	/* Set by static/docs-toc.js as the page scrolls: the heading being
	   read, and the section it is in. */
	.toc a:global(.in-section) {
		color: var(--text);
		font-weight: 600;
	}
	.toc li a:global(.current) {
		border-left-color: var(--primary);
		color: var(--primary);
	}
	article h2.part {
		font-size: 0.85rem;
		text-transform: uppercase;
		letter-spacing: 0.08em;
		color: var(--primary);
		margin: 3.5rem 0 0;
		padding-top: 1.5rem;
		border-top: 1px solid var(--border);
	}
	article h1 + h2.part {
		margin-top: 1rem;
		border-top: 0;
		padding-top: 0;
	}
	section > h3 {
		font-size: 1.6rem;
		margin: 0.6rem 0 1rem;
	}
	section + section > h3 {
		margin-top: 3rem;
	}
	article :global(h4) {
		font-size: 1.15rem;
		margin-top: 2em;
	}
	@media (max-width: 52rem) {
		.layout {
			grid-template-columns: 1fr;
			gap: 1rem;
		}
		.toc {
			position: static;
			max-height: none;
			background: var(--panel);
			border: 1px solid var(--border);
			border-radius: var(--radius);
			padding: 1rem 1.25rem 0;
		}
	}
</style>
