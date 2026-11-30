
'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import { RevealAnimation } from '@/lib/RevealAnimation';

interface BannerData {
    pre_title: string;
    title: {
        text: string;
    }[];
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
    slides: BannerData[];
}

export default function HomeBanner({ slides }: Banner) {
    const [activeSlide, setActiveSlide] = useState(0);

    return (
        <section>
            <div className="bs-banner typ-home">
                <Swiper
                    className="swiper"
                    wrapperClass="swiper-wrapper"
                    modules={[Pagination]}
                    spaceBetween={16}   
                    slidesPerView={1}
                    onSlideChange={(swiper) => {
                        setActiveSlide(swiper.realIndex);
                    }}
                    pagination={{
                        el: '.pagination',
                        clickable: true,
                    }}
                >
                    {slides.map((item, index) => {
                        const isActive = index === activeSlide;

                        return (
                            <SwiperSlide className="swiper-slide" key={index} >
                                <div className="cm-container">
                                    <div className="banner-details js-banner-content">

                                        <RevealAnimation delay={100} isActive={isActive} type='fade-up'>
                                            <p className="pre-title">
                                                {item.pre_title}
                                            </p>
                                        </RevealAnimation>

                                        <RevealAnimation delay={200} isActive={isActive} type='fade-up'>
                                            <h1 className="title">
                                                {item.title.map((cardItem, titleIndex) => (
                                                    <span key={titleIndex}>
                                                        {cardItem.text}
                                                    </span>
                                                ))}
                                            </h1>
                                        </RevealAnimation>

                                        <RevealAnimation delay={300} isActive={isActive} type='fade-in'>
                                            <p className="desc">
                                                {item.description}
                                            </p>
                                        </RevealAnimation>

                                        <RevealAnimation delay={400} isActive={isActive} type='fade-up'>
                                            {item.cta?.link?.url && (
                                                <Link
                                                    href={item.cta.link.url}
                                                    className="btn btn-border-white"
                                                    target={item.cta.link.target || '_self'}
                                                >
                                                    {item.cta.text}
                                                </Link>
                                            )}
                                        </RevealAnimation>

                                    </div>
                                </div>

                                {item.image?.url && (
                                    <RevealAnimation delay={300} isActive={isActive} type='fade-in'>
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
                                    </RevealAnimation>
                                )}
                            </SwiperSlide>
                        );
                    })}

                    <div className="pagination"></div>
                </Swiper>

                <span className="span-background"></span>
                <span className="back-gradient"></span>
            </div>
        </section>
    );
}
