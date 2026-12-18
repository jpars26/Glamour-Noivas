import { Helmet } from "react-helmet-async";
import { absoluteUrl, getPageMeta, OG_IMAGE } from "../seo/meta";

// Título/descrição vêm de src/seo/meta.js (mesma fonte do HTML pré-renderizado).
const Seo = ({ path = "/" }) => {
  const { title, description, noindex } = getPageMeta(path);
  const url = absoluteUrl(path);
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={noindex ? "noindex, follow" : "index, follow"} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={absoluteUrl(OG_IMAGE)} />
      <link rel="canonical" href={url} />
    </Helmet>
  );
};

export default Seo;
