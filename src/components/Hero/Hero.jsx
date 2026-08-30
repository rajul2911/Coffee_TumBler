import React, { useState } from "react";
import BgImage from "../../assets/bg-slate.png";
import Coffee from "../../assets/black.png";
import Navbar from "../Navbar/Navbar";
import { AnimatePresence, motion } from "motion/react";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

const bgImage = {
  backgroundImage: `url(${BgImage})`,
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
};

const Hero = () => {
  const [SideBar, setSideBar] = useState(false);
  return (
    <main style={bgImage}>
      <section className=" relative min-h-[750px] w-full">
        <div className="container">
          {/* NavBar Section */}
          <Navbar SideBar={SideBar} setSideBar={setSideBar} />

          {/* Hero Section */}
          <div className="grid grid-cols-1 md:grid-col-2 lg:grid-cols-3 place-items-center min-h-[850px]">
            {/* Text content section */}

            <div className="text-light-orange mt-[100px] md:mt-0 p-4 space-y-28">
              <motion.h1
                initial={{ opacity: 0, y: -200 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 100,
                  damping: 10,
                  delay: 1,
                }}
                className="text-7xl font-bold leading-tight ml-14"
              >
                Blvck Tumbler
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: -200 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 100,
                  damping: 10,
                  delay: 1.2,
                }}
                className="relative"
              >
                <div className="relative z-10 space-y-4">
                  <h1 className="text-2xl">Black Lifestyle Lovers</h1>
                  <h1 className="text-sm opacity-55 leading-loose">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Rem
                    odio illum placeat quidem, quisquam iste hic cum est,
                    similique rerum minus quae velit modi commodi cumque
                    voluptatibus iusto architecto. Hic.
                  </h1>
                </div>

                <div className="absolute -top-6 -left-10 w-[250px] h-[190px] bg-gray-700/25 "></div>
              </motion.div>
            </div>

            {/* Hero Image section */}

            <div className="relative ">
              <motion.img
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 100,
                  damping: 10,
                  delay: 0.4,
                }}
                src={Coffee}
                alt=""
                className="relative z-40 h-[400px] md:h-[700px] img-shadow"
              />

              {/* Orange circle ring */}
              <div>
                <motion.div
                  initial={{ opacity: 0, y: 100 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{
                    type: "spring",
                    stiffness: 100,
                    damping: 10,
                    delay: 0.8,
                  }}
                  className="h-[180px] w-[180px] absolute top-24 -right-16 border-primary border-[20px] rounded-full z-10"
                />

                {/* Big Text section */}

                <motion.div
                  initial={{ opacity: 0, x: -100 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{
                    type: "spring",
                    stiffness: 100,
                    damping: 10,
                    delay: 0.8,
                  }}
                  className="absolute -top-5 left-[350px] z-[1]"
                >
                  <h1 className="text-[140px] scale-150 font-bold text-dark-gray/40 leading-none">
                    Blavk Tumbler{" "}
                  </h1>
                </motion.div>
              </div>
            </div>

            {/* third div section */}
            <div className="hidden lg:block">
              <motion.div
                initial={{ opacity: 0, y: -200 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 100,
                  damping: 10,
                  delay: 1.2,
                }}
                className="text-light-orange mt-[100px] md:mt-0 p-4 space-y-28"
              >
                <h1 className="opacity-0 text-7xl font-bold leading-tight ml-14">
                  Blvck Tumbler
                </h1>

                <div className="relative">
                  <div className="relative z-10 space-y-4">
                    <h1 className="text-2xl">Blvck Tumbler</h1>
                    <h1 className="text-sm opacity-55 leading-loose">
                      Lorem ipsum dolor sit amet consectetur adipisicing elit.
                      Rem odio illum placeat quidem, quisquam iste hic cum est,
                      similique rerum minus quae velit modi commodi cumque
                      voluptatibus iusto architecto. Hic.
                    </h1>
                  </div>

                  <div className="absolute -top-6 -right-10 w-[250px] h-[190px] bg-darkGray/50" />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
        {/* SideBar Menu section */}
        <AnimatePresence>
          {SideBar && (
            <motion.div
              initial={{ x: "100%", opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: "100%", opacity: 0 }}
              transition={{
                type: "spring",
                stiffness: 100,
                damping: 15,
              }}
              className="absolute top-0 right-0 w-[140px] h-full bg-gradient-to-b from-primary/80 to-primary-dark/80 backdrop-blur-sm z-50"
            >
              <div className="w-full h-full flex justify-center items-center">
                <div className="flex flex-col justify-center items-center gap-6 text-white">
                  {/* Line */}
                  <div className="w-[1px] h-[70px] bg-white" />

                  {/* Social Icons */}
                  <div className="inline-block p-2 rounded-full cursor-pointer border border-white">
                    <FaFacebookF className="text-2xl" />
                  </div>
                  <div className="inline-block p-2 rounded-full cursor-pointer border border-white">
                    <FaTwitter className="text-2xl" />
                  </div>
                  <div className="inline-block p-2 rounded-full cursor-pointer border border-white">
                    <FaInstagram className="text-2xl" />
                  </div>
                  <div className="w-[1px] h-[70px] bg-white" />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </main>
  );
};

export default Hero;
