import WaterRipple from '@/components/media/WaterRipple';
import InstallButton from './home/InstallButton';

const CTA = ({ content }) => (
    <section id="start" data-cta-final="" data-ripple-stage="" aria-labelledby="final-cta-title" className="relative isolate overflow-hidden bg-navy-950 py-24 text-white sm:py-36">
        <WaterRipple origin={[0.78, 0.5]} reach={2.4} className="-z-20" />
        {/* Keeps the words readable whatever fold of light passes behind them. */}
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950/75 to-navy-950/45 lg:bg-gradient-to-r lg:from-navy-950 lg:via-navy-950/55 lg:via-45% lg:to-transparent lg:to-65%" />
        <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8">
            <div className="rise max-w-3xl">
                <h2 id="final-cta-title" className="text-[clamp(2rem,3.6vw,3.25rem)] font-semibold leading-[1.06] tracking-[-0.035em]">{content?.title}</h2>
                <p className="mt-5 max-w-2xl text-pretty text-base leading-7 text-zinc-200 sm:text-lg sm:leading-8">{content?.subtitle}</p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
                    <InstallButton location="final_cta" className="shrink-0">{content?.button}</InstallButton>
                    <p className="text-sm leading-6 text-zinc-200">{content?.noCard}</p>
                </div>
            </div>
        </div>
    </section>
);

export default CTA;
