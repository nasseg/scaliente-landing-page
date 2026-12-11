import InstallButton from './home/InstallButton';

const CTA = ({ content }) => (
    <section id="start" data-cta-final="" aria-labelledby="final-cta-title" className="py-20 text-white sm:py-28">
        <div className="mx-auto grid w-full max-w-[1240px] gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:items-end lg:gap-14">
            <div className="lg:col-span-8">
                <h2 id="final-cta-title" className="text-[clamp(2rem,3.6vw,3.25rem)] font-semibold leading-[1.06] tracking-[-0.035em]">{content?.title}</h2>
                <p className="mt-5 max-w-2xl text-pretty text-base leading-7 text-mist sm:text-lg sm:leading-8">{content?.subtitle}</p>
            </div>
            <div className="lg:col-span-4">
                <InstallButton location="final_cta" className="w-full sm:w-auto">{content?.button}</InstallButton>
                <p className="mt-3 text-sm leading-6 text-mist">{content?.noCard}</p>
                <p className="mt-1 text-sm text-haze">{content?.socialProof}</p>
            </div>
        </div>
    </section>
);

export default CTA;
