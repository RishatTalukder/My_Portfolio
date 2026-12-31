import React from "react";
import { Tilt } from "react-tilt";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { technologies } from "../constants";

import { fadeIn, textVariant } from "../utils/motion";

import { SectionWrapper } from "../hoc";

const TechnologyCard = ({ index, name, icon }) => {
  return (
    <Tilt className="w-full xs:w-[170px]">
      <motion.div
        variants={fadeIn("right", "spring", 0.5 * index, 1)}
        className="w-full rounded-[18px] border border-white/10 bg-tertiary p-[1px] shadow-card"
      >
        <div
          options={{
            max: 20,
            scale: 1.04,
            speed: 450,
          }}
          className="flex min-h-[150px] flex-col items-center justify-center rounded-[17px] bg-black-200 px-5 py-6"
        >
          <img src={icon} alt={name} className="h-14 w-14 object-contain" />
          <h3 className="mt-4 text-center text-[16px] font-semibold text-white">
            {name}
          </h3>
        </div>
      </motion.div>
    </Tilt>
  );
};

const About = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>Introduction</p>
        <h2 className={styles.sectionHeadText}>Overview</h2>
      </motion.div>

      <motion.p
        variants={fadeIn("", "", 0.1, 1)}
        className="mt-4 max-w-3xl text-[17px] leading-[30px] text-secondary"
      >
        Serious Talk! Over six years of learning, I've built projects with machine-learning
        tools, Python frameworks, Node.js, and other development tools.
      </motion.p>
      <div className="mt-16 flex flex-wrap justify-center gap-5">
        {technologies.map((technology, index) => (
          <TechnologyCard key={technology.name} index={index} {...technology} />
        ))}
      </div>

      {/* Spinning technology balls temporarily removed:
      <motion.p ...>
        ...
      </motion.p>
      <div ...>...</div> */}
    </>
  );
};

export default SectionWrapper(About, "about");
