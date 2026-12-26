'use client';

import { EtheralShadow } from '@/components/ui/etheral-shadow';
import { useFinePointer, useIdleAfterLoad, useReducedMotion } from '@/hooks/useMotionPrefs';

export function EtheralShadowBg() {
    const finePointer = useFinePointer();
    const reducedMotion = useReducedMotion();
    const idle = useIdleAfterLoad();

    return (
        <div
            aria-hidden="true"
            style={{
                position: 'fixed',
                inset: 0,
                zIndex: 0,
                pointerEvents: 'none',
                overflow: 'hidden',
            }}
        >
            {/* The filter is drawn from the first paint on mouse devices (CSS drops it on touch screens);
                the slow colour drift only starts once the page has loaded. */}
            <EtheralShadow
                color="rgba(26, 16, 48, 1)"
                animation={{ scale: 60, speed: 40 }}
                play={finePointer && !reducedMotion && idle}
                noise={{ opacity: 0.6, scale: 1 }}
                sizing="fill"
            />
        </div>
    );
}
