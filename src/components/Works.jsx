import React, { lazy, Suspense } from "react";

import { Tilt } from "react-tilt";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { SectionWrapper } from "../hoc";

import { fadeIn, textVariant } from "../utils/motion";

const WebClassifier = lazy(() => import("./WebClassifier"));

const playlists = [
  {
    name: "Deep Learning with TensorFlow",
    description:
      "A deep-learning playlist covering TensorFlow concepts and practical model-building workflows.",
    url: "https://www.youtube.com/playlist?list=PLEqtcdZkmHUc",
    repository:
      "https://github.com/RishatTalukder/Deep_Learning_With_Tensorflow",
    thumbnail: "/playlists/deep-learning.jpg",
    accent: "from-[#56ccf2] to-[#804dee]",
  },
  {
    name: "Machine Learning Course",
    description:
      "A machine-learning playlist with lessons for building a stronger foundation in ML.",
    url: "https://www.youtube.com/playlist?list=PLvT67qI_dN-LtPXrhQQ98C3e5pmD1Pf7D",
    repository:
      "https://github.com/RishatTalukder/Machine-Learning-Zero-to-Hero",
    thumbnail: "/playlists/machine-learning.jpg",
    accent: "from-[#804dee] to-[#ec008c]",
  },
  {
    name: "React Series",
    description:
      "A React playlist exploring modern components, application structure, and frontend development.",
    url: "https://www.youtube.com/playlist?list=PLvT67qI_dN-LPi-_6sTrxdqdKvMGeEh8N",
    repository: "https://github.com/RishatTalukder/learning_react",
    thumbnail: "/playlists/react.jpg",
    accent: "from-[#11998e] to-[#56ccf2]",
  },
  {
    name: "Full Python Course for Beginners",
    description:
      "A complete Python programming course in Bangla, from the fundamentals through advanced concepts.",
    url: "https://www.youtube.com/playlist?list=PLvT67qI_dN-IgjbvPPTFuF-TNP6AoTg1I",
    repository: "https://github.com/RishatTalukder/python_101",
    thumbnail: "/playlists/python-beginners.jpg",
    accent: "from-[#11998e] to-[#56ccf2]",
  },
  {
    name: "FastAPI + React.js",
    description:
      "A full-stack web development course building applications with React.js and FastAPI.",
    url: "https://www.youtube.com/playlist?list=PLvT67qI_dN-LwFrj6zCCdWbu8t7McTy8c",
    repository: "https://github.com/RishatTalukder/Mastering_FastAPI_And_React",
    thumbnail: "/playlists/fastapi-react.jpg",
    accent: "from-[#56ccf2] to-[#804dee]",
  },
  {
    name: "LeetCode Grind75",
    description:
      "A beginner-friendly problem-solving series covering the Grind75 list with Python.",
    url: "https://www.youtube.com/playlist?list=PLvT67qI_dN-Kw6blM4WJG1VgUk6ahvQp0",
    repository: "https://github.com/RishatTalukder/Problem_solving",
    thumbnail: "/playlists/grind75.jpg",
    accent: "from-[#804dee] to-[#ec008c]",
  },
];

const PlaylistCard = ({
  index,
  name,
  description,
  url,
  repository,
  thumbnail,
  accent,
}) => (
  <motion.div variants={fadeIn("up", "spring", 0.15 * index, 0.8)}>
    <Tilt
      options={{ max: 18, scale: 1.02, speed: 450 }}
      className="h-full rounded-2xl border border-white/10 bg-tertiary p-5 shadow-card"
    >
      <a
        href={url}
        target="_blank"
        rel="noreferrer"
        aria-label={`Open ${name} YouTube playlist`}
        className="group block"
      >
        <div className="relative h-[210px] overflow-hidden rounded-2xl bg-tertiary">
          <img
            src={thumbnail}
            alt={`${name} YouTube playlist thumbnail`}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/5" />
          <div
            className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${accent}`}
            aria-hidden="true"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-black/55 text-white shadow-xl backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="ml-1 h-8 w-8 fill-current"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </div>
          <span className="absolute bottom-4 right-4 rounded-full border border-white/20 bg-black/40 px-3 py-1 text-[12px] font-medium text-white backdrop-blur-sm">
            YouTube playlist
          </span>
        </div>

        <div className="mt-5">
          <h3 className="text-[24px] font-bold text-white">{name}</h3>
          <p className="mt-2 text-[14px] leading-6 text-secondary">
            {description}
          </p>
        </div>
      </a>
      <a
        href={repository}
        target="_blank"
        rel="noreferrer"
        aria-label={`Open ${name} GitHub repository`}
        className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-3 py-2 text-[13px] font-medium text-[#dfd9ff] transition-colors hover:border-[#804dee] hover:text-white"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-4 w-4 fill-current"
        >
          <path d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.34-3.79-1.34-.51-1.3-1.25-1.64-1.25-1.64-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1.01 1.72 2.64 1.22 3.28.93.1-.73.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.16-3.02-.12-.29-.5-1.43.11-2.98 0 0 .95-.31 3.1 1.15a10.7 10.7 0 0 1 5.64 0c2.15-1.46 3.1-1.15 3.1-1.15.61 1.55.23 2.69.11 2.98.72.79 1.16 1.79 1.16 3.02 0 4.32-2.63 5.27-5.14 5.55.4.35.76 1.04.76 2.1v3.11c0 .3.21.65.78.54A11.2 11.2 0 0 0 12 .8Z" />
        </svg>
        View repository
      </a>
    </Tilt>
  </motion.div>
);

const Works = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <h2 className={styles.sectionHeadText}>Projects</h2>
      </motion.div>

      <div className="w-full flex">
        <motion.p
          variants={fadeIn("", "", 0.1, 1)}
          className="mt-3 text-secondary text-[17px] max-w-3xl leading-[30px]"
        >
          You don't wanna read how great I am at making stuff. But I really want
          to flex. How to be humble while flexing? I don't know. But I'll try my
          best.
        </motion.p>
      </div>

      <Suspense fallback={null}>
        <WebClassifier />
      </Suspense>

      <motion.div variants={textVariant()} className="mt-20">
        <p className={styles.sectionSubText}>Learn with me</p>
        <h3 className={styles.sectionHeadText}>Free YouTube Courses</h3>
      </motion.div>

      <motion.p
        variants={fadeIn("", "", 0.1, 1)}
        className="mt-3 max-w-3xl text-[17px] leading-[30px] text-secondary"
      >
        All of these are my free courses on YouTube, and each one has a lot of
        projects. Please check out the GitHub repositories.
      </motion.p>

      <motion.div
        variants={fadeIn("up", "spring", 0.2, 0.9)}
        className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3"
      >
        {playlists.map((playlist, index) => (
          <PlaylistCard key={playlist.url} index={index} {...playlist} />
        ))}
      </motion.div>
    </>
  );
};

export default SectionWrapper(Works, "work");
