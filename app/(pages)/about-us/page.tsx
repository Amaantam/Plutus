
import Image from "next/image";
import { getPageBySlug, getMediaById } from "@/lib/wordpress";
import BestAbout from "@/components/bestAbout/BestAbout";
import Leaders from "@/components/leader/Leaders";
import { RevealAnimation } from "@/lib/RevealAnimation";

// Banner interfaces
interface BannerTitle {
    text?: string;
}

interface BannerSection {
    pre_title?: string;
    title?: BannerTitle[];
    description?: string;
    cta?: {
        title?: string;
        link?: {
            url?: string;
            title?: string;
            target?: string;
        };
    };
    image?: number | {
        url?: string;
        alt?: string;
    };
}

// About values interfaces
interface AboutValueItem {
    item_title?: string;
    item_description?: string;
    item_image?: number | {
        url?: string;
        alt?: string;
    };
}

// Investor interfaces
interface InvestorCard {
    image?: number;
    pre_title?: string;
    title?: string;
    desc?: string;
}

interface InvestorSection {
    pre_title?: string;
    title?: string;
    card?: InvestorCard[];
}

// Leadership interfaces
interface LeaderItem {
    title?: string;
    role?: string;
    desc?: string;
    image?: number | {
        url?: string;
        alt?: string;
    };
}

interface LeadersSection {
    pre_title?: string;
    title?: string;
    directors?: LeaderItem[];
    mentors?: LeaderItem[];
    partner?: LeaderItem[];
}

interface ResolvedLeader {
    title: string;
    role: string;
    desc: string;
    imageUrl: string;
    imageAlt: string;
}

// Main ACF interface
interface AboutUsACF {
    banner?: BannerSection;
    about_investing?: InvestorSection;

    about_values_section?: {
        title?: string;
        work_items?: AboutValueItem[];
    };

    about_impact_section?: {
        impact_cards?: Record<string, unknown>[];
    };

    about_investor_section?: Record<string, unknown>;
    about_global_section?: Record<string, unknown>;

    leaders_section?: LeadersSection;
}

interface AboutUsPageData {
    acf?: AboutUsACF;
}

// Resolve leadership images
async function resolveLeaders(
    items: LeaderItem[] = []
): Promise<ResolvedLeader[]> {
    return Promise.all(
        items.map(async (item) => {
            const imageData =
                typeof item.image === "number"
                    ? await getMediaById(item.image)
                    : null;

            return {
                title: item.title ?? "",
                role: item.role ?? "",
                desc: item.desc ?? "",
                imageUrl:
                    typeof item.image === "number"
                        ? imageData?.source_url ?? ""
                        : item.image?.url ?? "",
                imageAlt:
                    typeof item.image === "number"
                        ? imageData?.alt_text ?? ""
                        : item.image?.alt ?? "",
            };
        })
    );
}

export default async function AboutUs() {
    const page: AboutUsPageData | null = await getPageBySlug("about");

    // All ACF sections
    const sections: AboutUsACF = page?.acf ?? {};

    // Banner section
    const bannerSection = sections.banner ?? null;

    const bannerImageId = bannerSection?.image;

    const bannerImage =
        typeof bannerImageId === "number"
            ? await getMediaById(bannerImageId)
            : null;

    // Best About / Investing section
    const investorSection = sections.about_investing ?? null;

    const investorValue = await Promise.all(
        (investorSection?.card ?? []).map(async (item) => {
            const imageData =
                typeof item.image === "number"
                    ? await getMediaById(item.image)
                    : null;

            return {
                cardSrc: imageData?.source_url ?? "",
                cardAlt: imageData?.alt_text ?? "",
                cardPreTitle: item.pre_title ?? "",
                cardTitle: item.title ?? "",
                cardDesc: item.desc ?? "",
            };
        })
    );

    // Leadership section
    const leadersSection = sections.leaders_section ?? null;

    const [directors, mentors, partners] = await Promise.all([
        resolveLeaders(leadersSection?.directors),
        resolveLeaders(leadersSection?.mentors),
        resolveLeaders(leadersSection?.partner),
    ]);

    return (
        <>
            {/* Banner */}
            <div className="bs-banner typ-about">
                <div className="cm-container">
                    <div className="banner-wrap">
                        <div className="banner-details">
                            <RevealAnimation delay={100}>
                                <p className="pre-title">
                                    {bannerSection?.pre_title ?? ""}
                                </p>
                            </RevealAnimation>

                            <RevealAnimation delay={200}>
                                <h2 className="title">
                                    {bannerSection?.title?.map((item, index) => (
                                        <span key={index}>{item.text}</span>
                                    ))}
                                </h2>
                            </RevealAnimation>

                            {bannerSection?.description && (
                                <RevealAnimation delay={300}>
                                    <p className="desc">
                                        {bannerSection.description}
                                    </p>
                                </RevealAnimation>
                            )}

                            {bannerSection?.cta?.title && (
                                <RevealAnimation delay={400}>
                                    <a
                                        href={bannerSection.cta.link?.url ?? "#"}
                                        target={bannerSection.cta.link?.target ?? "_self"}
                                        rel={
                                            bannerSection.cta.link?.target === "_blank"
                                                ? "noopener noreferrer"
                                                : undefined
                                        }
                                        className="btn solid-btn"
                                    >
                                        {bannerSection.cta.title}
                                    </a>
                                </RevealAnimation>
                            )}
                        </div>

                        <div className="image-wrap">
                            <RevealAnimation delay={300}>
                                {bannerImage?.source_url && (
                                    <Image
                                        src={bannerImage.source_url}
                                        alt={bannerImage.alt_text || ""}
                                        width={1200}
                                        height={800}
                                    />
                                )}
                            </RevealAnimation>
                        </div>
                    </div>

                    <span className="span-background"></span>
                    <span className="span-gradient"></span>
                    <span className="back-gradient"></span>
                </div>
            </div>

            {/* Best About Us */}
            <section>
                <div className="bs-section better-future">
                    <div className="cm-container">
                        <div className="wrapper">
                            <div className="sec-head">
                                <RevealAnimation delay={100}>
                                    <p className="sec-pre-title">
                                        {investorSection?.pre_title ?? ""}
                                    </p>
                                </RevealAnimation>

                                <RevealAnimation delay={200}>
                                    <h2 className="sec-title">
                                        {investorSection?.title ?? ""}
                                    </h2>
                                </RevealAnimation>
                            </div>

                            <div>
                                <BestAbout cards={investorValue} />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Leaders */}
            <Leaders
                preTitle={leadersSection?.pre_title ?? ""}
                title={leadersSection?.title ?? ""}
                directors={directors}
                mentors={mentors}
                partners={partners}
            />
        </>
    );
}
