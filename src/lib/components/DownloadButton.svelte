<script lang="ts">
	import type { Channel, Download } from '#lib/server/releases.ts';

	// A split button: the main part downloads the file for the visitor's
	// system (static/download.js picks it; without JavaScript it is the
	// Windows installer), the arrow opens every file of the release.
	let {
		channel,
		kind,
		fallback
	}: { channel: Channel | null; kind: 'stable' | 'alpha'; fallback: string } = $props();

	const prefix = $derived(kind === 'alpha' ? 'Download alpha' : 'Download');
	const main = $derived(channel?.downloads.find((d) => d.os === 'windows') ?? channel?.downloads.find((d) => d.os));

	function meta(d: Download): string {
		const what = kind === 'alpha' ? 'for testers' : 'stable';
		return [channel?.version, what, d.note, d.size].filter(Boolean).join(' · ');
	}
</script>

{#if channel && main}
	<div class="dl {kind}" data-download data-prefix={prefix}>
		<a class="main" href={main.url} data-main>
			<span class="label" data-label>{prefix} for {main.system}</span>
			<span class="meta" data-meta>{meta(main)}</span>
		</a>
		<details>
			<summary aria-label="{prefix}: other systems">
				<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></svg>
			</summary>
			<ul class="menu">
				{#each channel.downloads as d (d.url)}
					<li>
						<a href={d.url} data-os={d.os} data-system={d.system} data-file-meta={d.os ? meta(d) : undefined}>
							<span>{d.name}</span>
							<span class="detail">{d.detail} · {d.size}</span>
						</a>
					</li>
				{/each}
				<li class="notes"><a href={channel.page} rel="noopener">Release notes for {channel.version}</a></li>
			</ul>
		</details>
	</div>
{:else}
	<a class="dl plain {kind}" href={fallback} rel="noopener">
		<span class="label">{prefix}</span>
		<span class="meta">from the releases page</span>
	</a>
{/if}

<style>
	.dl {
		position: relative;
		display: inline-flex;
		max-width: 100%;
		border-radius: var(--radius);
		font-weight: 600;
		--fill: var(--primary);
		--ink: var(--on-primary);
	}
	.dl.alpha {
		--fill: transparent;
		--ink: var(--warning);
	}
	.main,
	.plain,
	summary {
		background: var(--fill);
		color: var(--ink);
		border: 2px solid var(--primary);
	}
	.alpha .main,
	.alpha.plain,
	.alpha summary {
		border-color: var(--warning);
	}
	.main,
	.plain {
		display: flex;
		flex-direction: column;
		justify-content: center;
		padding: 0.6rem 1.2rem;
		min-width: 15rem;
		flex: 1;
		border-radius: var(--radius) 0 0 var(--radius);
	}
	@media (max-width: 40rem) {
		.dl {
			width: 100%;
		}
		.main,
		.plain {
			min-width: 0;
		}
	}
	.plain {
		border-radius: var(--radius);
	}
	.main:hover,
	.plain:hover,
	summary:hover {
		text-decoration: none;
		filter: brightness(1.12);
	}
	.alpha .main:hover,
	.alpha.plain:hover,
	.alpha summary:hover {
		filter: none;
		background: rgba(255, 184, 77, 0.12);
	}
	.label {
		font-size: 1.05rem;
	}
	.meta {
		font-size: 0.8rem;
		font-weight: 500;
		opacity: 0.85;
		font-family: var(--mono);
	}
	details {
		display: flex;
	}
	summary {
		list-style: none;
		display: flex;
		align-items: center;
		padding: 0 0.7rem;
		height: 100%;
		border-left-width: 1px;
		border-left-color: color-mix(in srgb, var(--ink) 35%, transparent);
		border-radius: 0 var(--radius) var(--radius) 0;
		cursor: pointer;
	}
	summary::-webkit-details-marker {
		display: none;
	}
	details[open] summary svg {
		transform: rotate(180deg);
	}
	.menu {
		position: absolute;
		top: calc(100% + 6px);
		left: 0;
		z-index: 10;
		min-width: 100%;
		margin: 0;
		padding: 0.35rem;
		list-style: none;
		background: var(--panel);
		border: 1px solid var(--input-border);
		border-radius: var(--radius);
		box-shadow: 0 10px 28px rgba(0, 0, 0, 0.45);
		font-weight: 400;
	}
	.menu li + li {
		margin-top: 0;
	}
	.menu a {
		display: flex;
		flex-direction: column;
		padding: 0.45rem 0.7rem;
		border-radius: 4px;
		color: var(--text);
	}
	.menu a:hover {
		background: var(--hover);
		text-decoration: none;
	}
	.detail {
		font-size: 0.8rem;
		color: var(--muted);
	}
	.menu .notes {
		border-top: 1px solid var(--border);
		margin-top: 0.35rem;
		padding-top: 0.35rem;
	}
	.menu .notes a {
		color: var(--primary);
		font-size: 0.9rem;
	}
</style>
