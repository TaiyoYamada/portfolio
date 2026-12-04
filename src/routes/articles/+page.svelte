<script lang="ts">
	import Articles from '#lib/components/sections/Articles.svelte';
	import Footer from '#lib/components/layout/Footer.svelte';

	let { data } = $props();
</script>

<main class="relative min-h-screen pt-28 md:pt-32">
	<Articles {data} />
	<Footer />
</main>
