<script lang="ts">
  import { onMount } from 'svelte';
  import type { Locale } from '#lib/i18n/locale';
  import { getPortfolioContent } from '#lib/i18n/content';
  import { messages } from '#lib/i18n/messages';
  import { siteUrl, pageUrl, socialImageUrl, openGraphLocale } from '#lib/i18n/seo';
  import ComponentPreview from '#lib/components/ComponentPreview.svelte';
  import StatusPage from '#lib/components/StatusPage.svelte';
  let { locale }: { locale: Locale } = $props();
  let { experience, profile, projects, skills } = $derived(getPortfolioContent(locale));
  import About from '#lib/sections/About.svelte';
  import Contact from '#lib/sections/Contact.svelte';
  import Footer from '#lib/sections/Footer.svelte';
  import Introduction from '#lib/sections/Introduction.svelte';
  import Navigation from '#lib/sections/Navigation.svelte';
  import Projects from '#lib/sections/Projects.svelte';
  import SkillsTools from '#lib/sections/SkillsTools.svelte';
  import WorkExperience from '#lib/sections/WorkExperience.svelte';

  const maintenanceMode = import.meta.env.VITE_MAINTENANCE_MODE === 'true';
  let showComponentPreview = $state(false);
  onMount(() => {
    if (import.meta.env.DEV || import.meta.env.VITE_COMPONENT_PREVIEW === 'true') {
      showComponentPreview = new URL(window.location.href).searchParams.has('components');
    }
  });
  let seo = $derived(messages[locale].seo);
  let canonicalUrl = $derived(pageUrl(locale));
  let socialImage = $derived(socialImageUrl(locale));
  let structuredData = $derived(JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: canonicalUrl,
    inLanguage: locale,
    mainEntity: {
      '@type': 'Person',
      '@id': `${siteUrl}#person`,
      name: profile.name,
      url: siteUrl,
      image: socialImage,
      jobTitle: profile.roles,
      sameAs: [profile.linkedin]
    }
  }).replace(/</g, '\\u003c'));
</script>

<svelte:head>
  {#if !maintenanceMode}
  <title>{seo.title}</title>
  <meta name="description" content={seo.description} />
  <meta name="robots" content="index, follow, max-image-preview:large" />
  <link rel="canonical" href={canonicalUrl} />
  <link rel="alternate" hreflang="en" href={pageUrl('en')} />
  <link rel="alternate" hreflang="id" href={pageUrl('id')} />
  <link rel="alternate" hreflang="x-default" href={pageUrl('en')} />
  <meta property="og:type" content="profile" />
  <meta property="og:site_name" content={seo.siteName} />
  <meta property="og:title" content={seo.title} />
  <meta property="og:description" content={seo.description} />
  <meta property="og:url" content={canonicalUrl} />
  <meta property="og:locale" content={openGraphLocale[locale]} />
  <meta property="og:locale:alternate" content={openGraphLocale[locale === 'en' ? 'id' : 'en']} />
  <meta property="og:image" content={socialImage} />
  <meta property="og:image:type" content="image/png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content={seo.imageAlt} />
  <meta property="profile:first_name" content="Adhitya Bagus" />
  <meta property="profile:last_name" content="Wicaksono" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content={seo.title} />
  <meta name="twitter:description" content={seo.description} />
  <meta name="twitter:image" content={socialImage} />
  <meta name="twitter:image:alt" content={seo.twitterImageAlt} />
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

{#if showComponentPreview}
  <ComponentPreview />
{/if}
{/if}
