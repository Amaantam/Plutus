
'use client';

import { motion } from 'motion/react';
import type { ReactNode } from 'react';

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
                        whileInView: visible,
                        viewport: { once: true, amount: 0.3 },
                    }
                    : {
                        animate: isActive ? visible : hidden,
                    }
            )}
            transition={{
                duration: 0.6,
                delay: delay / 1000,
                ease: 'easeOut',
            }}
            className={className}
        >
            {children}
        </motion.div>
    );
}
