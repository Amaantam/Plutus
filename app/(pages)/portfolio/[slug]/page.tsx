import { getMediaById, getPortfolioBySlug } from '@/lib/wordpress';
import Image from 'next/image';
import { notFound } from 'next/navigation';

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export default async function PortfolioDetails({ params }: Props) {
  const { slug } = await params;

  const post = await getPortfolioBySlug(slug);

  if (!post) {
    notFound();
  }

  // ACF fields
  const portfolioDetails = post.acf?.portfolio_details;
  const banner = portfolioDetails?.banner;
  const companyStats = portfolioDetails?.company_stats;

  const companyInfo =
    portfolioDetails?.company_detailed_info?.[0] ?? null;

  // console.log("info", companyInfo);
  // Company image
  const companyImageId = companyInfo?.image;

  const companyImage =
    typeof companyImageId === 'number'
      ? await getMediaById(companyImageId)
      : null;

  const companyImageUrl =
    companyImage?.source_url ||
    (typeof companyImageId === 'object' && companyImageId !== null
      ? companyImageId.url
      : '');

  const companyImageAlt =
    companyImage?.alt_text ||
    (typeof companyImageId === 'object' && companyImageId !== null
      ? companyImageId.alt
      : '') ||
    post.title.rendered;

  // Overview cards
  const cardData = companyInfo?.overview_details ?? [];

  // Disclaimer
  const disclaimer = portfolioDetails?.disclaimer_text;

  // Featured image
  const image = post._embedded?.['wp:featuredmedia']?.[0]?.source_url;

  return (
    <>
      {/* banner */}
      <section>
        <div className="bs-banner typ-details">
          <div className="cm-container">
            <div className="info-wrap">
              <h1
                className="banner-title"
                data-aos-offset="100"
                data-aos="fade-up"
                data-aos-duration="600"
                data-aos-delay="100"
              >
                <span>
                  {banner?.banner_title || post.title.rendered}
                </span>
                <span></span>
              </h1>

              {(banner?.banner_image || image) && (
                <div
                  className="image-wrap"
                  data-aos-offset="100"
                  data-aos="fade-in"
                  data-aos-duration="600"
                  data-aos-delay="500"
                >
                  <Image
                    src={banner?.banner_image || image!}
                    alt={post.title.rendered}
                    width={800}
                    height={500}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* company stats */}
      <section>
        <div className="cm-container">
          <div className="bs-section stats-wrap">
            <div className="flex-wrap">
              {companyStats?.description && (
                <p
                  className="stats-desc"
                  data-aos-offset="100"
                  data-aos="fade-up"
                  data-aos-duration="600"
                  data-aos-delay="100"
                >
                  {companyStats.description}
                </p>
              )}

              {companyStats?.website_url?.url && (
                <a
                  href={companyStats.website_url.url}
                  className="btn btn-link"
                  data-aos="fade-up"
                  data-aos-duration="600"
                  data-aos-delay="400"
                  target={companyStats.website_url.target || '_blank'}
                  rel="noopener noreferrer"
                >
                  {companyStats.website_url.title || 'Visit Website'}
                </a>
              )}
            </div>

            <div className="stats-content">
              <div
                className="stat"
                data-aos-offset="100"
                data-aos="fade-up"
                data-aos-duration="600"
                data-aos-delay="300"
              >
                <span className="s-title">
                  {companyStats?.category_title || ''}
                </span>
                <label className="s-subtitle">
                  Investment Category
                </label>
              </div>

              <div
                className="stat"
                data-aos-offset="100"
                data-aos="fade-up"
                data-aos-duration="600"
                data-aos-delay="400"
              >
                <span className="s-title">
                  {companyStats?.sector_title || ''}
                </span>
                <label className="s-subtitle">Sector</label>
              </div>

              <div
                className="stat"
                data-aos-offset="100"
                data-aos="fade-up"
                data-aos-duration="600"
                data-aos-delay="500"
              >
                <span className="s-title typ-year">
                  {companyStats?.investment_year || ''}
                </span>
                <label className="s-subtitle">
                  Investment Year
                </label>
              </div>

              <div
                className="stat"
                data-aos-offset="100"
                data-aos="fade-up"
                data-aos-duration="600"
                data-aos-delay="600"
              >
                <span className="s-title">
                  {companyStats?.headquarters || ''}
                </span>
                <label className="s-subtitle">
                  Headquarters
                </label>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* portfolio details and disclaimer */}
      {(companyInfo || disclaimer) && (
        <section>
          <div className="bs-portfolio-details">

            {/* company details */}
            {companyInfo && (
              <div className="details-cont">
                <div className="cm-container">
                  <div className="sec-head">

                    {companyInfo.title && (
                      <h2
                        className="sec-title"
                        data-aos-offset="100"
                        data-aos="fade-up"
                        data-aos-duration="600"
                        data-aos-delay="100"
                      >
                        {companyInfo?.title?.map((item, index) => (
                          <span key={index}>
                            {item.text.trim()}
                          </span>
                        ))}
                      </h2>
                    )}
                    {companyInfo.description && (
                      <p
                        className="sec-desc"
                        data-aos-offset="100"
                        data-aos="fade-up"
                        data-aos-duration="600"
                        data-aos-delay="200"
                      >
                        {companyInfo.description}
                      </p>
                    )}
                  </div>

                  <div className="sec-cont">
                    {companyImageUrl && (
                      <div
                        className="image-wrap"
                        data-aos-offset="100"
                        data-aos="fade-up"
                        data-aos-duration="600"
                        data-aos-delay="100"
                      >
                        <Image
                          src={companyImageUrl}
                          alt={companyImageAlt}
                          width={800}
                          height={800}
                        />
                      </div>
                    )}

                    <div className="content-wrap">
                      {cardData.map((item, index) => (
                        <div
                          key={index}
                          className="info-card"
                          data-aos-offset="100"
                          data-aos="fade-up"
                          data-aos-duration="600"
                        >
                          <div className="head-content">
                            <div className="icon-wrap">
                              <span className="icon star"></span>
                            </div>

                            <div className="card-content">
                              <h4 className="i-title">
                                {item.title}
                              </h4>

                              <p className="i-desc">
                                {item.sub_title}
                              </p>
                            </div>
                          </div>

                          {item.sub_points &&
                            item.sub_points.length > 0 && (
                              <ul className="sub-list">
                                {item.sub_points.map(
                                  (subItem, subIndex) => (
                                    <li
                                      key={subIndex}
                                      className="sub-item"
                                    >
                                      {subItem.sub_points_text}
                                    </li>
                                  )
                                )}
                              </ul>
                            )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* disclaimer */}
            {disclaimer && (
              <div className="cm-container">
                <div className="disclaimer-wrap">
                  <h6
                    className="d-title"
                    data-aos-offset="100"
                    data-aos="fade-up"
                    data-aos-duration="600"
                    data-aos-delay="100"
                  >
                    Disclaimer:
                  </h6>

                  <p
                    className="d-desc"
                    data-aos-offset="100"
                    data-aos="fade-up"
                    data-aos-duration="600"
                    data-aos-delay="200"
                  >
                    {disclaimer}
                  </p>
                </div>
              </div>
            )}
          </div>
        </section>
      )}
    </>
  );
}