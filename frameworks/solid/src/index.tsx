import { render } from '@solidjs/web';
import '@theoplayer/web-ui';
import './style.css';

declare module '@solidjs/web/jsx-runtime' {
  namespace JSX {
    interface IntrinsicElements {
      'theoplayer-default-ui': HTMLAttributes<HTMLElement> & {
        configuration: string;
        source: string;
      };
    }
  }
}

// Your OptiView Player license string. Without a license, the player only works on localhost.
const LICENSE = '';

const configuration = { libraryLocation: '/vendor/theoplayer/', license: LICENSE };
const source = {
  sources: [{ src: 'https://cdn.theoplayer.com/video/elephants-dream/playlist.m3u8', type: 'application/x-mpegurl' }]
};

function App() {
  return <main>
    <h1>OptiView Player — Solid</h1>
    <p>Elephants Dream, streamed with HLS.</p>
    <theoplayer-default-ui
      class="player"
      configuration={JSON.stringify(configuration)}
      source={JSON.stringify(source)}
    />
  </main>;
}

render(() => <App />, document.getElementById('root')!);
