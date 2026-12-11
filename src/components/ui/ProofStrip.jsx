/** Four facts under a hero, in one row. */
export default function ProofStrip({ items }) {
    return (
        <div data-header-theme="dark" className="border-t border-white/[0.08] bg-navy-950 text-white">
            <dl className="mx-auto grid max-w-[1400px] gap-x-8 gap-y-6 px-5 py-8 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
                {items.map(({ value, label }) => (
                    <div key={label} className="flex flex-col-reverse justify-end">
                        <dt className="mt-1 text-sm leading-6 text-mist">{label}</dt>
                        <dd className="text-lg font-semibold tracking-[-0.02em]">{value}</dd>
                    </div>
                ))}
            </dl>
        </div>
    );
}
