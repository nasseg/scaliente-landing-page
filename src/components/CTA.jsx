import DotRings from '@/components/media/DotRings';
import InstallButton from './home/InstallButton';

/** The closing call, the same on every page. `action` replaces the install button. */
export default function CTA({ content, action }) {
    return (
        <section id="start" data-cta-final="" aria-labelledby="final-cta-title" className="relative isolate overflow-hidden border-t border-white/[0.08] bg-navy-950 text-white">
            <DotRings />
            <div className="rise mx-auto flex max-w-[1400px] flex-col items-center px-5 py-24 text-center sm:px-8 sm:py-36">
                <h2 id="final-cta-title" className="max-w-3xl text-[clamp(2rem,3.8vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.035em]">{content?.title}</h2>
                <p className="mt-5 max-w-2xl text-pretty text-base leading-7 text-mist sm:text-lg sm:leading-8">{content?.subtitle}</p>
                <div className="mt-8 max-sm:w-full">
                    {action || <InstallButton location="final_cta" className="max-sm:w-full">{content?.button}</InstallButton>}
                </div>
                <p className="mt-3 text-sm leading-6 text-mist">{content?.noCard}</p>
            </div>
        </section>
    );
}
