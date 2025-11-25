// ============ ICONS IMAGES ===================
import { FaFacebookSquare } from "react-icons/fa";
import { FaSquareXTwitter } from "react-icons/fa6";
import { FaInstagramSquare } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { IoMdMail } from "react-icons/io";
import { FaPhone } from "react-icons/fa6";
// =========== IMAGES PAGES ================
import Plant from "../assets/sora.jpg";


const Contact = () => {
  return (
    <>
      {/* ---MAIN PAGE--- */}
      <section
        className="relative bg-cover bg-center min-h-[60vh] bg-fixed rounded-br-[20%] flex items-center justify-center text-white"
        style={{ backgroundImage: `url(${Plant})` }}
      >
        <div className="absolute inset-0 bg-gray-600 rounded-br-[20%] opacity-80"></div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-7xl font-semibold mb-4">Contact🏝</h1>
          <p className="max-w-2xl mx-auto text-base md:text-xl text-gray-200">
            A contact us page is among the most important pages on your website.
            Clients & industry experts will look here to contact you.
          </p>
        </div>
      </section>

      {/* ---TEXT CONTENT--- */}
      <section>
        <div className="flex flex-col md:flex-row justify-center items-center py-16 md:py-20 gap-10 md:gap-40 bg-gray-50 px-6 text-center md:text-left">
          <h1 className="text-3xl md:text-5xl font-semibold">
            Getting in Touch Is Easy!
          </h1>
          <div>
            <p className="text-gray-800 leading-relaxed">
              Let them know you are here to answer all their queries and guide
              them easily.
            </p>

            <div className="flex text-2xl text-emerald-800 gap-5 justify-center md:justify-start mt-5 cursor-pointer">
              <FaFacebookSquare className="hover:scale-110" />
              <FaSquareXTwitter className="hover:scale-110" />
              <FaInstagramSquare className="hover:scale-110" />
            </div>
          </div>
        </div>
      </section>

      {/* ---FORM PAGE--- */}
      <div className="flex flex-col md:flex-row justify-center items-start py-20 gap-12 px-6">
        {/* LEFT CONTACT INFO */}
        <section className="md:w-1/3 w-full">
          <h1 className="text-3xl md:text-5xl font-semibold mb-5">
            Contact Details
          </h1>

          <div className="space-y-6 text-lg">
            <div>
              <FaLocationDot className="text-green-900 text-2xl" />
              <p>
                123 Fifth Avenue,
                <span className="block">New York, USA</span>
              </p>
            </div>

            <div>
              <IoMdMail className="text-green-900 text-2xl" />
              <h1 className="text-xl font-semibold">Mail Us</h1>
              <p>
                sales@example.com
                <span className="block">info@example.com</span>
              </p>
            </div>

            <div>
              <FaPhone className="text-green-900 text-2xl" />
              <h1 className="text-xl font-semibold">Call Us</h1>
              <p>
                +91-987-645-0123
                <span className="block">+91-987-645-0135</span>
              </p>
            </div>
          </div>
        </section>

        {/* FORM */}
        <section className="p-8 md:p-10 rounded-xl shadow-md w-full md:w-[50%] bg-white">
          <h2 className="text-3xl md:text-5xl font-semibold mb-6">
            Send Us a Message
          </h2>

          <form className="space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              className="border p-3 w-full rounded"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="border p-3 w-full rounded"
            />
            <input
              type="text"
              placeholder="Subject"
              className="border p-3 w-full rounded"
            />
            <textarea
              placeholder="Your Message"
              className="border p-3 w-full rounded h-32"
            ></textarea>

            <button className="bg-cyan-950 text-white px-8 py-3 rounded-full hover:bg-green-700 cursor-pointer text-xl w-full md:w-auto">
              Send
            </button>
          </form>
        </section>
      </div>

      {/* ---MAP--- */}
      <div className="w-full px-6 pb-20">
        <h1 className="text-3xl md:text-5xl font-bold flex justify-center mb-6">
          <FaLocationDot className="text-green-700 mr-2" /> Our Location
        </h1>

        <div className="flex justify-center">
          <iframe
            className="w-full md:w-[80%] h-[40vh] md:h-[60vh] rounded-2xl"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15697.925625386833!2d78.7898292445985!3d10.383286335879516!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b00782d25029679%3A0x4503e2d3b4a3897f!2sPudukkottai%2C%20Tamil%20Nadu%20622003%2C%20India!5e0!3m2!1sen!2sus!4v1760078208534!5m2!1sen!2sus"
          ></iframe>
        </div>
      </div>
    </>
  );
};

export default Contact;
