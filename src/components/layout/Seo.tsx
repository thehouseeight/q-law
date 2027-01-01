import { Helmet } from "react-helmet-async";
import { DEFAULT_DESCRIPTION, SITE_URL } from "../../data/site";

type SeoProps = {
  title: string;
  description?: string;
  path: string;
};

export function Seo({ title, description = DEFAULT_DESCRIPTION, path }: SeoProps) {
  const url = `${SITE_URL}${path === "/" ? "" : path}`;

  return (
    <Helmet>
      <html lang="en" />
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:site_name" content="Quantum Law Institute · The Law Lab" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
    </Helmet>
  );
}
