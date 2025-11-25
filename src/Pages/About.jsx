// =========== ICONS PAGES ===============
import { RiPlantFill } from "react-icons/ri";
import {
  FaStar,
  FaTrophy,
  FaStopwatch,
  FaHandHoldingHeart,
} from "react-icons/fa";
import { AiFillExperiment } from "react-icons/ai";
import { FaCanadianMapleLeaf } from "react-icons/fa6";
// ============== HERO IMAGES ================
import hero from "../assets/plant3.jpg";
import card1 from "../assets/img6.jpg";
import card2 from "../assets/img3.jpg";
import card3 from "../assets/img5.jpg";
import card4 from "../assets/village leaf.png";


const About = () => {
  return (
    <>
      {/* HERO SECTION */}
      <section
        className="relative bg-cover bg-center h-[50vh] sm:h-[70vh] bg-fixed rounded-br-[20%] flex items-center justify-center text-white"
        style={{ backgroundImage: `url(${hero})` }}
      >
        <div className="absolute inset-0 bg-black rounded-br-[20%] opacity-60"></div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl sm:text-7xl font-semibold mb-4">About🍀</h1>
          <p className="max-w-xl mx-auto text-lg sm:text-xl text-gray-200">
            Tell people about what you've been doing and your journey.
          </p>
        </div>
      </section>

      {/* 3 CARDS */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-6 p-6">
        {[
          {
            icon: <RiPlantFill className="text-5xl text-amber-500" />,
            title: "Mission",
          },
          {
            icon: <FaStar className="text-5xl text-amber-500" />,
            title: "Vision",
          },
          {
            icon: <FaTrophy className="text-5xl text-amber-500" />,
            title: "Values",
          },
        ].map((item, i) => (
          <div key={i} className="p-6 bg-white rounded-xl shadow text-center">
            {item.icon}
            <h2 className="text-2xl font-bold mt-3">{item.title}</h2>
            <p className="text-lg">
              Share your core values and goals effectively.
            </p>
          </div>
        ))}
      </section>

      {/* SINGLE IMAGE */}
      <section className="flex justify-center items-center p-6">
        <img
          src={card1}
          alt="image"
          className="rounded-2xl w-full sm:w-[80%] max-h-[80vh] object-cover"
        />
      </section>

      {/* WHY CHOOSE US */}
      <section className="px-6 py-10">
        <div className="text-center mb-10">
          <h1 className="text-4xl sm:text-5xl font-semibold">Why Choose Us</h1>
          <p className="text-lg mt-3 text-gray-700">
            Benefits your customers get by choosing you.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: <FaStopwatch className="text-4xl text-amber-500" />,
              text: "Fastest Work",
            },
            {
              icon: <AiFillExperiment className="text-4xl text-amber-500" />,
              text: "High Skill",
            },
            {
              icon: <FaCanadianMapleLeaf className="text-4xl text-amber-500" />,
              text: "Clean Work",
            },
            {
              icon: <FaHandHoldingHeart className="text-4xl text-amber-500" />,
              text: "Care & Passion",
            },
          ].map((box, i) => (
            <div key={i} className="bg-white rounded-xl shadow p-6 text-center">
              {box.icon}
              <h3 className="text-xl font-bold mt-3">{box.text}</h3>
              <p className="text-gray-600">Short description here.</p>
            </div>
          ))}
        </div>
      </section>

      {/* DOUBLE IMAGE */}
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-6 p-6">
        <img
          src= {card2}
          alt="image"
          className="rounded-2xl w-full h-[40vh] sm:h-[60vh] object-cover hover:opacity-75"
        />
        <img
          src={card3}
          alt="image"
          className="rounded-2xl w-full h-[40vh] sm:h-[60vh] object-cover hover:opacity-75"
        />
      </section>

      {/* CALL TO ACTION */}
      <section className="bg-white w-full flex flex-col md:flex-row justify-center items-center text-center md:text-left px-6 sm:px-10 py-10">
        <div className="md:w-1/2">
          <h1 className="text-3xl sm:text-5xl font-semibold mb-6">
            Let's Bring Nature Into Your Lovely House
          </h1>
          <p className="text-lg sm:text-2xl mb-6">
            Keep it simple and attractive.
          </p>
          <button className="bg-cyan-950 text-white px-8 py-3 rounded-full text-lg sm:text-2xl font-bold hover:bg-green-500">
            Get a Free Quote
          </button>
        </div>

        <img
          src={card4}
          alt="Nature"
          className="mt-10 md:mt-0 md:w-1/2 h-auto rounded-3xl"
        />
      </section>
    </>
  );
};

export default About;
