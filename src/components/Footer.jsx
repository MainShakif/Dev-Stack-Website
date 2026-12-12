import logo from "../assets/logo-text.png";
const Footer = () => {
  return (
    <footer className="p-20 sm:p-5 my-25">
      {/* top part */}
      <section className="grid grid-cols-1 sm:grid-cols-4 gap-8 max-w-7xl mx-auto text-center sm:text-left justify-items-center md:justify-items-stretch">
        <div className="space-y-4 flex flex-col items-center sm:items-start">
          <img className="w-25 h-auto" src={logo} />
          <p>
            Curated tools, technologies, and resources for developers building
            <br />
            modern software.
          </p>
          <div className="flex gap-4 text-bold">
            <a className="link link-hover font-semibold">Github</a>
            <a className="link link-hover font-semibold">Twitter</a>
            <a className="link link-hover font-semibold">Linkedin</a>
          </div>
        </div>
        <div className="space-y-3 hidden md:block">
          <h3 className="font-bold">PRODUCT</h3>
          <div className="flex flex-col gap-4">
            <a className="link link-hover">Home</a>
            <a className="link link-hover">Technologies</a>
            <a className="link link-hover"> Projects</a>
          </div>
        </div>
        <div className="space-y-3 hidden md:block">
          <h3 className="font-bold">COMPANY</h3>
          <div className="flex flex-col gap-4">
            <a className="link link-hover">About</a>
            <a className="link link-hover">Contact</a>
            <a className="link link-hover">Careers</a>
          </div>
        </div>
        <div className="space-y-3 hidden md:block">
          <h3 className="font-bold">LEGAL</h3>
          <div className="flex flex-col gap-4">
            <a className="link link-hover">PrivacyPolicy</a>
            <a className="link link-hover">Terms of Service</a>
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* bottom part */}
      <div>
        <div className="flex justify-between max-w-7xl mx-auto">
          <h4 className="text-[#94A3B8]">
            @2026 Dev Stack. All rights reserved
          </h4>
          <div className="flex gap-4">
            <span className="text-[#94A3B8]">Privacy</span>
            <span className="text-[#94A3B8]">Terms</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
