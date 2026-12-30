<script lang="ts">
	import { asset } from '$app/paths';
	import { page } from '#lib/links.ts';
	import { REPO } from '#lib/repo.ts';
	import Meta from '#lib/components/Meta.svelte';
	import Logo from '#lib/components/Logo.svelte';
	import DownloadButton from '#lib/components/DownloadButton.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const r = $derived(data.releases);

	const description =
		'OpenLog is a free and open source ham radio contest logger for Windows, macOS and Linux, with a multi-op network server.';

	// What search engines show about the program itself, beside the page.
	const app = $derived(
		JSON.stringify({
			'@context': 'https://schema.org',
			'@type': 'SoftwareApplication',
			name: 'OpenLog',
			description,
			url: `${data.site}/`,
			image: `${data.site}/og.png`,
			applicationCategory: 'UtilitiesApplication',
			operatingSystem: 'Windows, macOS, Linux',
			softwareVersion: r.stable?.version,
			license: 'https://www.gnu.org/licenses/gpl-3.0.html',
			isAccessibleForFree: true,
			offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }
		}).replaceAll('<', '\\u003c')
	);
</script>

<Meta title="OpenLog: a ham radio contest logger" {description} />

<svelte:head>
	{@html `<script type="application/ld+json">${app}</script>`}
	<script src={asset('download.js')} defer></script>
</svelte:head>

<section class="hero">
	<Logo size={88} />
	<h1>OpenLog</h1>
	<p class="tagline">A free and open source ham radio contest logger for Windows, macOS and Linux.</p>

	<div class="buttons">
		<DownloadButton channel={r.stable} kind="stable" fallback={r.all} />
		{#if r.alpha || !r.stable}
			<DownloadButton channel={r.alpha} kind="alpha" fallback={r.all} />
		{/if}
	</div>

	<p class="note">
		<strong>Stable</strong> is the release to use in a contest. <strong>Alpha</strong> builds carry the next version
		before it is released: they may have bugs and are meant for testers, who report what they find. OpenLog's update
		check skips alphas, and offers testers the release that follows.
		{#if r.alpha}
			<a href="{page('/release-notes')}#upcoming">What's coming in the alpha</a>.
		{/if}
		{#if r.stable && !r.alpha}
			<span class="muted">There is no alpha build right now.</span>
		{/if}
	</p>

	<p class="beta">
		<strong>OpenLog is in beta.</strong> Not every built-in contest has been tested in a real contest yet: check the
		score and the Cabrillo file against the sponsor's rules before you submit a log, and report anything that is wrong
		on the <a href="{REPO}/issues" rel="noopener">issues page</a>.
	</p>

	<p class="more">
		<a href={page('/features')}>See what it can do →</a>
		<a href={page('/docs')}>Install and get started →</a>
	</p>
</section>

<style>
	.hero {
		display: flex;
		flex-direction: column;
		align-items: center;
		text-align: center;
		padding-top: 2rem;
		max-width: 58rem;
		margin: 0 auto;
	}
	h1 {
		font-size: 2.6rem;
		margin: 1rem 0 0.3rem;
		letter-spacing: -0.01em;
	}
	.tagline {
		font-size: 1.25rem;
		margin: 0 0 2rem;
	}
	.buttons {
		display: flex;
		gap: 1rem;
		flex-wrap: wrap;
		justify-content: center;
		margin-bottom: 1.25rem;
		text-align: left;
	}
	.note {
		font-size: 0.9rem;
		color: var(--muted);
		max-width: 38rem;
	}
	.note strong {
		color: var(--text);
		font-weight: 600;
	}
	.beta {
		font-size: 0.9rem;
		max-width: 38rem;
		padding: 0.7rem 1rem;
		border: 1px solid color-mix(in srgb, var(--warning) 45%, transparent);
		background: color-mix(in srgb, var(--warning) 8%, transparent);
		border-radius: var(--radius);
		text-align: left;
	}
	.beta strong {
		color: var(--warning);
	}
	.more {
		display: flex;
		gap: 1.5rem;
		flex-wrap: wrap;
		justify-content: center;
		margin-top: 1rem;
	}
</style>
