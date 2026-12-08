'use client';

import type { ReactNode } from 'react';
import { ReactLenis } from 'lenis/react';

interface LenisProviderProps {
    children: ReactNode;
}

export default function LenisProvider({
    children,
}: LenisProviderProps) {
    return (
        <ReactLenis
            root
            options={{
                duration: 1.2,
                smoothWheel: true,
                lerp: 0.1,
                wheelMultiplier: 1,
                touchMultiplier: 2,
                infinite: false,
            }}
        >
            {children}
        </ReactLenis>
    );
}