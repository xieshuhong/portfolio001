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
                        variants={fadeIn("up", "spring", 0.2, 0.7)}
                        className='text-[17px] max-w-xl leading-[40px] text-white ml-3'
                    >
                      I am an enthusiastic programmer with a passion for learning and problem-solving,
                      and a quick learner with a strong self-learning attitude, always eager to explore new technologies. 
                      My expertise spans various stacks of web and mobile application development, and I am dedicated to making them more accessible and open to the world. 
                      My core skills include JavaScript, Java, Python, and C#, and I enjoy leveraging these languages to create innovative solutions. 
                      I collaborate closely with clients to develop efficient, scalable, and user-friendly solutions that address real-world problems. 
                      I am open to job opportunities that align with my skills and interests.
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
                    className='h-[400px] object-contain rounded-full opacity-70'
                  />
                </motion.p>
            </div>
          </div>
      </div>
    </>
  );

};

export default SectionWrapper(About, "about");