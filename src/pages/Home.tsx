import ClientReviews from "../components/Clients";
import Contact from "../components/Contact";
import Expertise from "../components/Expertise";
import Footer from "../components/Footer";
import Introduction from "../components/Introduction";
import Portfolio from "../components/Portfolio";
import Services from "../components/Services";
import Team from "../components/Team";

const Home = () => {
  return (
    <>
      <Introduction />
      <Expertise />
      <Services />
      <Portfolio />
      <Team />
      <ClientReviews />
      <Contact />
      <Footer />
    </>
  );
};

export default Home;
