import { RevealAnimation } from '@/lib/RevealAnimation';
import Link from 'next/link';
import Image from 'next/image';
import { getPageBySlug, getMediaById } from '../../../lib/wordpress';
import ConnectWithUsForm from '@/components/connectWithUsForm/connectWithUsForm';
import ContactThreeD from '@/components/transition/ContactThreeD';

// BANNER INTERFACES
interface Banner {
    pre_title?: string;
    title?: {
        text: string;
    }[];
    banner_image?: number | {
        url?: string;
        alt?: string;
    };
}

// CONTACT DETAILS INTERFACES
interface ContactDetails {
    phone?: number | string;
    mail?: string;
    address?: {
        address_title?: string;
        address_description?: string;
    }[];
}

// ESCALATION MATRIX INTERFACES
interface MatrixSection {
    title?: string;
    description_wrap?: {
        description?: string;
    }[];
    matrix_content?: {
        title?: string;
        position?: string;
        number?: number | string;
        mail?: string;
        address?: string;
    }[];
}

// ADDITIONAL INFORMATION INTERFACES
interface AdditionalInfo {
    title?: string;
    image?: number | {
        url?: string;
        alt?: string;
    };
    highlighted_text?: string;
    info_description?: string;
}

// SOCIAL INTERFACES
interface SocialLink {
    title?: string;
    url?: string;
    target?: string;
}

type SocialLinkField = SocialLink | string | null;

interface Social {
    section_title?: string;
    social?: {
        facebook_link?: SocialLinkField;
        twitter_link?: SocialLinkField;
        linkedin_link?: SocialLinkField;
        instagram_link?: SocialLinkField;
        youtube_link?: SocialLinkField;
    };
}

interface ConnectKnow {
    title?: string;
    pre_title?: string;
    description_wrap?: {
        desc?: string;
    }[];
    connect_form?: string;
}

//PAGE INTERFACE
interface Contact {
    contact_banner?: Banner;
    contact_details_section?: ContactDetails;
    escalation_matrix?: MatrixSection;
    additional_information_section?: AdditionalInfo;
    social_section?: Social;
    connect_know?: ConnectKnow;
}

interface ContactData {
    acf?: Contact;
}

export default async function ContactUs() {

    const page: ContactData | null = await getPageBySlug('contact');

    const banner = page?.acf?.contact_banner ?? null;
    const sectionDetails = page?.acf?.contact_details_section ?? null;
    const matrix = page?.acf?.escalation_matrix ?? null;
    const additional = page?.acf?.additional_information_section ?? null;
    const social = page?.acf?.social_section ?? null;
    const connectKnow = page?.acf?.connect_know ?? null;


    const bannerImageId = banner?.banner_image;

    const bannerImage =
        typeof bannerImageId === 'number'
            ? await getMediaById(bannerImageId)
            : null;

    const bannerImageUrl =
        typeof bannerImageId === 'number'
            ? bannerImage?.source_url ?? ''
            : bannerImageId?.url ?? '';

    const bannerImageAlt =
        typeof bannerImageId === 'number'
            ? bannerImage?.alt_text ?? ''
            : bannerImageId?.alt ?? '';

    // RESOLVE ADDITIONAL INFORMATION IMAGE
    const additionalImageId = additional?.image;

    const additionalImage =
        typeof additionalImageId === 'number'
            ? await getMediaById(additionalImageId)
            : null;

    const additionalImageUrl =
        typeof additionalImageId === 'number'
            ? additionalImage?.source_url ?? ''
            : additionalImageId?.url ?? '';

    const additionalImageAlt =
        typeof additionalImageId === 'number'
            ? additionalImage?.alt_text ?? ''
            : additionalImageId?.alt ?? '';

    // SOCIAL LINKS
    const socialLinks = [
        {
            name: 'facebook',
            link: social?.social?.facebook_link,
            delay: 200,
        },
        {
            name: 'twitter',
            link: social?.social?.twitter_link,
            delay: 250,
        },
        {
            name: 'linkedin',
            link: social?.social?.linkedin_link,
            delay: 300,
        },
        {
            name: 'instagram',
            link: social?.social?.instagram_link,
            delay: 350,
        },
        {
            name: 'youtube',
            link: social?.social?.youtube_link,
            delay: 400,
        },
    ];

    return (
        <>

            {/* CONTACT BANNER */}
            <section>
                <div className="bs-banner typ-contact-banner">
                    <div className="cm-container">
                        <div className="banner-wrap">
                            <div className="banner-details">
                                <RevealAnimation delay={100}>
                                    <p
                                        className="pre-title"
                                    >
                                        {banner?.pre_title ?? ''}
                                    </p>
                                </RevealAnimation>
                                <RevealAnimation delay={200}>
                                    <h2
                                        className="title"
                                    >
                                        {banner?.title?.map((item, index) => (
                                            <span key={index}>
                                                {item.text}
                                            </span>
                                        ))}
                                    </h2>
                                </RevealAnimation>

                            </div>

                            <RevealAnimation delay={250} type={'fade-in'}>
                                <div
                                    className="image-wrap"
                                >
                                    {bannerImageUrl && (
                                        <Image
                                            src={bannerImageUrl}
                                            alt={bannerImageAlt || 'Contact banner'}
                                            width={1200}
                                            height={800}
                                            priority
                                        />
                                    )}
                                </div>
                            </RevealAnimation>

                        </div>

                        <span className="span-background"></span>
                        <span className="span-gradient"></span>
                        <span className="back-gradient"></span>
                        <span className="earth-background"></span>

                    </div>
                </div>
            </section>



            {/* form */}
            <section>
                <div className="bs-section typ-know-us">
                    <div className="cm-container">
                        <div className="sec-head">
                            <RevealAnimation delay={100}>
                                <h3
                                    className="sec-title"
                                >
                                    {connectKnow?.title}
                                </h3>
                            </RevealAnimation>
                            <RevealAnimation delay={200}>
                                <p
                                    className="sec-pre-title"
                                >
                                    {connectKnow?.pre_title}
                                </p>
                            </RevealAnimation>

                            <RevealAnimation delay={300}>
                                <p
                                    className="sec-desc"
                                >
                                    {connectKnow?.description_wrap?.map((item, index) => (
                                        <span key={index}>
                                            {item.desc}
                                        </span>
                                    ))}
                                </p>
                            </RevealAnimation>

                        </div>

                        <div className="sec-cont">
                            <div
                                className="bg-image"
                                data-aos-offset="100"
                                data-aos="fade-in"
                                data-aos-duration="600"
                                data-aos-delay="400"
                            >
                                <span className="star"></span>
                                {/* <ContactThreeD /> */}
                            </div>
                            <ConnectWithUsForm />
                        </div>
                    </div>
                </div>
            </section>


            {/* CONTACT DETAILS */}
            <section>
                <div className="bs-section typ-details">
                    <div className="cm-container">

                        <div className="details-wrap">

                            <div
                                className="contact-list"
                                data-aos-offset="100"
                                data-aos="fade-up"
                                data-aos-duration="600"
                                data-aos-delay="100"
                            >
                                <span className="list-icon icon phone"></span>

                                <div className="social-address">
                                    <h3 className="title">
                                        Phone
                                    </h3>

                                    {sectionDetails?.phone && (
                                        <Link
                                            href={`tel:${sectionDetails.phone}`}
                                            className="desc"
                                        >
                                            {sectionDetails.phone}
                                        </Link>
                                    )}
                                </div>
                            </div>


                            {/* EMAIL */}

                            <div
                                className="contact-list"
                                data-aos-offset="100"
                                data-aos="fade-up"
                                data-aos-duration="600"
                                data-aos-delay="300"
                            >
                                <span className="list-icon icon mail"></span>

                                <div className="social-address">
                                    <h3 className="title">
                                        Email
                                    </h3>

                                    {sectionDetails?.mail && (
                                        <Link
                                            href={`mailto:${sectionDetails.mail}`}
                                            className="desc"
                                        >
                                            {sectionDetails.mail}
                                        </Link>
                                    )}
                                </div>
                            </div>
                        </div>

                        <div
                            className="contact-list address"
                            data-aos-offset="100"
                            data-aos="fade-up"
                            data-aos-duration="600"
                            data-aos-delay="500"
                        >
                            <div className="icon-title">
                                <span className="list-icon icon address-icon"></span>
                                <h2 className="title">
                                    Address
                                </h2>
                            </div>
                            <div className="office-data">
                                {sectionDetails?.address?.map((item, index) => (

                                    <div
                                        className="social-address"
                                        key={index}
                                        data-aos-offset="100"
                                        data-aos="fade-in"
                                        data-aos-duration="600"
                                        data-aos-delay={(index + 1) * 200}
                                    >
                                        <h3 className="sub-title">
                                            {item.address_title}
                                        </h3>
                                        <address className="sub-desc">
                                            {item.address_description}
                                        </address>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>


            {/* ESCALATION MATRIX */}
            <section>
                <div className="bs-section typ-matrix">
                    <div className="cm-container">
                        <div className="sec-head">
                            <RevealAnimation delay={100}>
                                <h3
                                    className="sec-title"
                                >
                                    {matrix?.title}
                                </h3>

                            </RevealAnimation>
                            <RevealAnimation delay={200}>
                                <p
                                    className="sec-desc"
                                >
                                    {matrix?.description_wrap?.map((item, index) => (
                                        <span key={index}>
                                            {item.description}
                                        </span>
                                    ))}
                                </p>
                            </RevealAnimation>
                        </div>
                        <RevealAnimation delay={200}>
                            <div
                                className="sec-cont"
                            >
                                <ul className="matrix-list">
                                    {matrix?.matrix_content?.map((item, index) => (
                                        <li
                                            className="matrix-item"
                                            key={index}
                                            data-aos-offset="10"
                                            data-aos="fade-up"
                                            data-aos-duration="600"
                                            data-aos-delay={index * 100}
                                        >
                                            <div className="name-role">
                                                <h4 className="title">
                                                    {item.title}
                                                </h4>
                                                <p className="role">
                                                    {item.position}
                                                </p>
                                            </div>

                                            <div className="phone-email">
                                                {/* PHONE */}
                                                {item.number && (
                                                    <div className="img-title">
                                                        <span className="icon matrix-phone"></span>
                                                        <h3 className="desc">
                                                            <Link href={`tel:${item.number}`}>
                                                                {item.number}
                                                            </Link>
                                                        </h3>
                                                    </div>
                                                )}
                                                {item.mail && (
                                                    <div className="img-title">
                                                        <span className="icon matrix-email"></span>
                                                        <Link
                                                            href={`mailto:${item.mail}`}
                                                            className="desc"
                                                        >
                                                            {item.mail}
                                                        </Link>
                                                    </div>
                                                )}
                                            </div>

                                            {item.address && (
                                                <div className="location img-title">
                                                    <span className="icon matrix-location"></span>
                                                    <p className="address">
                                                        {item.address}
                                                    </p>
                                                </div>
                                            )}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </RevealAnimation>
                    </div>
                </div>
            </section>

            <section>
                <div className="bs-section typ-information">
                    <div className="cm-container">
                        <div className="sec-cont">
                            <div
                                className="information-wrap"
                                data-aos-offset="100"
                                data-aos="fade-in"
                                data-aos-duration="600"
                                data-aos-delay="300"
                            >
                                <h3 className="title">
                                    {additional?.title}
                                </h3>
                                <p className="sub-title">
                                    <span>
                                        {additional?.highlighted_text}
                                    </span>
                                </p>
                                <div
                                    className="desc"
                                    dangerouslySetInnerHTML={{
                                        __html: (additional?.info_description ?? '').replace(
                                            /\r?\n/g,
                                            '<br />'
                                        ),
                                    }}
                                />
                                <div className="image-wrap">
                                    {additionalImageUrl && (
                                        <Image
                                            src={additionalImageUrl}
                                            alt={additionalImageAlt || 'Additional information'}
                                            width={1200}
                                            height={800}
                                        />
                                    )}
                                </div>
                            </div>
                            <div
                                className="social-wrap"
                                data-aos-offset="100"
                                data-aos="fade-in"
                                data-aos-duration="600"
                                data-aos-delay="400"
                            >
                                <div className="social-border">
                                    <h3
                                        className="title"
                                        data-aos-offset="10"
                                        data-aos="fade-up"
                                        data-aos-duration="600"
                                        data-aos-delay="150"
                                    >
                                        {social?.section_title}
                                    </h3>
                                    <ul className="social-list">
                                        {socialLinks.map((item) => {
                                            const linkData =
                                                typeof item.link === 'object' && item.link
                                                    ? item.link
                                                    : null;

                                            const url = linkData?.url ?? '';
                                            if (!url) return null;
                                            return (
                                                <li
                                                    key={item.name}
                                                    className={`social-items ${item.name}`}
                                                    data-aos-offset="10"
                                                    data-aos="fade-in"
                                                    data-aos-duration="600"
                                                    data-aos-delay={item.delay}
                                                >
                                                    <Link
                                                        href={url}
                                                        target={linkData?.target || '_blank'}
                                                        rel="noopener noreferrer"
                                                        className="social-link"
                                                        aria-label={linkData?.title || item.name}
                                                    />
                                                </li>
                                            );
                                        })}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
