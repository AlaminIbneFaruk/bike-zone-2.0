import Hero from "../components/Hero.jsx";
import Featured from "../components/Featured.jsx";
import Latest from "../components/Latest.jsx";
import Testimonials from "../components/Testimonials.jsx";
import FAQ from "../components/FAQ.jsx";
const Home = () => {
  return (
    <>
      <div className="flex items-center justify-center h-[80vh] ">
        <Hero></Hero>
      </div>
      <div className="text-2xl bg-white text-neutral">
        <Featured/>
        <Latest/>
        <Testimonials/>
        <FAQ/>
      </div>
    </>
  );
};

export default Home;
