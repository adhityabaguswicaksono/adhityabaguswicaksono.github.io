<script lang="ts">
  import { page } from '$app/state';
  import ComponentPreview from '#lib/components/ComponentPreview.svelte';
  import StatusPage from '#lib/components/StatusPage.svelte';
  import { experience, profile, projects, skills } from '#lib/data/index';
  import About from '#lib/sections/About.svelte';
  import Contact from '#lib/sections/Contact.svelte';
  import Footer from '#lib/sections/Footer.svelte';
  import Introduction from '#lib/sections/Introduction.svelte';
  import Navigation from '#lib/sections/Navigation.svelte';
  import Projects from '#lib/sections/Projects.svelte';
  import SkillsTools from '#lib/sections/SkillsTools.svelte';
  import WorkExperience from '#lib/sections/WorkExperience.svelte';

  const siteUrl = 'https://adhityabaguswicaksono.github.io/';
  const maintenanceMode = import.meta.env.VITE_MAINTENANCE_MODE === 'true';
  const title = 'Adhitya Bagus Wicaksono | Front End Web Developer & UI/UX Designer';
  const description = 'Explore Adhitya Bagus Wicaksono’s portfolio of responsive web development, UI/UX design, UX research, projects, skills, and work experience.';
  const socialImage = `${siteUrl}og-portfolio.png`;
  const structuredData = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: siteUrl,
    mainEntity: {
      '@type': 'Person',
      name: profile.name,
      url: siteUrl,
      image: socialImage,
      jobTitle: profile.roles,
      sameAs: [profile.linkedin]
    }
  }).replace(/</g, '\\u003c');
</script>

<svelte:head>
  {#if !maintenanceMode}
  <title>{title}</title>
  <meta name="description" content={description} />
  <meta name="robots" content="index, follow, max-image-preview:large" />
  <link rel="canonical" href={siteUrl} />
  <meta property="og:type" content="profile" />
  <meta property="og:site_name" content="Adhitya Bagus Wicaksono Portfolio" />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:url" content={siteUrl} />
  <meta property="og:locale" content="en_US" />
  <meta property="og:image" content={socialImage} />
  <meta property="og:image:type" content="image/png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="Adhitya Bagus Wicaksono, Front End Web Developer and UI/UX Designer" />
  <meta property="profile:first_name" content="Adhitya Bagus" />
  <meta property="profile:last_name" content="Wicaksono" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content={title} />
  <meta name="twitter:description" content={description} />
  <meta name="twitter:image" content={socialImage} />
  <meta name="twitter:image:alt" content="Adhitya Bagus Wicaksono portfolio" />
  {@html '<script type="application/ld+json">' + structuredData + '</script>'}
  {/if}
</svelte:head>

{#if maintenanceMode}
  <StatusPage kind="maintenance" />
{:else}
<Navigation />

<main>
  <Introduction {profile} />
  <About {profile} />
  <SkillsTools {skills} />
  <WorkExperience {experience} />
  <Projects {projects} />
  <Contact {profile} />
</main>
<Footer />

{#if import.meta.env.DEV && page.url.searchParams.has('components')}
  <ComponentPreview />
{/if}
{/if}
