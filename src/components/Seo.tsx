// src/components/Seo.tsx
import { Helmet } from "react-helmet-async";

type Props = {
  title: string;
  description: string;

  /** Absolute URL recommended for social previews */
  url?: string;

  /** Absolute URL recommended for social previews */
  image?: string;

  /** Defaults to "website" */
  type?: "website" | "article";

  /** Your brand name shown in some previews */
  siteName?: string;
};

export default function Seo({
  title,
  description,
  url,
  image,
  type = "website",
  siteName = "Quantum",
}: Props) {
  return (
    <Helmet>
      {/* Primary */}
      <title>{title}</title>
      <meta name="description" content={description} />

      {/* Optional canonical */}
      {url ? <link rel="canonical" href={url} /> : null}

      {/* Open Graph */}
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={siteName} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      {url ? <meta property="og:url" content={url} /> : null}
      {image ? <meta property="og:image" content={image} /> : null}

      {/* Twitter */}
      <meta name="twitter:card" content={image ? "summary_large_image" : "summary"} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      {image ? <meta name="twitter:image" content={image} /> : null}
    </Helmet>
  );
}