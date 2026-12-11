import { Plus } from 'lucide-react';

const FAQ = ({ content }) => {
    const faqs = Object.values(content?.questions || {});

    return (
        <section id="faq" aria-labelledby="faq-title" className="border-t border-line py-20 sm:py-28">
            <div className="mx-auto grid w-full max-w-[1400px] gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
                <div className="rise lg:col-span-4">
                    <h2 id="faq-title" className="text-[clamp(1.75rem,2.7vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.03em]">{content?.title}</h2>
                    <p className="mt-4 text-pretty leading-7 text-ink-soft">{content?.subtitle}</p>
                </div>

                <div className="rise-each border-b border-line lg:col-span-8">
                    {faqs.map((faq, index) => (
                        <details key={faq.q} open={index === 0} className="faq-item group border-t border-line">
                            <summary className="flex min-h-16 cursor-pointer items-center justify-between gap-5 py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-950">
                                <h3 className="text-base font-semibold tracking-[-0.01em] sm:text-lg">{faq.q}</h3>
                                <Plus className="h-5 w-5 shrink-0 text-ink-soft transition-transform duration-200 group-open:rotate-45" aria-hidden="true" />
                            </summary>
                            <p className="max-w-[68ch] pb-6 pr-8 text-pretty leading-7 text-ink-soft">{faq.a}</p>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQ;
