import ClipPlayer from '@/components/media/ClipPlayer';
import FilmButton from '@/components/media/FilmButton';
import WaterRipple from '@/components/media/WaterRipple';
import LogoMarquee from '@/components/LogoMarquee';
import InstallButton from './InstallButton';

/** The last word carries the logo's stroke. */
function Signed({ text = '' }) {
    const cut = text.lastIndexOf(' ') + 1;
    return <>{text.slice(0, cut)}<span className="signature">{text.slice(cut)}</span></>;
}

export default function HomeHero({ content, player, integrations, lang }) {
    return (
        <section data-ripple-stage="" className="relative isolate overflow-hidden text-white">
            <WaterRipple follow reach={2.1} />
            <div className="mx-auto grid w-full max-w-[1400px] gap-6 px-5 pb-10 pt-[5.25rem] sm:gap-8 sm:px-8 sm:pt-24 lg:min-h-[calc(100svh-4.75rem)] lg:grid-cols-[minmax(0,27.5rem)_minmax(0,1fr)] lg:items-center lg:gap-14 lg:pb-10 lg:pt-24">
                <div className="home-enter relative z-10">
                    <h1 className="text-[clamp(2.125rem,3.5vw,3.25rem)] font-semibold leading-[1.06] tracking-[-0.035em]">
                        <span className="block text-mist">{content?.title}</span>
                        <span className="block"><Signed text={content?.subtitle} /></span>
                    </h1>
                    <p className="mt-4 max-w-[30rem] text-pretty text-[0.9375rem] leading-6 text-mist sm:mt-5 sm:text-lg sm:leading-8">{content?.description}</p>
                    <InstallButton location="hero" className="mt-5 w-full sm:mt-7 sm:w-auto">{content?.ctaStart}</InstallButton>
                    <p className="mt-3 text-sm leading-6 text-mist">{content?.microText}</p>
                </div>

                <div className="home-enter-late relative min-w-0">
                    <ClipPlayer
                        name="usage"
                        phoneName="usage-carre"
                        lang={lang}
                        alt={content?.clipAlt}
                        labels={player}
                        width={1600}
                        height={900}
                        priority
                        sizes="(min-width: 1024px) 62vw, 100vw"
                        melt
                    />
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
                        <FilmButton lang={lang} label={content?.filmOpen} title={player?.filmTitle} closeLabel={player?.close} />
                        <p className="text-xs text-mist">{content?.demoNote}</p>
                    </div>
                </div>
            </div>
            <LogoMarquee label={content?.integrationsLabel} />
        </section>
    );
}
