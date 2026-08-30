import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaPhone,
  FaTelegram,
} from "react-icons/fa";
import { FaMapLocation } from "react-icons/fa6";
import credit from "../../assets/website/credit-cards.webp";
import { motion } from "motion/react";

const Footer = () => {
  return (
    <div className="bg-gradient-to-r from-primary to-primary-dark pt-12 pb-8 text-white">
      <div className="container">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {/* Company Details Section */}
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="space-y-6"
          >
            <h1 className="text-3xl font-bold uppercase">Coders Cafe</h1>
            <p className="text-sm max-w-[300px]">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit
              laborum cum reiciendis at nam.
            </p>
            <div>
              <p className="flex items-center gap-2">
                <FaPhone />
                +91-9714151723
              </p>
              <p className="flex items-center gap-2 mt-2">
                {" "}
                <FaMapLocation /> Noida UttarPradesh
              </p>
            </div>
          </motion.div>

          {/* Footer Links Section */}

          <motion.div
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{once:"true",amount:0.5}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="space-y-6"
          >
            <h1 className="text-3xl font-bold">Quick Links</h1>

            <div className="grid grid-cols-2 gap-3">
              {/* First Column Section */}

              <div>
                <ul className="space-y-2">
                  <li>Home</li>
                  <li>About</li>
                  <li>Contact Us</li>
                  <li>Privacy Policy</li>
                </ul>
              </div>

              {/* Second Column Section */}
              <div>
                <ul className="space-y-2">
                  <li>Home</li>
                  <li>About</li>
                  <li>Contact Us</li>
                  <li>Privacy Policy</li>
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Social Links Section */}

          <div className="space-y-6">
            <h1 className="text-3xl font-bold">Follow Us</h1>

            <div className="flex items-center gap-3">
              <FaFacebookF className="text-3xl hover:scale-105 duration-300" />
              <FaInstagram className="text-3xl hover:scale-105 duration-300" />
              <FaTwitter className="text-3xl hover:scale-105 duration-300" />
              <FaTelegram className="text-3xl hover:scale-105 duration-300" />
            </div>

            <div>
              <h1 className="text-xl font-semibold mb-2">Payment Methods</h1>
              <img src={credit} alt="credit cards" className="w-[80%]" />
            </div>
          </div>
        </div>

        {/* Copyright Section */}
        <p className="text-white text-center mt-8 pt-8  border-t-2">
          Copyright &copy; 2026 Company Name. All Right Reserved
        </p>
      </div>
    </div>
  );
};

export default Footer;
