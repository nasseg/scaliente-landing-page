import ClipPlayer from '@/components/media/ClipPlayer';
import FilmButton from '@/components/media/FilmButton';
import PageHero from '@/components/ui/PageHero';
import LogoMarquee from '@/components/LogoMarquee';

/** The last word carries the logo's stroke. */
function Signed({ text = '' }) {
    const cut = text.lastIndexOf(' ') + 1;
    return <>{text.slice(0, cut)}<span className="signature">{text.slice(cut)}</span></>;
}

export default function HomeHero({ content, player, lang }) {
    return (
        <>
            <PageHero
                title={(
                    <>
                        <span className="block text-mist">{content?.title} </span>
                        <span className="block"><Signed text={content?.subtitle} /></span>
                    </>
                )}
                subtitle={content?.description}
                action={{ label: content?.ctaStart, note: content?.microText, location: 'hero' }}
                media={(
                    <>
                        <ClipPlayer
                            name="usage"
                            phoneName="usage-carre"
                            lang={lang}
                            alt={content?.clipAlt}
                            labels={player}
                            width={1600}
                            height={900}
                            priority
                            sizes="(min-width: 1180px) 1116px, 100vw"
                            className="rounded-2xl border border-white/10"
                        />
                        <div className="mt-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
                            <FilmButton lang={lang} label={content?.filmOpen} title={player?.filmTitle} closeLabel={player?.close} />
                            <p className="text-xs text-mist">{content?.demoNote}</p>
                        </div>
                    </>
                )}
            />
            <div className="text-white"><LogoMarquee label={content?.integrationsLabel} /></div>
        </>
    );
}
