
'use client';

import {
    useEffect,
    useLayoutEffect,
    useRef,
    type ReactNode,
} from 'react';

import { usePathname, useRouter } from 'next/navigation';
import gsap from 'gsap';

interface PageTransitionProps {
    children: ReactNode;
}

export default function PageTransition({ children }: PageTransitionProps) {
    const pathname = usePathname();
    const router = useRouter();

    const overlayRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLHeadingElement>(null);

    const isReady = useRef(false);
    const isNavigating = useRef(false);
    const previousPath = useRef(pathname);

    // Initial setup
    useLayoutEffect(() => {
        if (overlayRef.current) {
            gsap.set(overlayRef.current, {
                yPercent: 100,
                force3D: true,
            });
        }

        if (textRef.current) {
            gsap.set(textRef.current, {
                opacity: 0,
                scale: 0.9,
            });
        }

        isReady.current = true;

        return () => {
            if (overlayRef.current) {
                gsap.killTweensOf(overlayRef.current);
            }

            if (textRef.current) {
                gsap.killTweensOf(textRef.current);
            }

            isReady.current = false;
        };  
    }, []);

    // Intercept internal navigation clicks
    useEffect(() => {
        const handleClick = (event: MouseEvent) => {
            if (
                !isReady.current ||
                isNavigating.current ||
                event.defaultPrevented ||
                event.button !== 0 ||
                event.metaKey ||
                event.ctrlKey ||
                event.shiftKey ||
                event.altKey
            ) {
                return;
            }

            const target = event.target;

            if (!(target instanceof Element)) return;

            const link = target.closest<HTMLAnchorElement>(
                'a[data-page-transition]'
            );

            if (!link) return;

            const url = new URL(link.href);

            if (
                url.origin !== window.location.origin ||
                link.target === '_blank' ||
                link.hasAttribute('download') ||
                url.pathname === window.location.pathname
            ) {
                return;
            }

            event.preventDefault();

            isNavigating.current = true;

            gsap.killTweensOf(overlayRef.current);
            gsap.killTweensOf(textRef.current);

            const tl = gsap.timeline({
                onComplete: () => {
                    router.push(url.pathname + url.search + url.hash, {
                        scroll: false,
                    });
                },
            });

            tl.to(overlayRef.current, {
                yPercent: 0,
                duration: 0.8,
                ease: 'power3.inOut',
            }).to(
                textRef.current,
                {
                    opacity: 1,
                    scale: 1,
                    duration: 0.4,
                    ease: 'power2.out',
                },
                '-=0.4'
            );
        };

        document.addEventListener('click', handleClick, true);

        return () => {
            document.removeEventListener('click', handleClick, true);
        };
    }, [router]);

    // Handle route changes
    useLayoutEffect(() => {
        if (previousPath.current === pathname) return;

        previousPath.current = pathname;

        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;

        // Skip GSAP only for the glass-shatter form redirect.
        if (
            pathname === '/thank-you' &&
            sessionStorage.getItem('skip-page-transition') === 'true'
        ) {
            sessionStorage.removeItem('skip-page-transition');

            gsap.killTweensOf(overlayRef.current);
            gsap.killTweensOf(textRef.current);

            gsap.set(overlayRef.current, {
                yPercent: 100,
            });

            gsap.set(textRef.current, {
                opacity: 0,
                scale: 0.9,
            });

            isNavigating.current = false;

            return;
        }

        // Normal GSAP navigation
        if (!isNavigating.current) {
            gsap.set(overlayRef.current, {
                yPercent: 0,
            });

            gsap.set(textRef.current, {
                opacity: 1,
                scale: 1,
            });
        }

        gsap.killTweensOf(overlayRef.current);
        gsap.killTweensOf(textRef.current);

        const tl = gsap.timeline({
            onComplete: () => {
                gsap.set(overlayRef.current, {
                    yPercent: 100,
                });

                isNavigating.current = false;
            },
        });

        tl.to(textRef.current, {
            opacity: 0,
            scale: 0.9,
            duration: 0.3,
            ease: 'power2.in',
        }).to(overlayRef.current, {
            yPercent: -100,
            duration: 0.8,
            ease: 'power3.inOut',
        });
    }, [pathname]);

    return (
        <>
            {children}

            <div
                ref={overlayRef}
                className="page-transition-overlay"
                aria-hidden="true"
            >
                <svg
                    className="transition-svg-wave"
                    viewBox="0 0 1440 1200"
                    preserveAspectRatio="none"
                >
                    <defs>
                        <linearGradient
                            id="brand-gradient"
                            x1="0%"
                            y1="0%"
                            x2="100%"
                            y2="100%"
                        >
                            <stop offset="0%" stopColor="#2eba91" />
                            <stop offset="100%" stopColor="#4650a4" />
                        </linearGradient>
                    </defs>

                    <path
                        d="M0,150 C360,300 1080,0 1440,150 L1440,1050 C1080,1200 360,900 0,1050 Z"
                        fill="url(#brand-gradient)"
                    />
                </svg>

                <h1
                    ref={textRef}
                    className="absolute inset-0 flex items-center justify-center text-white font-serif tracking-widest text-4xl md:text-6xl uppercase pointer-events-none select-none z-10"
                >
                    Plutus
                </h1>
            </div>
        </>
    );
}
