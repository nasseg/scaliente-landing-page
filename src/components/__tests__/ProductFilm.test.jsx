import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { render, screen, fireEvent } from '@testing-library/react';
import ProductFilm from '../ProductFilm';

const content = { title: 'Titre', play: 'Voir le film', posterAlt: 'Affiche' };

describe('ProductFilm', () => {
    it('loads the video only once the visitor asks for it', () => {
        const { container } = render(<ProductFilm content={content} lang="fr" />);
        expect(container.querySelector('video')).toBeNull();
        fireEvent.click(screen.getByRole('button', { name: /Voir le film/ }));
        expect(container.querySelector('video').getAttribute('src')).toBe('/film/scaliente-fr.mp4');
    });

    it.each(['fr', 'en', 'de'])('has its film and poster in %s', (lang) => {
        for (const ext of ['mp4', 'jpg']) {
            expect(existsSync(join(process.cwd(), 'public/film', `scaliente-${lang}.${ext}`))).toBe(true);
        }
    });
});
