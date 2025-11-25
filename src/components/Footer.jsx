import { GiTreeBranch } from "react-icons/gi";
import { FaFacebookSquare } from "react-icons/fa";
import { FaSquareInstagram, FaSquareXTwitter } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="bg-lime-950 w-full text-white py-16 px-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

        <div className="text-center lg:text-left">
          <GiTreeBranch className="text-5xl mx-auto lg:mx-0 border" />
          <p className="mt-4 text-sm leading-relaxed">
            Tell people about what you’ve been doing, your experience and more
            awesome things that will entice them to know you more.
          </p>
        </div>

        <div className="text-center lg:text-left">
          <h2 className="text-2xl font-semibold mb-3">Contact Info</h2>
          <p className="text-sm">
            123 Fifth Avenue, New York – 10160,
            <br />USA
            <br />+1-410-555-0134
            <br />info@example.com
          </p>
        </div>

        <div className="text-center lg:text-left">
          <h2 className="text-2xl font-semibold mb-3">Service</h2>
          <p className="text-sm">Fertilization</p>
          <p className="text-sm">Shrub Planting</p>
          <p className="text-sm">Waste Disposal</p>
          <p className="text-sm">Garden Care</p>
          <p className="text-sm">Grass Cutting</p>
        </div>

        <div className="text-center lg:text-left">
          <h2 className="text-2xl font-semibold mb-3">Get In Touch</h2>
          <p className="text-sm mb-3">We'd love to connect with you.</p>
          <div className="flex gap-4 justify-center lg:justify-start">
            <FaFacebookSquare className="text-2xl cursor-pointer hover:scale-110" />
            <FaSquareInstagram className="text-2xl cursor-pointer hover:scale-110" />
            <FaSquareXTwitter className="text-2xl cursor-pointer hover:scale-110" />
          </div>
        </div>

      </div>

      <div className="mt-10">
        <hr className="border-gray-500" />
        <p className="text-center text-sm mt-4">
          © {new Date().getFullYear()} MyWebsite. Garden and Landscaping <br />
          <span className="text-sm">By Gardening & Landscaping.</span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
