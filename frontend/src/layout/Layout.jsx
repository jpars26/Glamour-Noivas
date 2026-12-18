import Header from "../components/Header";
import Footer from "../components/Footer";
import FloatingActions from "../components/FloatingActions";

const Layout = ({ children }) => (
  <div className="flex min-h-screen flex-col">
    <a href="#conteudo" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-midnight focus:px-4 focus:py-2 focus:text-pearl">
      Pular para o conteúdo
    </a>
    <Header />
    <main id="conteudo" className="flex-1 pt-16 md:pt-[5.5rem]">
      {children}
    </main>
    <FloatingActions />
    <Footer />
  </div>
);

export default Layout;
