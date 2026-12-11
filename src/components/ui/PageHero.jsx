import DotRings from '@/components/media/DotRings';
import InstallButton from '@/components/home/InstallButton';

/**
 * Opening of every page: the promise centred over the field of dots, then the product's window.
 * `action` ({ label, note, location }) is the install button. `before` goes above the title, `children`
 * under the text, `media` in the window's place. `backdrop` is `rings`, the dots lit by rings behind
 * the title, or `film`, a still field over the whole opening for a film that brings its own beat.
 * `continued` is for an opening followed by more of the same ground (the home's integrations): it
 * leaves no room for a sheet and less air under the media.
 */
export default function PageHero({ title, subtitle, description, action, before, children, media, backdrop = 'rings', continued = false }) {
    return (
        <section data-header-theme="dark" className={`hero-light relative isolate overflow-x-clip bg-navy-950 text-white ${continued ? '' : 'pb-[var(--sheet-radius)]'}`}>
            {backdrop === 'film' && <div aria-hidden="true" className="hero-dots pointer-events-none absolute inset-0 -z-10" />}
            {/* Above the film's waves, which reach up past the frame. */}
            <div className="relative isolate z-10">
                {backdrop === 'rings' && <DotRings />}
                <div className="home-enter mx-auto flex max-w-[1400px] flex-col items-center px-5 pb-10 pt-24 text-center sm:px-8 sm:pb-12 sm:pt-28">
                    {before}
                    <h1 className="max-w-[22ch] text-[clamp(2.125rem,4.5vw,3.75rem)] font-semibold leading-[1.06] tracking-[-0.035em] has-[span]:max-w-none">{title}</h1>
                    {subtitle && <p className="mt-5 max-w-2xl text-pretty text-base leading-7 text-mist sm:text-lg sm:leading-8">{subtitle}</p>}
                    {description && <p className="mt-3 max-w-xl text-pretty text-sm leading-6 text-mist">{description}</p>}
                    {action && (
                        <>
                            <InstallButton location={action.location} className="mt-7 max-sm:w-full">{action.label}</InstallButton>
                            {action.note && <p className="mt-3 text-sm leading-6 text-mist">{action.note}</p>}
                        </>
                    )}
                    {children}
                </div>
            </div>
            {media && <div className={`home-enter-late mx-auto max-w-[1180px] px-5 sm:px-8 ${continued ? 'pb-8 sm:pb-12' : 'pb-14 sm:pb-20'}`}>{media}</div>}
            <div data-hero-end="" />
        </section>
    );
}
