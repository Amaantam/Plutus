  import { getMediaById, getPageBySlug } from "@/lib/wordpress";
  import HomeBanner from "./../components/homeBanner/HomeBanner";
  import Image from "next/image";
  import { RevealAnimation } from "@/lib/RevealAnimation";

  type ImageField = | number | {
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

  interface MaqueeData {
    pre_title: string;
    title: string;
    marquee_1: {
      marquee_1_image: ImageField;
    }[];
    marquee_2: {
      marquee_2_image: ImageField;
    }[];
    marquee_3: {
      marquee_3_image: ImageField;
    }[];

  }

  interface HomePageData {
    home_banner: BannerData[];
    who_we_are: WhoWe;
    investment: Investment;
    marquee: MaqueeData;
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
    const marquee = section.marquee

    // console.log("info", marquee);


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
    // const BannerSwiper = await Promise.all(
    //   banner.map(async (item) => {
    //     const slide = item.slides.slideData;

    //     let image = {
    //       url: "",
    //       alt: "",
    //     };

    //     if (typeof slide.image === "number") {
    //       const media = await getMediaById(slide.image);

    //       image = {
    //         url: media?.source_url || "",
    //         alt: media?.alt_text || "",
    //       };
    //     } else {
    //       image = {
    //         url: slide.image.url,
    //         alt: slide.image.alt,
    //       };
    //     }

    //     return {
    //       ...slide,
    //       image,
    //     };
    //   })
    // );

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


    const [marquee1images, marquee2images, marquee3images] = marquee
      ? await Promise.all([
        Promise.all(
          marquee.marquee_1.map((item) =>
            resolveImage(item.marquee_1_image)
          ),
        ),
        Promise.all(
          marquee.marquee_2.map((item) =>
            resolveImage(item.marquee_2_image)
          ),
        ),
        Promise.all(
          marquee.marquee_3.map((item) =>
            resolveImage(item.marquee_3_image)
          ),
        ),
      ])
      : [[], [], []];

    return (
      <>
        {/* Home Banner */}
        <HomeBanner slideData={BannerSwiper} />

        {/* Who We Are Section */}
        {Whowe && (
          <section>
            <div className="bs-section typ-who">
              <div className="cm-container">
                <div className="sec-cont">
                  <RevealAnimation type="fade-in" delay={100}>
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
                  </RevealAnimation>

                  <div className="info-wrap">
                    <span className="icon star"></span>
                    <RevealAnimation delay={100}>
                      <span
                        className="pre-title"
                      >
                        {Whowe.pre_title}
                      </span>
                    </RevealAnimation>

                    <RevealAnimation delay={200}>
                      <h2
                        className="title"
                      >
                        {Whowe.title}
                      </h2>
                    </RevealAnimation>

                    <RevealAnimation delay={300}>
                      <p
                        className="desc"
                      >
                        {Whowe.description}
                      </p>
                    </RevealAnimation>

                    <RevealAnimation delay={400} >
                      {Whowe.cta?.link?.url && (
                        <a
                          href={Whowe.cta.link.url}
                          className="btn btn-link"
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
                    </RevealAnimation>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        <section>
          <div className="cm-container">
            <div className="bs-section typ-investment">
              <div className="sec-cont">
                <div className="vertical-wrap">
                  <RevealAnimation delay={100}>
                    <div className="image-wrap big-image-wrap">
                      <picture>
                        <source media="(min-width: 769px)"
                          srcSet={verticalDesktopImage.url} />

                        <source media="(max-width: 768px)"
                          srcSet={verticalMobileImage.url} />

                        <Image className="fetch-img-src"
                          src={verticalDesktopImage.url || verticalMobileImage.url}
                          alt={verticalDesktopImage.alt || verticalMobileImage.alt}
                          width={400}
                          height={400} />
                      </picture>
                    </div>
                    <h3 className="title" >
                      {investment.vertical_image_text}
                    </h3>
                  </RevealAnimation>
                </div>

                <div className="strategy-wrap">
                  {strategyCards.map((item, index) => (
                    <RevealAnimation key={index} delay={(index * 50) + 100}>
                      <div className="card">
                        <div className="logo-wrap">
                          <Image src={item.image?.url} alt={item.image?.alt} width={400} height={400} />
                        </div>
                        <div className="cont-wrap">
                          <h3 className="c-title">{item.title}</h3>
                          <p className="c-desc">{item.description}</p>
                        </div>
                      </div>
                    </RevealAnimation>
                  ))}
                </div>
                <div className="content-wrap">
                  <RevealAnimation delay={300}>
                    <div className="testimonial-card">
                      <div className="card-content">
                        <div className="c-head">
                          <span className="pre-title">{investment.client_testimonial.pre_title}</span>
                          <h4 className="title">{investment.client_testimonial.title}</h4>
                          <p className="desc">{investment.client_testimonial.description}</p>
                        </div>
                        <div className="c-details">
                          <h5 className="name">{investment.client_testimonial.client_name}</h5>
                          <p className="designation">{investment.client_testimonial.client_designation}</p>
                        </div>
                        <span className="corner-icon top-left"></span>
                        <span className="corner-icon top-right"></span>
                        <span className="corner-icon bottom-left"></span>
                        <span className="corner-icon bottom-right"></span>
                      </div>
                    </div>
                  </RevealAnimation>
                  <div className="small-image-wrap" >
                    <RevealAnimation delay={400}>
                      <picture>
                        <source media="(min-width: 768px)" srcSet={smallDesktopImage.url} />
                        <source media="(max-width: 767px)" srcSet={smallMobileImage.url} />
                        <Image className="fetch-img-src"
                          src={smallDesktopImage.url || smallMobileImage.url}
                          alt={smallDesktopImage.alt}
                          width={400}
                          height={400} />
                      </picture>
                    </RevealAnimation>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Marqueee */}
        <section>
          <div className="bs-marquee">
            <div className="cm-container">
              <div className="sec-head">
                <RevealAnimation delay={100}>
                  <p className="pre-text" >{marquee.pre_title}</p>
                </RevealAnimation>
                <RevealAnimation delay={200}>
                  <h2 className="sec-title" >{marquee.title}</h2>
                </RevealAnimation>
              </div>
              <div className="sec-cont">
                <RevealAnimation delay={400}>
                  <div className="marquee-swiper">
                    <div className="marquee-track">
                      {Array.from({ length: 2 }).map((_, loopIndex) => (
                        <div className="marquee-content" key={loopIndex}>
                          {marquee1images?.map((item, index) => (
                            <div className="img-wrap" key={index}>
                              <Image src={item?.url} alt={item?.alt} width={150} height={100} />
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                </RevealAnimation>

                <RevealAnimation delay={400}>
                  <div className="marquee-swiper reverse" >
                    <div className="marquee-track">
                      {Array.from({ length: 2 }).map((_, loopIndex) => (
                        <div className="marquee-content" key={loopIndex}>
                          {marquee2images?.map((item, index) => (
                            <div className="img-wrap" key={index}>
                              <Image src={item?.url} alt={item?.alt} width={150} height={100} />
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                </RevealAnimation>

                <RevealAnimation delay={400}>
                  <div className="marquee-swiper" >
                    <div className="marquee-track">
                      {Array.from({ length: 2 }).map((_, loopIndex) => (
                        <div className="marquee-content" key={loopIndex}>
                          {marquee3images?.map((item, index) =>
                            <div className="img-wrap" key={index}>
                              <Image src={item?.url} alt={item?.alt} width={150} height={100} />
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </RevealAnimation>  
              </div>
            </div>
          </div>
        </section>
      </>
    );
  }