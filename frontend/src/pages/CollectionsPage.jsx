import Layout from "../layout/Layout";
import Seo from "../components/Seo";
import MomentPicker from "../components/MomentPicker";

const CollectionsPage = () => (
  <Layout>
    <Seo
      title="Coleções"
      description="Coleções de vestidos de noiva, ternos, debutantes, festa e madrinhas, daminhas e pajens."
      path="/colecoes"
    />
    <MomentPicker title="Escolha o seu momento" headingLevel="h1" />
  </Layout>
);

export default CollectionsPage;
