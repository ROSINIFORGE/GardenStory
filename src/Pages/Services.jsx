import Image from "../assets/sasuke.jpg";
import image1 from "../assets/shino.jpg";
import image2 from "../assets/leaf.png";
import image3 from "../assets/person5.jpg";
import image4 from "../assets/sasuke.jpg";
import image5 from "../assets/person2.jpg";
import image6 from "../assets/person7.jpg";
import image7 from "../assets/village leaf.png";
// ============ ICONS IMAGES =============
import { FaSprayCan } from "react-icons/fa";
import { TbPlant2 } from "react-icons/tb";
import { FaScissors } from "react-icons/fa6";
import { RiDeleteBin6Fill } from "react-icons/ri";
import { TiStarburst } from "react-icons/ti";
import { FaLeaf } from "react-icons/fa";

const Services = () => {
  return (
    <>
      {/* HEADER */}
      <section
        className="relative bg-cover bg-center min-h-[60vh] md:h-[70vh] rounded-br-[20%] flex items-center justify-center text-white bg-fixed"
        style={{ backgroundImage: `url(${Image})` }}
      >
        <div className="absolute inset-0 bg-black/60 rounded-br-[20%]"></div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-6xl font-semibold mb-3">Services🌾</h1>
          <p className="text-base md:text-xl max-w-2xl">
            A brief introduction of your services. Make it attractive so users
            get engaged.
          </p>
        </div>
      </section>

      {/* IMAGE + ICON LIST */}
      <section className="flex flex-col md:flex-row items-center justify-center gap-10 px-6 py-16">
        <img
          src={image1}
          alt="service"
          className="w-full md:w-[40%] rounded-2xl object-cover"
        />

        <div className="grid grid-cols-2 gap-8 md:gap-10">
          {[
            { icon: <FaSprayCan />, title: "Fertilization" },
            { icon: <TbPlant2 />, title: "Shrub Planting" },
            { icon: <FaScissors />, title: "Grass Cutting" },
            { icon: <RiDeleteBin6Fill />, title: "Waste Disposal" },
            { icon: <TiStarburst />, title: "Certified Experts" },
            { icon: <FaLeaf />, title: "Garden Care" },
          ].map((item, i) => (
            <div key={i}>
              <div className="text-3xl text-emerald-700 mb-1">{item.icon}</div>
              <h1 className="text-xl md:text-2xl font-bold">{item.title}</h1>
              <p className="text-sm md:text-base text-gray-600">
                A line about the service you've mentioned above.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* PLANT IMAGE */}
      <div className="flex justify-center items-center py-16">
        <img
          src={image2}
          alt="leaf"
          className="w-48 md:w-80 rotate-108"
        />
      </div>

      {/* TESTIMONIALS */}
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
            { img:image3,
               name: "Carmen Haas (Freelancer)" },
            {
              img:image4,
              name: "Pascal Haas (Entrepreneur)",
            },
            { img:image5,
               name: "Robert Berger (Manager)"
               },
            { img:image6,
               name: "Nadine Berger (Designer)" },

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

      {/* FINAL CTA */}
      <div className="bg-white py-16 px-6 text-center md:text-left">
        <section className="flex flex-col md:flex-row justify-center items-center gap-10">
          <div className="md:w-1/2">
            <h1 className="text-3xl md:text-5xl font-semibold mb-6">
              Let's Bring Nature Into Your Lovely House
            </h1>
            <p className="text-lg md:text-2xl mb-6">
              Focus on the topic in the headline. Keep it short and attractive.
            </p>
            <button className="bg-cyan-900 text-white px-6 md:px-8 py-3 rounded-full text-lg md:text-2xl hover:bg-green-600 hover:scale-105 transition">
              Get a Free Quote
            </button>
          </div>

          <img
            src={image7}
            alt="Nature"
            className="w-full md:w-1/2 rounded-2xl"
          />
        </section>
      </div>
    </>
  );
};

export default Services;
