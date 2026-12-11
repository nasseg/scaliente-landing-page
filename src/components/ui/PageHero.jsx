import ClipPlayer from '@/components/media/ClipPlayer';
import WaterRipple from '@/components/media/WaterRipple';
import InstallButton from '@/components/home/InstallButton';

/**
 * Opening of every page but the home page: words on the left, rings on the right, around the demo clip
 * when there is one (`clip`: { name, alt, labels }). `action` ({ label, note, location }) is the install
 * button; `before` and `children` hold what a page adds above the title and under the text.
 */
export default function PageHero({ title, subtitle, description, eyebrow, clip, action, lang, before, children }) {
    return (
        <>
            <section data-header-theme="dark" data-ripple-stage="" className="relative isolate overflow-hidden bg-navy-950 text-white">
                <WaterRipple origin={[0.86, 0.5]} reach={clip ? 1.7 : 1.4} force={clip ? 1 : 0.85} className={clip ? '' : 'water-under-text'} />
                <div className={`mx-auto grid max-w-[1400px] items-center gap-10 px-5 pb-14 pt-24 sm:px-8 sm:pb-20 sm:pt-32 lg:gap-14 ${clip ? 'lg:grid-cols-[minmax(0,30rem)_minmax(0,1fr)]' : 'lg:min-h-[26rem] lg:grid-cols-[minmax(0,44rem)]'}`}>
                    <div className="home-enter relative z-10">
                        {before}
                        {eyebrow && <p className="mb-4 text-sm font-medium text-signal">{eyebrow}</p>}
                        <h1 className="text-[clamp(2.125rem,3.8vw,3.5rem)] font-semibold leading-[1.06] tracking-[-0.035em]">{title}</h1>
                        {subtitle && <p className="mt-5 max-w-xl text-pretty text-base leading-7 text-mist sm:text-lg sm:leading-8">{subtitle}</p>}
                        {description && <p className="mt-3 max-w-xl text-sm leading-6 text-mist">{description}</p>}
                        {action && (
                            <>
                                <InstallButton location={action.location} className="mt-7 w-full sm:w-auto">{action.label}</InstallButton>
                                <p className="mt-3 text-sm leading-6 text-mist">{action.note}</p>
                            </>
                        )}
                        {children}
                    </div>
                    {clip && (
                        <div className="home-enter-late min-w-0">
                            <ClipPlayer name={clip.name} lang={lang} alt={clip.alt} labels={clip.labels} priority sizes="(min-width: 1024px) 60vw, 100vw" className="rounded-2xl border border-white/10" />
                        </div>
                    )}
                </div>
            </section>
            <div data-hero-end="" />
        </>
    );
}
