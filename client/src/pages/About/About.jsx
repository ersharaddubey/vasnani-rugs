import Breadcrumbs from "../../components/pageProps/Breadcrumbs";

const About = () => (
  <div className="max-w-container mx-auto px-4 pb-20">
    <Breadcrumbs title="About" />
    <h2 className="font-titleFont text-xl mt-6">Our name</h2>
    <p className="text-secondary">Gaanth means knot, the smallest part of a hand knotted rug.</p>
    <h2 className="font-titleFont text-xl mt-6">What we make</h2>
    <p className="text-secondary">Rugs in four weaves: hand knotted, hand tufted, hand loom and flat weave.</p>
  </div>
);
export default About;
