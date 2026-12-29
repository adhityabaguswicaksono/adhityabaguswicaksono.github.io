<script lang="ts">
  import { page } from '$app/state';
  import ComponentPreview from '#lib/components/ComponentPreview.svelte';
  import { experience, profile, projects, skills } from '#lib/data/index';
  import About from '#lib/sections/About.svelte';
  import Contact from '#lib/sections/Contact.svelte';
  import Footer from '#lib/sections/Footer.svelte';
  import Introduction from '#lib/sections/Introduction.svelte';
  import Navigation from '#lib/sections/Navigation.svelte';
  import Projects from '#lib/sections/Projects.svelte';
  import SkillsTools from '#lib/sections/SkillsTools.svelte';
  import WorkExperience from '#lib/sections/WorkExperience.svelte';
</script>

<svelte:head>
  <title>{profile.name} | Portfolio</title>
  <meta name="description" content="Portfolio of Adhitya Bagus Wicaksono, Front End Web Developer and UI/UX Designer." />
</svelte:head>

<Navigation />

<main>
  <Introduction {profile} />
  <About {profile} />
  <Projects {projects} />
  <WorkExperience {experience} />
  <SkillsTools {skills} />
  <Contact {profile} />
</main>
<Footer />

{#if import.meta.env.DEV && page.url.searchParams.has('components')}
  <ComponentPreview />
{/if}
