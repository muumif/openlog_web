<!-- The page's title and description, and what search engines and link
     previews read from them. -->
<script lang="ts">
	import { page } from '$app/state';

	let { title, description }: { title: string; description: string } = $props();

	const url = $derived(page.data.site + page.url.pathname);
	const image = $derived(`${page.data.site}/og.png`);
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={url} />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content="OpenLog" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={url} />
	<meta property="og:image" content={image} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content="The OpenLog logo, with its name and tagline" />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>
