 const WP_API =
    "https://lightsteelblue-worm-895319.hostingersite.com/wp-json/wp/v2";

export async function getPageBySlug(slug: string) {

    const url = `${WP_API}/pages?slug=${encodeURIComponent(slug)}`;

    // console.log("Fetching WordPress URL:", url);
    
    try {
        const response = await fetch(url, {
            cache: "no-store",
        });

        console.log("API Status:", response.status);

        if (!response.ok) {
            throw new Error(`WordPress API Error: ${response.status}`);
        }

        const pages = await response.json();

        // console.log("API Response:", JSON.stringify(pages, null, 2));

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



// image
export async function getMediaById(id: number) {
  const response = await fetch(`${WP_API}/media/${id}`, {
    next: { revalidate: 3600 },
  });

  if (!response.ok) return null;

  return response.json();
}

// Get all portfolio posts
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
  }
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
        // title: {
        //     text: string;
        // }[];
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


export async function getAllPortfolioPosts(): Promise<PortfolioPost[]> {
    const response = await fetch(`${WP_API}/portfolio?per_page=100&_embed`, {
        next: { revalidate: 3600 },
    });

    if (!response.ok) return [];

    return response.json();
}


export async function getPortfolioBySlug(
  slug: string
): Promise<PortfolioPost | null> {
  const response = await fetch(
    `${WP_API}/portfolio?slug=${slug}&_embed`,
    {
      next: { revalidate: 3600 },
    }
  );

  if (!response.ok) return null;

  const posts: PortfolioPost[] = await response.json();

  return posts[0] ?? null;
}