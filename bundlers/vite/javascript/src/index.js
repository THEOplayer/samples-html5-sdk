import '@theoplayer/web-ui';
import { LICENSE } from '../../../util/constants';

const configuration = {
    license: LICENSE,
    libraryLocation: `${import.meta.env.BASE_URL}vendor/theoplayer/`
};

const ui = document.querySelector('theoplayer-default-ui');
ui.configuration = configuration;
ui.source = {
    sources: {
        src: 'https://cdn.theoplayer.com/video/elephants-dream/playlist.m3u8',
        type: 'application/x-mpegurl'
    }
};
