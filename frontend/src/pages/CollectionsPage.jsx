import Layout from "../layout/Layout";
import Seo from "../components/Seo";
import MomentPicker from "../components/MomentPicker";

const CollectionsPage = () => (
  <Layout>
    <Seo path="/colecoes" />
    <MomentPicker title="Escolha o seu momento" headingLevel="h1" />
  </Layout>
);

export default CollectionsPage;
