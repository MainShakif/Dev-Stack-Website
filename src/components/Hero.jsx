import bannerImg from "../assets/banner-stack.png";
const Hero = () => {
  return (
    <div className="max-w-7xl mx-auto flex justify-between">
      <div className="hero-content flex-col lg:flex-row">
        <div className="space-y-7 text-center lg:text-left">
          <h1 className="text-6xl font-bold">
            Build Your Ideal <br />
            <span className="inline-block bg-linear-to-r from-[#FF5722] via-[#rgba(216, 27, 126, 1)] to-[#7C3AED] bg-clip-text text-transparent">
              Development Stack
            </span>
          </h1>
          <p className="py-6 text-[#475569] text-2xl">
            Explore frontend, backend, database, and tooling options, <br />
            compare them side by side, and put together the stack that fits your
            <br /> next project.
          </p>
          <div className="flex gap-3 justify-center lg:justify-start">
            <button className="btn bg-linear-to-r from-[#FF5722] via-[#rgba(216, 27, 126, 1)] to-[#7C3AED] font-bold px-6 py-3.5 rounded-xl text-white">
              Explore Technologies
            </button>
            <button className="btn btn-outline border-amber-100 px-6 py-3.5 rounded-xl text-[#374151]">
              Learn More
            </button>
          </div>
        </div>
        <img alt="Tailwind CSS hero component" src={bannerImg} />
      </div>
    </div>
  );
};

export default Hero;
