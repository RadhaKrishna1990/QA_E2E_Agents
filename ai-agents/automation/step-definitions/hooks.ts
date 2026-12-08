import { After, Before } from '@wdio/cucumber-framework';
import { ctx, resetContext } from '../support/context.ts';
import { resetAppState } from '../support/journeys.ts';
import { rotate, setNetwork } from '../support/mobile.ts';

/** Every scenario starts logged out with an empty cart (one browser session is shared per feature file). */
Before(async () => {
    resetContext();
    await resetAppState();
});

/** Undo device changes so the next scenario starts in portrait with network on. */
After(async () => {
    if (ctx.networkChanged) await setNetwork(true);
    if (ctx.orientationChanged) await rotate('PORTRAIT');
});
