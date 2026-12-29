<script lang="ts">
  import { onMount, tick } from 'svelte';
  import Icon from '#lib/components/Icon.svelte';
  import Logo from '#lib/components/Logo.svelte';

  const destinations = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'skills', label: 'Skills' },
    { id: 'contact', label: 'Contact' }
  ] as const;

  type Destination = (typeof destinations)[number]['id'];

  let active = $state<Destination>('home');
  let menuOpen = $state(false);
  let menuButton = $state<HTMLButtonElement>();
  let mobilePanel = $state<HTMLDivElement>();

  $effect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previousOverflow; };
  });

  async function selectDestination(id: Destination) {
    const target = document.getElementById(id);
    const wasOpen = menuOpen;
    active = id;
    menuOpen = false;
    if (wasOpen && target) {
      await tick();
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    }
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

    function handleHashChange() {
      const id = window.location.hash.slice(1);
      const destination = destinations.find((item) => item.id === id);
      if (destination && !document.getElementById(id)) {
        active = destination.id;
      } else {
        scheduleUpdate();
      }
    }

    function handleBreakpoint() {
      if (desktop.matches) menuOpen = false;
      scheduleUpdate();
    }

    updateActive();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    window.addEventListener('hashchange', handleHashChange);
    desktop.addEventListener('change', handleBreakpoint);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      window.removeEventListener('hashchange', handleHashChange);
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
      aria-current={active === destination.id ? 'location' : undefined}
      onclick={() => selectDestination(destination.id)}
    >
      {destination.label}
    </a>
  {/each}
{/snippet}

<a class="skip-link" href="#home">Skip to content</a>
<header class="navigation">
  <div class="navigation-main portfolio-container">
    <a class="logo-link" href="#home" aria-label="ABW home" onclick={() => selectDestination('home')}>
      <Logo width={96} alt="" />
    </a>

    <nav class="desktop-links" aria-label="Main navigation">
      {@render navigationLinks()}
    </nav>

    <button
      bind:this={menuButton}
      type="button"
      class="menu-toggle"
      aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
      aria-expanded={menuOpen}
      aria-controls="mobile-navigation"
      onclick={() => { menuOpen = !menuOpen; }}
    >
      <Icon name={menuOpen ? 'xmark' : 'bars'} size={menuOpen ? 20 : 24} />
    </button>
  </div>
  <div class="brand-accent"></div>

  <div bind:this={mobilePanel} id="mobile-navigation" class="mobile-panel" hidden={!menuOpen}>
    <nav class="mobile-links" aria-label="Mobile navigation">
      {@render navigationLinks()}
    </nav>
    <div class="watermark" aria-hidden="true"><Logo width={430} alt="" /></div>
  </div>
</header>

<style>
  .navigation {
    position: sticky;
    top: 0;
    z-index: 20;
    background: var(--color-surface);
    color: var(--color-ink);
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
    display: flex;
    align-items: center;
    gap: var(--space-1);
  }

  .nav-link {
    position: relative;
    display: inline-flex;
    min-height: 44px;
    align-items: center;
    justify-content: center;
    padding: 0 14px 6px;
    border-radius: var(--radius-control);
    color: var(--color-ink);
    font-weight: 500;
    line-height: var(--line-height-tight);
    text-decoration: none;
    transition: color var(--motion-duration) var(--motion-easing),
      background-color var(--motion-duration) var(--motion-easing);
  }

  .nav-link:hover {
    color: var(--color-primary);
    background: var(--color-surface-ice);
  }
  .nav-link:active {
    color: var(--color-action-active);
    background: #c7eafa;
  }
  .nav-link.active { color: var(--color-primary); font-weight: 600; }
  .nav-link.active::after {
    position: absolute;
    bottom: 8px;
    left: 50%;
    width: 24px;
    height: 3px;
    border-radius: var(--radius-pill);
    background: var(--color-primary);
    content: '';
    transform: translateX(-50%);
  }

  .menu-toggle, .mobile-panel { display: none; }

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
    .desktop-links { display: none; }
    .menu-toggle {
      display: grid;
      width: 44px;
      height: 44px;
      place-items: center;
      padding: 0;
      border: 0;
      border-radius: var(--radius-control);
      background: transparent;
      cursor: pointer;
    }
    .menu-toggle:hover { background: var(--color-surface-ice); }
    .menu-toggle:active { background: #c7eafa; }
    .mobile-panel:not([hidden]) {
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
