/** The question people type, and its answer in one short paragraph that stands on its own. */
export default function DirectAnswer({ question, answer }) {
    return (
        <section aria-labelledby="direct-answer" className="py-16 sm:py-24">
            <div className="mx-auto grid w-full max-w-[1400px] gap-6 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
                <h2 id="direct-answer" className="text-[clamp(1.5rem,2.2vw,2rem)] font-semibold leading-[1.15] tracking-[-0.025em] lg:col-span-5">{question}</h2>
                <p className="text-pretty text-lg leading-8 text-ink-soft lg:col-span-7 lg:text-xl lg:leading-9">{answer}</p>
            </div>
        </section>
    );
}
