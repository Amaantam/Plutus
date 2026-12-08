'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Pagination, Autoplay, EffectFade } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';
import gsap from 'gsap';

import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/pagination';

interface BannerData {
    pre_title: string;
    title: { text: string }[];
    description: string;
    cta: {
        text: string;
        link: {
            title: string;
            url: string;
            target: string;
        };
    };
    image: {
        url: string;
        alt: string;
    };
}

interface Banner {
    slideData: BannerData[];
}

export default function HomeBanner({ slideData }: Banner) {
    const swiperRef = useRef<SwiperType | null>(null);

    const animateSlide = (activeSlide: HTMLElement) => {
        const imgWrap = activeSlide.querySelector('.image-wrap');
        const content = activeSlide.querySelector('.banner-details');

        if (imgWrap) {
            gsap.fromTo(
                imgWrap,
                {
                    y: 80,
                    opacity: 0,
                },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1.2,
                    ease: 'power3.out',
                    overwrite: true,
                }
            );
        }

        if (content) {
            gsap.fromTo(
                content,
                {
                    y: 40,
                    opacity: 0,
                },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    delay: 0.2,
                    ease: 'power3.out',
                    overwrite: true,
                }
            );
        }
    };

    const handleSwiperInit = (swiper: SwiperType) => {
        swiperRef.current = swiper;

        const activeSlide = swiper.slides[swiper.activeIndex] as HTMLElement;

        if (activeSlide) {
            animateSlide(activeSlide);
        }
    };

    const handleSlideChangeStart = (swiper: SwiperType) => {
        swiper.slides.forEach((slide) => {
            const imgWrap = slide.querySelector('.image-wrap');
            const content = slide.querySelector('.banner-details');

            if (imgWrap) {
                gsap.set(imgWrap, {
                    y: 80,
                    opacity: 0,
                });
            }

            if (content) {
                gsap.set(content, {
                    y: 40,
                    opacity: 0,
                });
            }
        });
    };

    const handleSlideChangeEnd = (swiper: SwiperType) => {
        const activeSlide = swiper.slides[swiper.activeIndex] as HTMLElement;

        if (activeSlide) {
            animateSlide(activeSlide);
        }
    };

    if (!slideData?.length) return null;

    return (
        <section>
            <div className="bs-banner typ-home">
                <Swiper
                    className="swiper"
                    modules={[Pagination, Autoplay, EffectFade]}
                    effect="fade"
                    fadeEffect={{
                        crossFade: true,
                    }}
                    slidesPerView={1}
                    spaceBetween={0}
                    loop={slideData.length > 1}
                    speed={1000}
                    autoplay={{
                        delay: 5000,
                        disableOnInteraction: false,
                    }}
                    pagination={{
                        el: '.bs-banner.typ-home .pagination',
                        clickable: true,
                        renderBullet: (index, className) => {
                            const num = index + 1;

                            return `
                                <span class="${className}">
                                    <em>${num < 10 ? `0${num}` : num}</em>
                                </span>
                            `;
                        },
                    }}
                    onSwiper={handleSwiperInit}
                    onSlideChangeTransitionStart={handleSlideChangeStart}
                    onSlideChangeTransitionEnd={handleSlideChangeEnd}
                >
                    {slideData.map((item, index) => (
                        <SwiperSlide className="swiper-slide" key={index}>
                            <div className="cm-container">
                                <div className="banner-details js-banner-content">
                                    <p className="pre-title">
                                        {item.pre_title}
                                    </p>

                                    <h1 className="title">
                                        {item.title.map((titleItem, titleIndex) => (
                                            <span key={titleIndex}>
                                                {titleItem.text}
                                            </span>
                                        ))}
                                    </h1>

                                    <p className="desc">
                                        {item.description}
                                    </p>

                                    {item.cta?.link?.url && (
                                        <Link
                                            href={item.cta.link.url}
                                            className="btn btn-border-white"
                                            target={item.cta.link.target || '_self'}
                                        >
                                            {item.cta.text}
                                        </Link>
                                    )}
                                </div>
                            </div>

                            {item.image?.url && (
                                <div className="image-wrap">
                                    <Image
                                        src={item.image.url}
                                        alt={item.image.alt || 'Home banner'}
                                        className="no-lazy"
                                        width={500}
                                        height={600}
                                        priority={index === 0}
                                    />
                                </div>
                            )}
                        </SwiperSlide>
                    ))}
                </Swiper>

                <div className="pagination"></div>

                <span className="span-background"></span>
                <span className="back-gradient"></span>
            </div>
        </section>
    );
}