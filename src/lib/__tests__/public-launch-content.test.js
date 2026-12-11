/** The flag is read when the module loads, so each case loads it afresh. */
function loadResolver(flag) {
    jest.resetModules();
    if (flag === undefined) delete process.env.NEXT_PUBLIC_INBOX_PUBLIC;
    else process.env.NEXT_PUBLIC_INBOX_PUBLIC = flag;
    return require('@/lib/public-launch-content').resolvePublicLaunchContent;
}

describe('public launch content overlays', () => {
    test('deep-merges partial array entries instead of replacing the full nested array', () => {
        const content = {
            faq: {
                items: [
                    { question: 'Question 1', answer: 'Base answer 1' },
                    { question: 'Question 2', answer: 'Base answer 2' },
                ],
            },
            publicLaunch: {
                faq: {
                    items: [
                        {},
                        { answer: 'Launch answer 2' },
                    ],
                },
            },
        };

        expect(loadResolver('true')(content)).toEqual({
            faq: {
                items: [
                    { question: 'Question 1', answer: 'Base answer 1' },
                    { question: 'Question 2', answer: 'Launch answer 2' },
                ],
            },
        });
    });

    test('shows the launch copy by default and the closed-beta copy when the flag is off', () => {
        const content = { beta: 'Closed beta', publicLaunch: { beta: null } };
        expect(loadResolver(undefined)(content)).toEqual({ beta: null });
        expect(loadResolver('false')(content)).toEqual({ beta: 'Closed beta' });
    });
});
