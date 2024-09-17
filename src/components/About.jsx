import React from "react";
// import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";
import { sefie } from "../assets";
import AnimatedText from "./AnimatedText/AnimatedText";

const ServiceCard = ({ index, title, icon }) => (
  <div className='xs:w-[50px] w-full'>
    <motion.div
      variants={fadeIn("right", "spring", index * 0.5, 0.75)}
      className='w-full green-pink-gradient p-[1px] rounded-[20px] shadow-card'
    >
      <div
        options={{
          max: 45,
          scale: 1,
          speed: 450,
        }}
        className='bg-tertiary rounded-[20px] py-5 px-12 min-h-[280px] flex justify-evenly items-center flex-col'
      >
        <img
          src={icon}
          alt='web-development'
          className='w-16 h-16 object-contain'
        />

        <h3 className='text-white text-[20px] font-bold text-center'>
          {title}
        </h3>
      </div>
    </motion.div>
  </div>
);

const About = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>Introduction</p>
        <div className="text-4xl">
          <AnimatedText text={'Overview'} />
        </div>
      </motion.div>

    <div className="flex flex-row items-start">
      <motion.p
        variants={fadeIn("", "", 0.1, 1)}
        className='mt-4 text-secondary text-[17px] max-w-xl leading-[40px] '
      >
        I am a professional and enthusiastic programmer in my daily life. 
        I am a quick learner with a self-learning attitude. I love to learn and explore new technologies and am passionate about problem-solving. 
        I love almost all the stacks of web application development and love to make the web more open to the world. 
        My core skill is based on JavaScript and I love to do most of the things using JavaScript.
        I'm a quick learner and collaborate closely with clients to
        create efficient, scalable, and user-friendly solutions that solve
        real-world problems. And I'm available for any kind of job opportunity that suits my skills and interests.
      </motion.p>
      <motion.p
        variants={fadeIn("", "", 0.1, 1)}
        className='mt-4 ml-40 text-secondary text-[17px] max-w-xl leading-[40px] '
      >
        <img
          src={sefie}
          alt='web-development'
          className='h-[400px] object-contain rounded-full'
        />
      </motion.p>
    </div>
    </>
  );
};

export default SectionWrapper(About, "about");