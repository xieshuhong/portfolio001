import React from "react";
import { motion } from "framer-motion";

import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";
import { sefie } from "../assets";
import AnimatedText from "./AnimatedText/AnimatedText";
import { styles } from "../styles";


const About = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
          <div className="pt-10">
               <motion.div variants={textVariant()}>
                  <p className={styles.sectionSubText}>Introduction</p>
                     <div className="text-4xl">
                         <AnimatedText text={'Overview'} />
                     </div>
                </motion.div>
          </div>
      </motion.div>

      <div className='mt-20 flex flex-col'>
        <div className="grid grid-cols-1 items-start lg:grid-cols-2 lg:gap-12 gap-y-8">
            <div className="order-2 lg:order-1 flex flex-col ml-5 items-start justify-center pb-20 md:pb-10">
              <div className="flex flex-row">
                  <motion.div variants={fadeIn("down", "", 0.2, 0.8)} className="-mt-10">
                              <div className='flex flex-col justify-center items-center mt-5'>
                                <div className='w-5 h-5 rounded-full bg-[#915EFF]' />
                                <div className='w-1 sm:h-80 h-40 violet-gradient' />
                              </div>  
                  </motion.div>
                    <motion.p
                        variants={fadeIn("up", "spring", 0.2, 1)}
                        className='text-secondary text-[17px] max-w-xl leading-[40px] text-white'
                    >
                        I am a professional and enthusiastic programmer in my daily life. 
                        I am a quick learner with a self-learning attitude. I love to learn and explore new technologies and am passionate about problem-solving. 
                        I love almost all the stacks of web application development and love to make the web more open to the world. 
                        My core skill is based on JavaScript and I love to do most of the things using JavaScript.
                        I'm a quick learner and collaborate closely with clients to
                        create efficient, scalable, and user-friendly solutions that solve
                        real-world problems. And I'm available for any kind of job opportunity that suits my skills and interests.
                    </motion.p>
               </div>
            </div>
            <div className="order-1 lg:order-2 sm:order-1 md:order-1 from-[#0d1224] relative">
                <motion.p
                  variants={fadeIn("", "", 0.1, 1)}
                  className='mt-4 ml-10 text-secondary text-[17px] max-w-xl leading-[40px] bg-[50%]'
                >
                  <img
                    src={sefie}
                    alt='web-development'
                    className='h-[400px] object-contain rounded-full opacity-80'
                  />
                </motion.p>
            </div>
          </div>
      </div>
    </>
  );

};

export default SectionWrapper(About, "about");