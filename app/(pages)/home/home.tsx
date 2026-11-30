
import { getMediaById, getPageBySlug } from "@/lib/wordpress";
import HomeBanner from "@/components/homeBanner/HomeBanner";
import Image from "next/image";

type ImageField =
    | number
    | {
        url: string;
        alt: string;
    };

interface BannerData {
    slides: {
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
        image: ImageField;
    };
}

interface WhoWe {
    image: ImageField;
    pre_title: string;
    title: string;
    description: string;
    cta: {
        text: string;
        link: {
            alt: string;
            url: string;
            target: string;
        };
    };
}

interface InvestmentStrategy {
    image: ImageField;
    title: string;
    description: string;
}

interface ClientTestimonial {
    pre_title: string;
    title: string;
    description: string;
    client_name: string;
    client_designation: string;
}

interface Investment {
    vertical_image: {
        desktop_image: ImageField;
        mobile_image: ImageField;
    };
    vertical_image_text: string;
    investment_strategy: InvestmentStrategy[];
    client_testimonial: ClientTestimonial;
    small_image: {
        desktop_image: ImageField;
        mobile_image: ImageField;
    };
}

interface HomePageData {
    home_banner: BannerData[];
    who_we_are: WhoWe;
    investment: Investment;
}

interface HomePage {
    acf: HomePageData;
}

export default async function Home() {
    const page = await getPageBySlug("home") as HomePage | null;

    const section = page?.acf ?? null;

    if (!section) {
        return null;
    }

    const banner = section.home_banner ?? [];
    const Whowe = section.who_we_are;
    const investment = section.investment;

    // Resolve WordPress Image
    const resolveImage = async (image: ImageField) => {
        if (typeof image === "number") {
            const media = await getMediaById(image);

            return {
                url: media?.source_url || "",
                alt: media?.alt_text || "",
            };
        }

        return {
            url: image?.url || "",
            alt: image?.alt || "",
        };
    };

    // Home Banner Images
    const BannerSwiper = await Promise.all(
        banner.map(async (item) => {
            const slide = item.slides;

            return {
                ...slide,
                image: await resolveImage(slide.image),
            };
        })
    );

    // Who We Are Image
    const whoImage = Whowe
        ? await resolveImage(Whowe.image)
        : { url: "", alt: "" };

    // Investment Images
    const [
        verticalDesktopImage,
        verticalMobileImage,
        smallDesktopImage,
        smallMobileImage,
        strategyCards,
    ] = investment
            ? await Promise.all([
                resolveImage(investment.vertical_image.desktop_image),
                resolveImage(investment.vertical_image.mobile_image),
                resolveImage(investment.small_image.desktop_image),
                resolveImage(investment.small_image.mobile_image),
                Promise.all(
                    investment.investment_strategy.map(async (item) => ({
                        ...item,
                        image: await resolveImage(item.image),
                    }))
                ),
            ])
            : [
                { url: "", alt: "" },
                { url: "", alt: "" },
                { url: "", alt: "" },
                { url: "", alt: "" },
                [],
            ];

    return (
        <>
            {/* Home Banner */}
            <HomeBanner slides={BannerSwiper} />

            {/* Who We Are Section */}
            {Whowe && (
                <section>
                    <div className="bs-section typ-who">
                        <div className="cm-container">
                            <div className="sec-cont">
                                <div className="image-wrap">
                                    {whoImage.url && (
                                        <Image
                                            src={whoImage.url}
                                            alt={whoImage.alt || "Who we are"}
                                            width={300}
                                            height={300}
                                        />
                                    )}
                                </div>

                                <div className="info-wrap">
                                    <span className="icon star"></span>

                                    <span
                                        className="pre-title"
                                        data-aos-offset="100"
                                        data-aos="fade-up"
                                        data-aos-duration="600"
                                        data-aos-delay="100"
                                    >
                                        {Whowe.pre_title}
                                    </span>

                                    <h2
                                        className="title"
                                        data-aos-offset="100"
                                        data-aos="fade-up"
                                        data-aos-duration="600"
                                        data-aos-delay="200"
                                    >
                                        {Whowe.title}
                                    </h2>

                                    <p
                                        className="desc"
                                        data-aos-offset="100"
                                        data-aos="fade-up"
                                        data-aos-duration="600"
                                        data-aos-delay="300"
                                    >
                                        {Whowe.description}
                                    </p>

                                    {Whowe.cta?.link?.url && (
                                        <a
                                            href={Whowe.cta.link.url}
                                            className="btn btn-link"
                                            data-aos="fade-up"
                                            data-aos-duration="600"
                                            data-aos-delay="400"
                                            target={Whowe.cta.link.target || "_self"}
                                            rel={
                                                Whowe.cta.link.target === "_blank"
                                                    ? "noopener noreferrer"
                                                    : undefined
                                            }
                                        >
                                            {Whowe.cta.text}
                                        </a>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {/* Investment Section */}
            {investment && (
                <section>
                    <div className="cm-container">
                        <div className="bs-section typ-investment">
                            <div className="sec-cont">

                                {/* Investment Vertical Image */}
                                <div
                                    className="vertical-wrap"
                                    data-aos-offset="100"
                                    data-aos="fade-in"
                                    data-aos-duration="600"
                                    data-aos-delay="100"
                                >
                                    <div className="image-wrap big-image-wrap">
                                        <picture>
                                            {verticalDesktopImage.url && (
                                                <source
                                                    media="(min-width: 769px)"
                                                    srcSet={verticalDesktopImage.url}
                                                />
                                            )}

                                            {verticalMobileImage.url && (
                                                <source
                                                    media="(max-width: 768px)"
                                                    srcSet={verticalMobileImage.url}
                                                />
                                            )}

                                            {(verticalDesktopImage.url ||
                                                verticalMobileImage.url) && (
                                                    <Image
                                                        className="fetch-img-src"
                                                        src={
                                                            verticalDesktopImage.url ||
                                                            verticalMobileImage.url
                                                        }
                                                        alt={
                                                            verticalDesktopImage.alt ||
                                                            verticalMobileImage.alt ||
                                                            "Investment verticals"
                                                        }
                                                        width={600}
                                                        height={700}
                                                    />
                                                )}
                                        </picture>
                                    </div>

                                    <h3
                                        className="title"
                                        data-aos-offset="100"
                                        data-aos="fade-up"
                                        data-aos-duration="600"
                                        data-aos-delay="200"
                                    >
                                        {investment.vertical_image_text}
                                    </h3>
                                </div>

                                {/* Investment Strategy Cards */}
                                <div className="strategy-wrap">
                                    {strategyCards.map((strategy, index) => (
                                        <div
                                            className="card"
                                            key={index}
                                            data-aos-offset="100"
                                            data-aos="fade-up"
                                            data-aos-duration="600"
                                            data-aos-delay={(index + 1) * 100}
                                        >
                                            <div className="logo-wrap">
                                                {strategy.image.url && (
                                                    <Image
                                                        src={strategy.image.url}
                                                        alt={
                                                            strategy.image.alt || strategy.title
                                                        }
                                                        width={100}
                                                        height={100}
                                                    />
                                                )}
                                            </div>

                                            <div className="cont-wrap">
                                                <h3 className="c-title">
                                                    {strategy.title}
                                                </h3>

                                                <p className="c-desc">
                                                    {strategy.description}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Testimonial and Small Image */}
                                <div className="content-wrap">

                                    <div
                                        className="testimonial-card"
                                        data-aos-offset="100"
                                        data-aos="fade-in"
                                        data-aos-duration="600"
                                        data-aos-delay="300"
                                    >
                                        <div className="card-content">
                                            <div className="c-head">
                                                <span className="pre-title">
                                                    {investment.client_testimonial.pre_title}
                                                </span>

                                                <h4 className="title">
                                                    {investment.client_testimonial.title}
                                                </h4>

                                                <p className="desc">
                                                    {investment.client_testimonial.description}
                                                </p>
                                            </div>

                                            <div className="c-details">
                                                <h5 className="name">
                                                    {investment.client_testimonial.client_name}
                                                </h5>

                                                <p className="designation">
                                                    {investment.client_testimonial.client_designation}
                                                </p>
                                            </div>

                                            <span className="corner-icon top-left"></span>
                                            <span className="corner-icon top-right"></span>
                                            <span className="corner-icon bottom-left"></span>
                                            <span className="corner-icon bottom-right"></span>
                                        </div>
                                    </div>

                                    <div
                                        className="small-image-wrap"
                                        data-aos-offset="100"
                                        data-aos="fade-in"
                                        data-aos-duration="600"
                                        data-aos-delay="400"
                                    >
                                        <picture>
                                            {smallDesktopImage.url && (
                                                <source
                                                    media="(min-width: 768px)"
                                                    srcSet={smallDesktopImage.url}
                                                />
                                            )}

                                            {smallMobileImage.url && (
                                                <source
                                                    media="(max-width: 767px)"
                                                    srcSet={smallMobileImage.url}
                                                />
                                            )}

                                            {(smallDesktopImage.url ||
                                                smallMobileImage.url) && (
                                                    <Image
                                                        className="fetch-img-src"
                                                        src={
                                                            smallDesktopImage.url ||
                                                            smallMobileImage.url
                                                        }
                                                        alt={
                                                            smallDesktopImage.alt ||
                                                            smallMobileImage.alt ||
                                                            "Investment"
                                                        }
                                                        width={600}
                                                        height={500}
                                                    />
                                                )}
                                        </picture>
                                    </div>

                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            )}
        </>
    );
}
