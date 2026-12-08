/**
 * Layout checks that run inside the page, so they work on desktop and mobile browsers.
 */

/**
 * Returns layout problems on the current screen:
 * - the page is wider than the screen (horizontal scrolling)
 * - a visible control is cut off at the left or right edge
 * - two visible controls overlap each other
 */
export async function findLayoutProblems(): Promise<string[]> {
    return browser.execute(() => {
        const problems: string[] = [];
        const viewportWidth = document.documentElement.clientWidth;

        if (document.documentElement.scrollWidth > viewportWidth + 1) {
            problems.push(`page is ${document.documentElement.scrollWidth}px wide on a ${viewportWidth}px screen`);
        }

        const controls = [...document.querySelectorAll<HTMLElement>('[data-test]')].filter((el) => {
            if (el.closest('[aria-hidden="true"]')) return false; // closed side menu
            const style = getComputedStyle(el);
            const rect = el.getBoundingClientRect();
            const isControl = /^(BUTTON|INPUT|SELECT|A)$/.test(el.tagName);
            return isControl && style.visibility !== 'hidden' && style.display !== 'none' && rect.width > 0 && rect.height > 0;
        });

        const name = (el: HTMLElement) => el.getAttribute('data-test');
        const rects = controls.map((el) => ({ el, r: el.getBoundingClientRect() }));

        for (const { el, r } of rects) {
            if (r.left < -1 || r.right > viewportWidth + 1) problems.push(`"${name(el)}" is clipped at the screen edge`);
        }

        for (let i = 0; i < rects.length; i++) {
            for (let j = i + 1; j < rects.length; j++) {
                const a = rects[i];
                const b = rects[j];
                if (a.el.contains(b.el) || b.el.contains(a.el)) continue;
                const overlapX = Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left);
                const overlapY = Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top);
                if (overlapX > 1 && overlapY > 1) problems.push(`"${name(a.el)}" overlaps "${name(b.el)}"`);
            }
        }
        return problems;
    });
}

/** True when the element is fully inside the visible part of the screen (above the soft keyboard). */
export async function isInVisibleViewport(element: WebdriverIO.Element): Promise<boolean> {
    return browser.execute((el: HTMLElement) => {
        const rect = el.getBoundingClientRect();
        const vv = window.visualViewport;
        const top = vv ? vv.offsetTop : 0;
        const bottom = vv ? vv.offsetTop + vv.height : window.innerHeight;
        return rect.height > 0 && rect.top >= top - 1 && rect.bottom <= bottom + 1;
    }, element as unknown as HTMLElement);
}
