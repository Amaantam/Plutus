'use client';

import { RevealAnimation } from '@/lib/RevealAnimation';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { useLenis } from 'lenis/react';

import type { PortfolioPost } from '@/lib/wordpress';

interface PortfolioListingProps {
    posts: PortfolioPost[];
}

export default function Post({ posts }: PortfolioListingProps) {
    const [visiblePost, setVisiblePost] = useState(5);
    const [loading, setLoading] = useState(false);

    const lenis = useLenis();

    const firstNewPostRef = useRef<HTMLDivElement>(null);
    const previousVisiblePost = useRef(5);

    const handleLoadMore = () => {
        if (loading || visiblePost >= posts.length) return;

        previousVisiblePost.current = visiblePost;

        setLoading(true);

        setVisiblePost((prev) => Math.min(prev + 5, posts.length));
    };

    useEffect(() => {
        if (visiblePost > previousVisiblePost.current) {
            requestAnimationFrame(() => {
                if (firstNewPostRef.current) {
                    lenis?.scrollTo(firstNewPostRef.current, {
                        offset: -100,
                        duration: 1.2,
                    });
                }

                setLoading(false);
            });
        }
    }, [visiblePost, lenis]);

    const displayedPosts = posts.slice(0, visiblePost);

    return (
        <section>
            <div className="bs-section typ-portfolio-listing">
                <div className="cm-container">
                    <div className="portfolio-grid">
                        {displayedPosts.map((post, index) => {
                            const image =
                                post._embedded?.['wp:featuredmedia']?.[0]?.source_url;

                            const isNewPost =
                                index === previousVisiblePost.current;

                            return (
                                <div
                                    key={post.id}
                                    ref={isNewPost ? firstNewPostRef : null}
                                    className="portfolio-card"
                                >
                                    <RevealAnimation
                                        data-aos-delay={((index % 5) * 50) + 100}
                                    >
                                        <div>
                                            <Link
                                                href={`/portfolio/${post.slug}`}
                                                className="link"
                                            />

                                            <div className="card-inner">
                                                {image && (
                                                    <div className="logo-wrap">
                                                        <Image
                                                            src={image}
                                                            alt={post.title.rendered}
                                                            width={300}
                                                            height={300}
                                                            loading="lazy"
                                                        />
                                                    </div>
                                                )}

                                                <h3 className="card-title">
                                                    {post.title.rendered}
                                                </h3>

                                                {post.excerpt.rendered && (
                                                    <div
                                                        className="card-desc"
                                                        dangerouslySetInnerHTML={{
                                                            __html: post.excerpt.rendered,
                                                        }}
                                                    />
                                                )}

                                                <Link
                                                    href={`/portfolio/${post.slug}`}
                                                    className="btn"
                                                >
                                                    Read More &gt;
                                                </Link>
                                            </div>
                                        </div>
                                    </RevealAnimation>
                                </div>
                            );
                        })}
                    </div>

                    {visiblePost < posts.length && (
                        <div className="load-more-wrap">
                            <button
                                type="button"
                                className="btn btn-solid"
                                onClick={handleLoadMore}
                                disabled={loading}
                            >
                                {loading ? 'Loading...' : 'Load More'}
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}