import ClipPlayer from '@/components/media/ClipPlayer';
import FilmButton from '@/components/media/FilmButton';
import LogoMarquee from '@/components/LogoMarquee';
import InstallButton from './InstallButton';

export default function HomeHero({ content, player, integrations, lang }) {
    return (
        <section className="text-white">
            <div className="mx-auto grid w-full max-w-[1400px] gap-6 px-5 pb-10 pt-[5.25rem] sm:gap-8 sm:px-8 sm:pt-24 lg:min-h-[calc(100svh-4.75rem)] lg:grid-cols-[minmax(0,27.5rem)_minmax(0,1fr)] lg:items-center lg:gap-14 lg:pb-10 lg:pt-24">
                <div className="home-enter">
                    <h1 className="text-[clamp(2.125rem,3.5vw,3.25rem)] font-semibold leading-[1.06] tracking-[-0.035em]">
                        <span className="block text-mist">{content?.title}</span>
                        <span className="block">{content?.subtitle}</span>
                    </h1>
                    <p className="mt-4 max-w-[30rem] text-pretty text-base leading-7 text-mist sm:mt-5 sm:text-lg sm:leading-8">{content?.description}</p>
                    <InstallButton location="hero" className="mt-5 w-full sm:mt-7 sm:w-auto">{content?.ctaStart}</InstallButton>
                    <p className="mt-3 text-sm leading-6 text-mist">{content?.microText}</p>
                </div>

                <div className="home-enter-late min-w-0">
                    <ClipPlayer
                        name="hero"
                        lang={lang}
                        alt={content?.clipAlt}
                        labels={player}
                        width={1600}
                        height={900}
                        priority
                        sizes="(min-width: 1024px) 62vw, 100vw"
                        className="rounded-2xl border border-white/10"
                    />
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
                        <FilmButton lang={lang} label={content?.filmOpen} title={player?.filmTitle} closeLabel={player?.close} />
                        <p className="text-xs text-haze">{content?.demoNote}</p>
                    </div>
                </div>
            </div>
            <LogoMarquee label={content?.integrationsLabel} />
        </section>
    );
}
