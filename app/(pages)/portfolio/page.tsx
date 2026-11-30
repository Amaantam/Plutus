import { RevealAnimation } from '@/lib/RevealAnimation';
import { getAllPortfolioPosts, getMediaById, getPageBySlug } from '@/lib/wordpress';
import Image from 'next/image';
import Link from 'next/link';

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
        source_url: string;
        alt_text: string;
    }
}

interface PortfolioBanner {
    acf: BannerData;
}


export default async function Portfolio() {
    const page = await getPageBySlug('our-portfolio') as PortfolioBanner | null;
    const section = page?.acf ?? null;
    const banner = section?.portfolio_banner ?? null;
    const posts = await getAllPortfolioPosts();

    const bannerImageId = banner?.banner_image



    const bannerImage =
        typeof bannerImageId === 'number'
            ? await getMediaById(bannerImageId)
            : null;

    return (
        <>
            {/* banner */}
            <section>
                <div className="bs-banner typ-details">
                    <div className="cm-container">
                        <div className="info-wrap">
                            <RevealAnimation delay={100}>
                                <h1
                                    className="banner-title"
                                >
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

                            {bannerImage?.source_url && (
                                <RevealAnimation delay={500}>
                                    <div
                                        className="image-wrap"
                                    >
                                        <Image
                                            src={bannerImage.source_url}
                                            alt={bannerImage.alt_text || 'Portfolio'}
                                            width={800}
                                            height={600}
                                        />
                                    </div>
                                </RevealAnimation>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* portfolio listing */}
            <section>
                <div className="bs-section typ-portfolio-listing">
                    <div className="cm-container">
                        <div className="portfolio-grid">
                            {posts.map((post, index) => {
                                const delay = (index * 50) * 100;

                                const image =
                                    post._embedded?.['wp:featuredmedia']?.[0]?.source_url;

                                return (
                                    <RevealAnimation
                                        key={post.id}
                                        data-aos-delay={delay} className="portfolio-card">
                                        <div >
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
                                );
                            })}
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}