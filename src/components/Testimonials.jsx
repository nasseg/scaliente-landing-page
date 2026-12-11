import { Star } from 'lucide-react';
import { ratingLine } from '@/lib/rating';

// Stars as published with each review.
const RATINGS = [5, 4, 5];

const Testimonials = ({ content, founderStory, lang }) => {
    const reviews = content?.reviews || [];
    const founder = founderStory?.founderStory;

    return (
        <section id="testimonials" aria-labelledby="testimonials-title" className="py-20 sm:py-28">
            <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8">
                <h2 id="testimonials-title" className="rise text-[clamp(1.75rem,2.7vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.03em]">
                    {content?.title?.main} {content?.title?.highlight}
                </h2>
                <p className="mt-4 max-w-2xl text-pretty leading-7 text-ink-soft">{content?.subtitle}</p>

                <ul className="rise-each mt-12 grid gap-5 lg:grid-cols-3">
                    {reviews.map((review, index) => (
                        <li key={review.author} className="flex flex-col rounded-2xl border border-line bg-white p-6 sm:p-7">
                            <span className="flex gap-0.5 text-flame" aria-hidden="true">
                                {Array.from({ length: RATINGS[index] ?? 5 }, (_, star) => (
                                    <Star key={star} className="h-3.5 w-3.5 fill-current" />
                                ))}
                            </span>
                            <blockquote className="mt-4 text-pretty text-[0.9375rem] leading-7 text-ink">“{review.text}”</blockquote>
                            <p className="mt-auto pt-6 text-sm">
                                <span className="font-semibold">{review.author}</span>
                                <span className="text-ink-soft"> · {review.role}</span>
                            </p>
                        </li>
                    ))}
                </ul>

                {founder?.quote && (
                    <figure className="mt-5 rounded-2xl border border-line p-6 sm:p-7 lg:grid lg:grid-cols-12 lg:gap-14">
                        <figcaption className="text-sm lg:col-span-3">
                            <span className="block font-semibold">{founder.author}</span>
                            <span className="text-ink-soft">{founder.role}</span>
                        </figcaption>
                        <blockquote className="mt-3 text-pretty leading-7 text-ink-soft lg:col-span-9 lg:mt-0">{founder.quote}</blockquote>
                    </figure>
                )}

                {content?.rating && <p className="mt-6 text-sm text-ink-soft">{ratingLine(content.rating, lang)}</p>}
            </div>
        </section>
    );
};

export default Testimonials;
