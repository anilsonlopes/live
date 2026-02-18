<script lang="ts" setup>
const channel = "quilamcz";
const src = ref("");
const showPlayer = ref(false);

onMounted(() => {
  const parent = window.location.hostname || "localhost";
  src.value = `https://player.twitch.tv/?channel=${channel}&parent=${encodeURIComponent(parent)}&autoplay=true`;

  setTimeout(() => {
    showPlayer.value = true;
  }, 5000);
});
</script>

<template>
  <main class="page">
    <section :class="['splash', { 'splash--hidden': showPlayer }]" aria-label="Tela de abertura">
      <h1 class="brand">quila</h1>
    </section>

    <iframe
      :src="src"
      :class="['player', { 'player--ready': showPlayer }]"
      title="Twitch Player"
      allow="autoplay; fullscreen; picture-in-picture"
      frameborder="0"
      allowfullscreen
    >
      <p>
        Seu navegador não suporta iframes. Visite <a href="https://www.twitch.tv/quilamcz" target="_blank" rel="noopener noreferrer">nosso canal
          no Twitch</a>.
      </p>
    </iframe>
  </main>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.page {
  min-height: 100vh;
  width: 100%;
  display: grid;
  place-items: center;
  background: #000;
}

.splash {
  width: 100%;
  height: 100vh;
  display: grid;
  place-items: center;
}

.brand {
  color: #fff;
  font-size: clamp(2rem, 6vw, 4rem);
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: lowercase;
  opacity: 0;
  transform: translateY(10px) scale(0.98);
  animation: brand-enter 2s cubic-bezier(0.2, 0.7, 0, 1) 120ms forwards;
}

iframe {
  width: 100%;
  height: 100vh;
  display: block;
}

.player {
  opacity: 0;
  pointer-events: none;
  transition: opacity 420ms cubic-bezier(0.22, 1, 0.36, 1);
  will-change: opacity;
}

.player--ready {
  opacity: 1;
  pointer-events: auto;
}

.splash {
  position: fixed;
  inset: 0;
  z-index: 1;
  transition: opacity 320ms ease;
  will-change: opacity;
}

.splash--hidden {
  opacity: 0;
  pointer-events: none;
}

.splash--hidden .brand {
  opacity: 0;
  transform: translateY(-6px) scale(0.985);
  transition: opacity 220ms ease, transform 300ms ease;
}

@keyframes brand-enter {
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}
</style>