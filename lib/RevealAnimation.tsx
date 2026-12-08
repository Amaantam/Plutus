'use client';

import { motion } from 'motion/react';
import { useEffect, useState, type ReactNode } from 'react';

interface RevealProps {
    children: ReactNode;
    delay?: number;
    isActive?: boolean;
    type?: 'fade-up' | 'fade-in';
    className?: string;
}

export function RevealAnimation({
    children,
    delay = 0,
    isActive,
    type = 'fade-up',
    className,
}: RevealProps) {

    const [pageReady, setPageReady] = useState(false);

    useEffect(() => {
        const timer = window.setTimeout(() => {
            setPageReady(true);
        }, 950);

        return () => window.clearTimeout(timer);
    }, []);

    const hidden = type === 'fade-up'
        ? { opacity: 0, y: 24 }
        : { opacity: 0, y: 0 };

    const visible = { opacity: 1, y: 0 };

    return (
        <motion.div
            initial={hidden}
            {...(
                isActive === undefined
                    ? {
                        animate: pageReady ? visible : hidden,
                    }
                    : {
                        animate: pageReady && isActive ? visible : hidden,
                    }
            )}
            transition={{
                duration: 0.8,
                delay: delay / 1000,
                ease: [0.22, 1, 0.36, 1],
            }}
            className={className}
        >
            {children}
        </motion.div>
    );
}