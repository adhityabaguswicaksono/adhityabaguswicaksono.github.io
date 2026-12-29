<script lang="ts">
  import { localePath, type Locale } from '#lib/i18n/locale';
  import { useI18n } from '#lib/i18n/context';
  import { goto } from '$app/navigation';
  import { tick } from 'svelte';

  let { onSelect }: { onSelect?: () => void } = $props();
  const i18n = useI18n();
  const languages: { locale: Locale; code: string }[] = [
    { locale: 'en', code: 'EN' },
    { locale: 'id', code: 'ID' }
  ];

  async function selectLanguage(event: MouseEvent, locale: Locale) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const keyboard = event.detail === 0;
    onSelect?.();
    if (locale !== i18n.locale) {
      await goto(localePath(locale) + window.location.hash, { replace: true });
    }
    if (keyboard) {
      await tick();
      const mobile = window.matchMedia('(max-width: 767px)').matches;
      const target = document.querySelector<HTMLElement>(mobile
        ? '.navigation .menu-toggle button'
        : '.navigation .desktop-controls .language-switcher a[aria-current="true"]');
      target?.focus({ preventScroll: true });
    }
  }
</script>

<div class="language-switcher" role="group" aria-label={i18n.messages.navigation.languageLabel}>
  {#each languages as language (language.locale)}
    <a href={localePath(language.locale)} hreflang={language.locale} lang={language.locale}
      aria-label={language.locale === 'en' ? 'English' : 'Bahasa Indonesia'}
      aria-current={i18n.locale === language.locale ? 'true' : undefined}
      class={{ selected: i18n.locale === language.locale }}
      onclick={(event) => selectLanguage(event, language.locale)}>{language.code}</a>
  {/each}
</div>

<style>
  .language-switcher { display: inline-flex; align-items: center; flex: none; }
  a {
    display: grid;
    min-width: 48px;
    min-height: 44px;
    place-items: center;
    border-radius: var(--radius-control);
    color: var(--color-ink);
    font-weight: 500;
    line-height: var(--line-height-tight);
    text-decoration: none;
    transition: color var(--motion-duration) var(--motion-easing),
      background-color var(--motion-duration) var(--motion-easing);
  }
  a:hover { color: var(--color-primary); background: var(--color-surface-ice); }
  a:active { background: #c9dfff; }
  a.selected { color: var(--color-primary); background: var(--color-surface-ice); font-weight: 600; }
  a:focus-visible { outline: 2px solid var(--color-primary); outline-offset: 2px; }
</style>
