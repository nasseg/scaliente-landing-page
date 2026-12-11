import ClipPlayer from './ClipPlayer';

/** The demo clip in the window of a page's opening. */
export default function HeroClip({ clip, player, lang }) {
    return <ClipPlayer name={clip.name} lang={lang} alt={clip.alt} labels={player} priority sizes="(min-width: 1180px) 1116px, 100vw" className="rounded-2xl border border-white/10" />;
}
