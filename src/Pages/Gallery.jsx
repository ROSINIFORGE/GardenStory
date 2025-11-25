import Plant from "../assets/lelaa.jpg";
import img1 from "../assets/image2.jpg";
import img2 from "../assets/main3.jpg";
import img3 from "../assets/jiraya5.jpg";
import img4 from "../assets/gallery5.jpg";
import img5 from "../assets/mail2.jpg";
import img7 from "../assets/menato1.jpg";
import img8 from "../assets/village leaf.png";
const Gallery = () => {
  return (
    <section>
      <section
        className="relative bg-cover bg-center h-[70vh] bg-fixed rounded-br-[20%] flex items-center justify-center text-white"
        style={{ backgroundImage: `url(${Plant})` }}
      >
        <div className="absolute inset-0 bg-black rounded-br-[20%] opacity-80"></div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-3xl sm:text-7xl font-semibold mb-4">Gallery🦋 </h1>
          <p className="max-w-2xl mx-auto text-lg m:text-xl text-gray-200">
            Tell people about what you've been doing. This is your chance to
            flaunt your capabilities and encourage them to read further..
          </p>
        </div>
      </section>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-10 m-20  py-10">
        <div className="relative overflow-hidden rounded-lg shadow-md group">
          <img
            src={img1}
            alt="Gallery Image 1"
            className="w-full h-auto object-cover transition-transform group-hover:scale-110"
          />
        </div>
        {/* ---IMAGE ONE--- */}
        <div className="relative overflow-hidden rounded-lg shadow-md group">
          <img
            src={img2}
            alt="Gallery Image 3"
            className="w-full h-auto object-cover transition-transform group-hover:scale-110"
          />
        </div>
        <div className="relative overflow-hidden rounded-lg shadow-md group">
          <img
            src={img3}
            alt="Gallery Image 3"
            className="w-full h-auto object-cover transition-transform group-hover:scale-110"
          />
        </div>
        <div className="relative overflow-hidden rounded-lg shadow-md group">
          <img
            src={img4}
            alt="Gallery Image 4"
            className="w-full h-[65vh] object-cover transition-transform group-hover:scale-110"
          />
        </div>
        <div className="relative overflow-hidden rounded-lg shadow-md group">
          <img
            src={img5}
            alt="Gallery Image 4"
            className="w-full h-[65vh] object-cover transition-transform group-hover:scale-110"
          />
        </div>
        <div className="relative overflow-hidden rounded-lg shadow-md group">
          <img
            src={img7}
            alt="Gallery Image 4"
            className="w-full h-[65vh] object-cover transition-transform group-hover:scale-110"
          />
        </div>
      </div>
      {/* ---FINALL PAGE--- */}
      <section className="bg-white w-full h-screen flex flex-col md:flex-row justify-center items-center text-center md:text-left px-6 sm:px-10 py-10">
        <div className="md:w-1/2">
          <h1 className="text-3xl sm:text-5xl font-semibold mb-6">
            Let's Bring Nature Into Your Lovely House
          </h1>
          <p className="text-lg sm:text-2xl mb-6">
            Focus on the topic in the headline. Keep it short and attractive.
          </p>
          <button className="bg-cyan-950 text-white px-6 sm:px-8 py-3 rounded-full text-lg sm:text-2xl font-bold hover:bg-green-500 cursor-pointer hover:scale-110">
            Get a Free Quote
          </button>
        </div>

        <img
          src={img8}
          alt="Nature"
          className="mt-10 md:mt-0 md:w-1/2 h-auto rounded-3xl"
        />
      </section>
    </section>
  );
};

export default Gallery;
