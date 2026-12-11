import InstallButton from './home/InstallButton';

const STEP_KEYS = ['shopify', 'ads', 'mode', 'expenses'];

const HowItWorks = ({ content, cta, note }) => (
    <section id="how-it-works" aria-labelledby="how-title" className="border-t border-white/[0.08] py-20 text-white sm:py-28">
        <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8">
            <div className="rise grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-14">
                <h2 id="how-title" className="text-[clamp(1.75rem,2.7vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.03em] lg:col-span-6">
                    {content?.title?.part1} {content?.title?.part2}
                </h2>
                <p className="text-pretty leading-7 text-mist lg:col-span-6">{content?.description}</p>
            </div>

            <ol className="rise-each mt-12 grid gap-x-6 sm:grid-cols-2 lg:grid-cols-4">
                {STEP_KEYS.map((key, index) => {
                    const step = content?.steps?.[key];
                    return (
                        <li key={key} className="border-t-2 border-flame py-6">
                            <p className="text-sm font-semibold tabular-nums text-signal">{index + 1}</p>
                            <h3 className="mt-3 text-lg font-semibold tracking-[-0.015em]">{step?.title}</h3>
                            <p className="mt-2 text-sm leading-6 text-mist">{step?.desc}</p>
                        </li>
                    );
                })}
            </ol>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
                <InstallButton location="setup">{cta}</InstallButton>
                <p className="text-sm leading-6 text-mist">{note}</p>
            </div>
        </div>
    </section>
);

export default HowItWorks;
