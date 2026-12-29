<script lang="ts">
  import { onMount } from 'svelte';
  import { fly } from 'svelte/transition';
  import { prefersReducedMotion } from 'svelte/motion';
  import { cubicOut } from 'svelte/easing';
  import IconButton from '#lib/components/IconButton.svelte';
  import Logo from '#lib/components/Logo.svelte';
  import LanguageSwitcher from '#lib/components/LanguageSwitcher.svelte';
  import { useI18n } from '#lib/i18n/context';

  const i18n = useI18n();

  const destinations = [
    { id: 'home' },
    { id: 'about' },
    { id: 'skills' },
    { id: 'experience' },
    { id: 'projects' },
    { id: 'contact' }
  ] as const;

  type Destination = (typeof destinations)[number]['id'];

  let active = $state<Destination>('home');
  let menuOpen = $state(false);
  let ready = $state(false);
  let menuButton = $state<HTMLButtonElement>();
  let mobilePanel = $state<HTMLDivElement>();

  function trackIndicator(node: HTMLElement, destination: Destination) {
    const indicator = node.querySelector<HTMLElement>('.nav-indicator');
    let frame = 0;
    let readyFrame = 0;

    function positionIndicator() {
      frame = 0;
      const link = node.querySelector<HTMLElement>(`a[href="#${destination}"]`);
      if (!link || !indicator || !link.offsetWidth) return;
      const x = link.offsetLeft + (link.offsetWidth - 24) / 2;
      const y = link.offsetTop + link.offsetHeight - 11;
      indicator.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      indicator.style.visibility = 'visible';
      if (!indicator.classList.contains('ready') && !readyFrame) {
        readyFrame = requestAnimationFrame(() => {
          indicator.classList.add('ready');
          readyFrame = 0;
        });
      }
    }

    function schedulePosition() {
      if (!frame) frame = requestAnimationFrame(positionIndicator);
    }

    const observer = new ResizeObserver(schedulePosition);
    observer.observe(node);
    window.addEventListener('resize', schedulePosition);
    schedulePosition();

    return {
      destroy() {
        observer.disconnect();
        window.removeEventListener('resize', schedulePosition);
        cancelAnimationFrame(frame);
        cancelAnimationFrame(readyFrame);
      }
    };
  }

  $effect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previousOverflow; };
  });

  function selectDestination() {
    menuOpen = false;
  }

  function handleKeydown(event: KeyboardEvent) {
    if (!menuOpen) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      menuOpen = false;
      menuButton?.focus();
    } else if (event.key === 'Tab' && menuButton && mobilePanel) {
      const links = Array.from(mobilePanel.querySelectorAll<HTMLAnchorElement>('a'));
      const last = links[links.length - 1];
      if (event.shiftKey && document.activeElement === menuButton) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        menuButton.focus();
      }
    }
  }

  onMount(() => {
    ready = true;
    let frame = 0;
    const desktop = window.matchMedia('(min-width: 768px)');

    function updateActive() {
      frame = 0;
      const threshold = Number.parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue('--navigation-height')
      ) + 24;
      let current: Destination = 'home';
      for (const destination of destinations) {
        const section = document.getElementById(destination.id);
        if (section && section.getBoundingClientRect().top <= threshold) current = destination.id;
      }
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      if (atBottom && window.scrollY > 0) {
        const lastSection = [...destinations].reverse().find(({ id }) => document.getElementById(id));
        if (lastSection) current = lastSection.id;
      }
      active = current;
    }

    function scheduleUpdate() {
      if (!frame) frame = window.requestAnimationFrame(updateActive);
    }

    function handleBreakpoint() {
      if (desktop.matches) menuOpen = false;
      scheduleUpdate();
    }

    updateActive();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    window.addEventListener('hashchange', scheduleUpdate);
    window.addEventListener('popstate', scheduleUpdate);
    window.addEventListener('pageshow', scheduleUpdate);
    desktop.addEventListener('change', handleBreakpoint);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      window.removeEventListener('hashchange', scheduleUpdate);
      window.removeEventListener('popstate', scheduleUpdate);
      window.removeEventListener('pageshow', scheduleUpdate);
      desktop.removeEventListener('change', handleBreakpoint);
    };
  });
</script>

<svelte:window onkeydown={handleKeydown} />

{#snippet navigationLinks()}
  {#each destinations as destination (destination.id)}
    <a
      class={['nav-link', { active: active === destination.id }]}
      href="#{destination.id}"
      data-label={i18n.messages.navigation[destination.id]}
      data-sveltekit-replacestate
      aria-current={active === destination.id ? 'location' : undefined}
      onclick={selectDestination}
    >
      <span>{i18n.messages.navigation[destination.id]}</span>
    </a>
  {/each}
{/snippet}

<a class="skip-link" href="#home" data-sveltekit-replacestate>{i18n.messages.navigation.skip}</a>
<header class="navigation" data-navigation-ready={ready}>
  <div class="navigation-main portfolio-container">
    <a class="logo-link" href="#home" data-sveltekit-replacestate aria-label={i18n.messages.navigation.homeLabel} onclick={selectDestination}>
      <Logo width={96} alt="" />
    </a>

    <div class="desktop-controls">
    <nav class="desktop-links" aria-label={i18n.messages.navigation.desktopLabel}
      {@attach (node) => {
        const tracker = trackIndicator(node, active);
        return () => tracker.destroy();
      }}>
      {@render navigationLinks()}
      <span class="nav-indicator" aria-hidden="true"></span>
    </nav>
    <LanguageSwitcher />
    </div>

    <div class="menu-toggle">
      <IconButton bind:element={menuButton} variant="ghost" size="m" icon={menuOpen ? 'xmark' : 'bars'}
        label={menuOpen ? i18n.messages.navigation.closeMenu : i18n.messages.navigation.openMenu}
        expanded={menuOpen} controls="mobile-navigation"
        onclick={() => { menuOpen = !menuOpen; }} />
    </div>
  </div>
  <div class="brand-accent"></div>

  {#if menuOpen}
    <div
      bind:this={mobilePanel}
      id="mobile-navigation"
      class="mobile-panel"
      transition:fly={{ y: -12, duration: prefersReducedMotion.current ? 0 : 200, easing: cubicOut }}
    >
      <nav class="mobile-links" aria-label={i18n.messages.navigation.mobileLabel}
        {@attach (node) => {
          const tracker = trackIndicator(node, active);
          return () => tracker.destroy();
        }}>
        {@render navigationLinks()}
        <span class="nav-indicator" aria-hidden="true"></span>
      </nav>
      <div class="mobile-language"><LanguageSwitcher onSelect={selectDestination} /></div>
      <div class="watermark" aria-hidden="true"><Logo width={430} alt="" /></div>
    </div>
  {/if}
</header>

<style>
  .navigation {
    position: sticky;
    top: 0;
    z-index: 20;
    background: var(--color-surface);
    color: var(--color-ink);
  }

  @media (prefers-reduced-motion: no-preference) {
    .navigation {
      animation: navigation-appear 350ms cubic-bezier(0.22, 1, 0.36, 1);
    }
  }

  @keyframes navigation-appear {
    from { opacity: 0; transform: translateY(-8px); }
    to { opacity: 1; transform: none; }
  }

  .navigation-main {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: calc(var(--navigation-height) - var(--brand-accent-height));
  }

  .logo-link {
    display: inline-flex;
    min-height: 44px;
    align-items: center;
    flex: none;
  }

  .desktop-links {
    position: relative;
    display: flex;
    align-items: center;
    gap: var(--space-1);
  }
  .desktop-controls { display: flex; align-items: center; gap: var(--space-4); }

  .nav-link {
    position: relative;
    display: inline-grid;
    grid-template-columns: 1fr;
    min-height: 44px;
    align-items: center;
    justify-content: center;
    padding: 0 14px 6px;
    color: var(--color-ink);
    font-weight: 500;
    line-height: var(--line-height-tight);
    text-decoration: none;
    transition: color var(--motion-duration) var(--motion-easing);
  }

  .nav-link::before {
    grid-area: 1 / 1;
    visibility: hidden;
    font-weight: 600;
    content: attr(data-label);
  }
  .nav-link span { grid-area: 1 / 1; }

  .nav-link:hover {
    color: var(--color-primary);
  }
  .nav-link:active {
    color: var(--color-action-active);
  }
  .nav-link.active { color: var(--color-primary); font-weight: 600; }
  .nav-indicator {
    position: absolute;
    top: 0;
    left: 0;
    width: 24px;
    height: 3px;
    border-radius: var(--radius-pill);
    background: var(--color-primary);
    visibility: hidden;
    pointer-events: none;
  }
  .nav-indicator:global(.ready) {
    transition: transform 250ms cubic-bezier(0.22, 1, 0.36, 1);
  }

  .menu-toggle, .mobile-panel { display: none; }

  @media (min-width: 768px) and (max-width: 1023px) {
    .navigation-main { padding-inline: 16px; }
    .desktop-controls { gap: 8px; }
    .nav-link { padding-inline: 8px; }
  }

  .skip-link {
    position: fixed;
    top: 8px;
    left: 8px;
    z-index: 30;
    padding: 12px 16px;
    border-radius: var(--radius-control);
    background: var(--color-ink);
    color: white;
    transform: translateY(-150%);
  }
  .skip-link:focus { transform: translateY(0); }

  @media (max-width: 767px) {
    .desktop-controls { display: none; }
    .menu-toggle { display: flex; }
    .mobile-panel {
      position: fixed;
      inset: var(--navigation-height) 0 0;
      display: block;
      overflow: auto;
      background: var(--color-surface);
    }
    .mobile-links {
      position: relative;
      z-index: 1;
      display: grid;
      gap: var(--space-3);
      padding: var(--space-3) var(--grid-margin);
    }
    .mobile-links .nav-link {
      justify-items: center;
      text-align: center;
    }
    .mobile-language { position: relative; z-index: 1; display: flex; justify-content: center; }
    .watermark {
      position: absolute;
      right: 0;
      bottom: 0;
      left: 0;
      opacity: 0.1;
      pointer-events: none;
    }
    .watermark :global(img) { width: 100%; height: auto; }
  }

  @media (max-width: 767px) and (max-height: 600px) {
    .watermark { display: none; }
  }
</style>
