import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Pricing from '@/components/Pricing';

const plan = (name) => ({
    name,
    desc: `${name} plan`,
    cta: `Choose ${name}`,
    features: {
        orders: `${name} orders`, shop: 'Shop', shops: 'Shops', history: 'History',
        adPlatform: '1 ad platform', adPlatforms: '5 ad platforms', export: 'Export',
        comparison: 'Comparison', multiShop: 'Multi-shop', priority: 'Priority',
        collaborators: 'Collaborators',
    },
});

const content = {
    header: { title: { main: 'Pay for', highlight: 'your volume' }, quote: 'Five public plans.' },
    toggle: { monthly: 'Monthly', annual: 'Annual', discount: '-20%' },
    billingLabel: 'Billing',
    plans: {
        discovery: plan('Discovery'), lite: plan('Lite'), starter: plan('Starter'),
        growth: plan('Growth'), scale: plan('Scale'),
    },
    trial: '7-day trial',
    paidNote: 'Every paid plan includes the AI connection.',
    antiObjection: { title: 'Start with Discovery', description: 'Upgrade from the app.' },
};

const common = { free: 'Free', month: 'month', billed: 'Billed', year: 'year', noCard: 'No card' };

const card = (name) => screen.getByRole('heading', { level: 3, name }).closest('article');
const price = (name) => card(name).querySelector('[data-price]').textContent;

test('shows the five plans at once, each with its order volume and its own action', () => {
    render(<Pricing content={content} common={common} lang="en" />);

    ['Discovery', 'Lite', 'Starter', 'Growth', 'Scale'].forEach((name) => {
        const article = card(name);
        expect(within(article).getByText(`${name} orders`)).toBeInTheDocument();
        const action = within(article).getByRole('link', { name: `Choose ${name}` });
        expect(action).toHaveAttribute('href', 'https://apps.shopify.com/scaliente');
        expect(action).toHaveAttribute('data-analytics-plan', name.toLowerCase());
    });
    expect(within(card('Discovery')).getByText('€0')).toBeInTheDocument();
    expect(within(card('Discovery')).getByText('No card')).toBeInTheDocument();
});

test('annual billing is shown first, as the monthly equivalent with the yearly amount', () => {
    render(<Pricing content={content} common={common} lang="en" />);

    expect(screen.getByRole('button', { name: /Annual/ })).toHaveAttribute('aria-pressed', 'true');
    expect([price('Lite'), price('Starter'), price('Growth'), price('Scale')]).toEqual(['€31', '€71', '€119', '€199']);
    expect(within(card('Starter')).getByText('Billed €854/year')).toBeInTheDocument();
    expect(within(card('Starter')).getByRole('link')).toHaveAttribute('data-analytics-billing', 'annual');
});

test('monthly billing shows the list prices of the app', async () => {
    const user = userEvent.setup();
    render(<Pricing content={content} common={common} lang="fr" />);

    await user.click(screen.getByRole('button', { name: 'Monthly' }));
    expect([price('Lite'), price('Starter'), price('Growth'), price('Scale')]).toEqual(['39 €', '89 €', '149 €', '249 €']);
    expect(within(card('Starter')).queryByText(/Billed/)).not.toBeInTheDocument();
    expect(within(card('Starter')).getByRole('link')).toHaveAttribute('data-analytics-billing', 'monthly');
});

test('Lite does not list period comparison, which the app does not include in that plan', () => {
    render(<Pricing content={content} common={common} lang="en" />);
    expect(within(card('Lite')).queryByText('Comparison')).not.toBeInTheDocument();
    expect(within(card('Starter')).getByText('Comparison')).toBeInTheDocument();
});
