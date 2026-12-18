import { Helmet } from "react-helmet-async";
import store from "../config/store";

const Seo = ({ title, description, path = "" }) => {
  const fullTitle = title ? `${title} | ${store.name}` : `${store.name} | Noivas, Debutantes, Daminhas e Pajens`;
  const url = `${store.siteUrl}${path}`;
  return (
    <Helmet>
      <title>{fullTitle}</title>
      {description && <meta name="description" content={description} />}
      <meta property="og:title" content={fullTitle} />
      {description && <meta property="og:description" content={description} />}
      <meta property="og:url" content={url} />
      <link rel="canonical" href={url} />
    </Helmet>
  );
};

export default Seo;
