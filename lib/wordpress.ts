import { NextResponse } from "next/server";

const WP_API =
    "https://lightsteelblue-worm-895319.hostingersite.com/wp-json/wp/v2";
const WP_BASE_SITE =
    "https://lightsteelblue-worm-895319.hostingersite.com";

// Get page by slug
export async function getPageBySlug(slug: string) {
    const url = `${WP_API}/pages?slug=${encodeURIComponent(slug)}`;

    try {
        const response = await fetch(url, {
            next: { revalidate: 3600, tags: [`wp-page-${slug}`] },
        });

        console.log("API Status:", response.status);

        if (!response.ok) {
            throw new Error(`WordPress API Error: ${response.status}`);
        }

        const pages = await response.json();

        if (!Array.isArray(pages) || pages.length === 0) {
            console.log("No page found for slug:", slug);
            return null;
        }

        return pages[0];

    } catch (error) {
        console.error("WordPress Fetch Error:", error);
        throw error;
    }
}

// Get image by ID
export async function getMediaById(id: number) {
    const response = await fetch(`${WP_API}/media/${id}`, {
        next: { revalidate: 3600, tags: [`wp-media-${id}`] },
    });

    if (!response.ok) return null;

    return response.json();
}

// Portfolio interfaces
interface PortfolioOverviewDetail {
    title: string;
    sub_title: string;
    overview_sub_points: boolean;
    sub_points: {
        sub_points_text: string;
    }[] | null;
}

interface PortfolioCompanyInfo {
    title: {
        text: string;
    }[];
    description: string;
    image?: number | {
        url?: string;
        alt?: string;
    };
    overview_details: PortfolioOverviewDetail[] | null;
}

export interface PortfolioPost {
    id: number;
    slug: string;
    excerpt: {
        rendered: string;
    };
    title: {
        rendered: string;
    };
    acf: {
        portfolio_details: {
            banner: {
                banner_title: string | null;
                banner_image: string;
            };
            company_stats: {
                description: string;
                website_url: {
                    title: string;
                    url: string;
                    target: string;
                };
                category_title: string;
                sector_title: string;
                investment_year: string;
                headquarters: string;
            };
            company_detailed_info: PortfolioCompanyInfo[] | null;
            disclaimer_text: string;
        };
    };
    _embedded?: {
        'wp:featuredmedia'?: {
            source_url: string;
        }[];
    };
}

// Get all portfolio posts
export async function getAllPortfolioPosts(): Promise<PortfolioPost[]> {
    const response = await fetch(
        `${WP_API}/portfolio?per_page=100&_embed`,
        {
            next: { revalidate: 3600, tags: ["wp-portfolio"] },
        }
    );

    if (!response.ok) return [];

    return response.json();
}

// Get portfolio by slug
export async function getPortfolioBySlug(
    slug: string
): Promise<PortfolioPost | null> {
    const response = await fetch(
        `${WP_API}/portfolio?slug=${encodeURIComponent(slug)}&_embed`,
        {
            next: { revalidate: 3600, tags: [`wp-portfolio-${slug}`] },
        }
    );

    if (!response.ok) return null;

    const posts: PortfolioPost[] = await response.json();

    return posts[0] ?? null;
}

// Contact Form 7 POST handler
export async function POST(request: Request) {
    try {
        const formData = await request.formData();

        const response = await fetch(
            `${WP_BASE_SITE}/wp-json/contact-form-7/v1/contact-forms/331/feedback`,
            {
                method: 'POST',
                body: formData,
                cache: 'no-store',
            }
        );

        const result = await response.json();

        return NextResponse.json(result, {
            status: response.ok ? 200 : response.status,
        });

    } catch (error) {
        console.error("Contact Form Submission Error:", error);
        return NextResponse.json(
            {
                status: 'server_error',
                message: 'Something went wrong. Please try again.',
            },
            { status: 500 }
        );
    }
}