<script lang="ts">
	// The app icon (internal/ui/icon in the logger): O and L in Morse code,
	// dah dah dah and di dah di dit, on the theme's slate square.
	let { size = 32 }: { size?: number } = $props();
</script>

<svg width={size} height={size} viewBox="0 0 512 512" role="img" aria-label="OpenLog">
	<rect x="3" y="3" width="506" height="506" rx="109" fill="#1b212b" stroke="#3a4555" stroke-width="6" />
	<g fill="#4da8ff">
		<rect x="88" y="196" width="96" height="44" rx="22" />
		<rect x="208" y="196" width="96" height="44" rx="22" />
		<rect x="328" y="196" width="96" height="44" rx="22" />
	</g>
	<g fill="#ecf0f6">
		<rect x="112" y="276" width="44" height="44" rx="22" />
		<rect x="180" y="276" width="96" height="44" rx="22" />
		<rect x="300" y="276" width="44" height="44" rx="22" />
		<rect x="368" y="276" width="44" height="44" rx="22" />
	</g>
</svg>
