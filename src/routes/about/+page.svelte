<script lang="ts">
	import About from '$lib/components/sections/About.svelte';
	import Experience from '$lib/components/sections/Experience.svelte';
	import Research from '$lib/components/sections/Research.svelte';
	import Awards from '$lib/components/sections/Awards.svelte';
	import Certifications from '$lib/components/sections/Certifications.svelte';
	import Footer from '$lib/components/layout/Footer.svelte';
</script>

<main class="relative min-h-screen pt-28 md:pt-32">
	<About lang="ja" />
	<Experience lang="ja" />
	<Research lang="ja" />
	<Awards lang="ja" />
	<Certifications lang="ja" />
	<Footer />
</main>
