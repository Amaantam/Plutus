
import { RevealAnimation } from '@/lib/RevealAnimation';
import {
    getAllPortfolioPosts,
    getMediaById,
    getPageBySlug,
} from '@/lib/wordpress';
import Image from 'next/image';
import Post from '@/components/post/post';

interface BannerData {
    portfolio_banner: {
        pre_title: string;
        title: {
            text: string;
        }[];
        banner_image: number | {
            url: string;
            alt: string;
        };
    };
}

interface PortfolioBanner {
    acf: BannerData;
}

export default async function Portfolio() {
    const page = await getPageBySlug('our-portfolio') as PortfolioBanner | null;

    const section = page?.acf ?? null;
    const banner = section?.portfolio_banner ?? null;

    const postsData = await getAllPortfolioPosts();

    const bannerImageId = banner?.banner_image;

    const bannerImage =
        typeof bannerImageId === 'number'
            ? await getMediaById(bannerImageId)
            : typeof bannerImageId === 'object'
                ? bannerImageId
                : null;

    return (
        <>
            {/* banner */}
            <section>
                <div className="bs-banner typ-details">
                    <div className="cm-container">
                        <div className="info-wrap">
                            <RevealAnimation delay={100}>
                                <h1 className="banner-title">
                                    <span>{banner?.pre_title}</span>

                                    <span>
                                        {banner?.title?.map((item, index) => (
                                            <span key={index}>
                                                {item.text.trim()}
                                            </span>
                                        ))}
                                    </span>
                                </h1>
                            </RevealAnimation>

                            {bannerImage?.source_url || bannerImage?.url ? (
                                <RevealAnimation delay={500}>
                                    <div className="image-wrap">
                                        <Image
                                            src={bannerImage.source_url || bannerImage.url}
                                            alt={
                                                bannerImage.alt_text ||
                                                bannerImage.alt ||
                                                'Portfolio'
                                            }
                                            width={800}
                                            height={600}
                                        />
                                    </div>
                                </RevealAnimation>
                            ) : null}
                        </div>
                    </div>
                </div>
            </section>

            {/* portfolio listing */}
            <Post posts={postsData} />
        </>
    );
}
