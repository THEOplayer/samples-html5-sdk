<script lang="ts">
  import { onMount } from 'svelte';
  import '../style.css';

  // Your OptiView Player license string. Without a license, the player only works on localhost.
  const LICENSE = '';

  const configuration = { libraryLocation: '/vendor/theoplayer/', license: LICENSE };
  const source = {
    sources: [{ src: 'https://cdn.theoplayer.com/video/elephants-dream/playlist.m3u8', type: 'application/x-mpegurl' }]
  };
  let error = $state('');

  onMount(() => {
    let disposed = false;
    void import('@theoplayer/web-ui').catch(() => {
      if (!disposed) error = 'Unable to load the player.';
    });
    return () => { disposed = true; };
  });
</script>

<svelte:head><title>OptiView Player — SvelteKit</title></svelte:head>
<main>
  <h1>OptiView Player — SvelteKit</h1>
  <p>Elephants Dream, streamed with HLS.</p>
  <theoplayer-default-ui
    class="player"
    configuration={JSON.stringify(configuration)}
    source={JSON.stringify(source)}
  ></theoplayer-default-ui>
  {#if error}<p class="error" role="alert">{error}</p>{/if}
</main>
