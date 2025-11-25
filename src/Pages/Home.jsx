// ======= icons Page ========
import { FaPhoneAlt } from "react-icons/fa";
import { GiPalmTree, GiChestnutLeaf, GiPaperWindmill } from "react-icons/gi";
import { RiFlowerFill } from "react-icons/ri";
import { TiHeartFullOutline } from "react-icons/ti";
import { MdWaterDrop } from "react-icons/md";
import { IoPersonCircle} from "react-icons/io5";
// =========== card images ============
import hero from "../assets/gard3.jpg";
import hero2  from "../assets/img5.jpg";
import card1 from "../assets/lelaa.jpg";
import card2 from "../assets/menato.jpg";
import card3 from "../assets/person5.jpg";
import card4 from "../assets/person 8.jpg";
import card5 from "../assets/person2.jpg";
import card6 from "../assets/person7.jpg";
import card7 from "../assets/plant3.jpg";
// ========= Png images track ==========
import card8 from "../assets/village leaf.png";
import leaf from"../assets/leaf.png";
const Home = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section
        className="relative bg-cover bg-center min-h-[80vh] sm:h-screen flex items-center justify-center text-white bg-fixed"
        style={{ backgroundImage: `url(${hero})` }}
      >
        <div className="absolute inset-0 bg-black opacity-60"></div>

        <div className="relative z-10 px-4 sm:px-6 text-center max-w-3xl">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold mb-4 drop-shadow-lg">
            Welcome to <span>My Website🌱</span>
          </h1>
          <p className="text-base sm:text-lg md:text-2xl mb-8 text-gray-200">
            Breathe in the beauty of nature — it’s life’s purest therapy.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-2 text-sm">
            <FaPhoneAlt className="text-white text-xl sm:text-2xl" />
            <span className="text-lg sm:text-2xl">+91 98765 43210</span>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-12 sm:py-20 px-4 sm:px-6 text-center bg-blue-50">
        <h2 className="text-3xl sm:text-4xl font-bold text-green-700 mb-4">
          Who We Are
        </h2>
        <p className="text-gray-600 max-w-3xl mx-auto mb-8 text-base sm:text-lg">
          At
          <span className="font-semibold text-green-600 text-xl sm:text-2xl">
            My Website
          </span>
          , our garden isn’t just soil and seeds — it’s a living story of care,
          patience, and love.
        </p>
        <img
          src={hero2}
          alt="Team working"
          className="rounded-lg shadow-lg mx-auto w-full sm:w-[70%] md:w-[40%]"
        />
      </section>

      {/* Features Section */}
      <section className="py-12 sm:py-20 bg-white text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-green-950 mb-10 sm:mb-12">
          What We Offer🍃
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 sm:gap-10 px-4 sm:px-6 max-w-6xl mx-auto">
          {[
            { icon: <GiPalmTree />, title: "Trees" },
            { icon: <RiFlowerFill />, title: "Flowers" },
            { icon: <GiChestnutLeaf />, title: "Planet" },
            { icon: <TiHeartFullOutline />, title: "Life" },
            { icon: <GiPaperWindmill />, title: "Oxygen" },
            { icon: <MdWaterDrop />, title: "Water" },
          ].map((item, index) => (
            <div
              key={index}
              className="p-6 sm:p-8 rounded-lg shadow-md hover:shadow-lg transition"
            >
              <div className="text-3xl sm:text-5xl text-green-700 mx-auto mb-4 flex justify-center items-center">
                {item.icon}
              </div>
              <h3 className="text-xl sm:text-2xl font-semibold mb-2">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm sm:text-base">
                The garden is a place where time slows down and peace grows.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Image Section */}
      <section className="flex flex-col sm:flex-row justify-center items-center gap-6 sm:gap-10 px-4 py-10">
        <img
          src={card1}
          className="w-full sm:w-[40%] rounded-3xl shadow-2xl hover:scale-105 transition  cursor-pointer"
          alt="Image"
        />
        <img
          src={card2}
          className="w-full sm:w-[40%] rounded-3xl shadow-2xl hover:scale-105 transition cursor-pointer"
          alt="image"
        />
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-20 bg-green-900 text-center text-white rounded-none sm:rounded-2xl">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">
          Ready to Start With Us?
        </h2>
        <p className="text-base sm:text-lg mb-8">
          Let’s build something great together. Reach out today to start your
          journey!
        </p>
        <button className="px-8 sm:px-10 py-3 bg-white text-green-700 font-semibold rounded-full hover:bg-gray-100 transition cursor-pointer hover:scale-110">
          Contact Us
        </button>
      </section>
      {/* ---  LEAF PAGES--- */}
     
      <div className="flex justify-center items-center py-16">
        <img
          src={leaf}
          alt="leaf"
          className="w-48 md:w-80 rotate-108"
        />
      </div>
      {/* Testimonials */}
      <section className="w-full px-6 py-16">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-5xl font-semibold">
            What Our Clients Say
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mt-4">
            Let real testimonials do the speaking!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
          {[
            { img: card3,
               name: "Carmen Haas (Freelancer)" },
            {
              img:card4,
              name: "Pascal Haas (Entrepreneur)",
            },
            { img:card5,
               name: "Robert Berger (Manager)"
               },
            { img:card6,
               name: "Nadine Berger (Designer)"
               },
          ].map((p, i) => (
            <div key={i} className="bg-white shadow-md rounded-2xl p-8">
              <div className="flex justify-center mb-4">
                <img
                  src={p.img}
                  className="w-20 h-20 object-cover rounded-full"
                />
              </div>
              <p className="text-gray-600 text-sm md:text-lg leading-relaxed">
                If you are looking for some awesome, knowledgeable people to
                work with, these are the guys I highly recommend.
              </p>
              <p className="text-lg font-semibold mt-2 text-center">{p.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Q&A Section */}
      <section className="flex flex-col md:flex-row gap-6 sm:gap-10 p-6 sm:p-10 items-center ">
        <img
          src= {card7}
          className="w-full md:w-[45%] h-auto rounded-3xl "
          alt="image"
        />
        <div className="p-4 sm:p-8">
          <h2 className="text-2xl sm:text-3xl font-bold m-10 ">
            Questions & Answers
          </h2>
          <div className="space-y-4 text-base sm:text-lg font-semibold ">
            <div>
              <h3 className="font-bold text-lg sm:text-2xl m-10">
                Why should I choose your company?
              </h3>
              <p>We provide trust, passion, and proven excellence.</p>
            </div>
            <div>
              <h3 className="font-bold text-lg sm:text-2xl m-10">
                What kind of lawn maintenance?
              </h3>
              <p>Professional care for every garden — from soil to blossom.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final Section */}
      <section className="bg-white w-full h-screen flex flex-col md:flex-row justify-center items-center text-center md:text-left px-6 sm:px-10 py-10">
        <div className="md:w-1/2">
          <h1 className="text-3xl sm:text-5xl font-semibold mb-6">
            Let's Bring Nature Into Your Lovely House
          </h1>
          <p className="text-lg sm:text-2xl mb-6">
            Focus on the topic in the headline. Keep it short and attractive.
          </p>
          <button className="bg-cyan-950 text-white px-6 sm:px-8 py-3 rounded-full text-lg sm:text-2xl font-bold hover:bg-green-500 z">
            Get a Free Quote
          </button>
        </div>

        <img
          src={card8}
          alt="Nature"
          className="mt-10 md:mt-0 md:w-1/2 h-auto rounded-3xl"
        />
      </section>
    </div>
  );
};

export default Home;
