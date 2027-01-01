
import { motion, useTransform } from "motion/react"
import { projectData } from "../Data/Projects"

const CARD_WIDTH = 800;
const CARD_HEIGHT = 500;
const CARD_GAP_X = 80;
const CARD_GAP_Y = 45;

const ProjectCard = ({ project, index, scrollYProgress, centerX, centerY }) => {

  const cardStart = index / projectData.length;
  const cardEnd = (index + 1) / projectData.length;

  // Starting position of each card in the diagonal staircase
  const cardX = index * CARD_GAP_X;
  const cardY = (projectData.length - 1 - index) * CARD_GAP_Y;

  // Distance each card needs to travel to reach the center
  const moveX = centerX - cardX;
  const moveY = centerY - cardY;

  const cardXPosition = useTransform(
    scrollYProgress,
    [cardStart, cardEnd],
    [0, moveX]
  );

  const cardYPosition = useTransform(
    scrollYProgress,
    [cardStart, cardEnd],
    [0, moveY]
  );

  return (
    <motion.div
      className="absolute project-card w-200 h-125"
      style={{
        left: `${cardX}px`,
        top: `${cardY}px`,
        x: cardXPosition,
        y: cardYPosition,
        zIndex: index
      }}
    >

      <div className="relative h-full w-full text-white overflow-hidden rounded-2xl">

        <img
          src={project.image}
          alt={project.name}
          className="project-image w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-linear-to-t from-black via-transparent"></div>

        <div className="project-info absolute inset-0 flex flex-col justify-between p-10">

          <div className="flex gap-2 jetbrains-font text-xs tracking-widest text-white/60">
            <p>{project.type}</p>
            <p>•</p>
            <p>{project.year}</p>
          </div>

          <div>

            <h2 className="heading-font text-[60px]">
              {project.name}
            </h2>

            <p className="main-font text-[16px] text-white/60 max-w-lg line-clamp-3 mb-4">
              {project.description}
            </p>

            <div className="flex gap-2">
              {project.technologies.map((technology, techIndex) => (
                <span
                  key={techIndex}
                  className="jetbrains-font font-medium text-sm text-white/90 bg-white/15 backdrop-blur-sm px-3 py-1.5 rounded-full"
                >
                  {technology}
                </span>
              ))}
            </div>

          </div>

        </div>

      </div>

    </motion.div>
  )
}


const ProjectCards = ({ scrollYProgress }) => {

  // Calculate the total dimensions needed by the staircase
  const stageWidth = CARD_WIDTH + (projectData.length - 1) * CARD_GAP_X;
  const stageHeight = CARD_HEIGHT + (projectData.length - 1) * CARD_GAP_Y;

  // Calculate the center of the stage
  const centerX = (stageWidth - CARD_WIDTH) / 2;
  const centerY = (stageHeight - CARD_HEIGHT) / 2;

  return (
    <div className="w-full h-full flex items-center justify-center">

      <div
        className="relative shrink-0"
        style={{
          width: `${stageWidth}px`,
          height: `${stageHeight}px`
        }}
      >

        {projectData.map((project, index) => (
          <ProjectCard
            key={project.name}
            project={project}
            index={index}
            scrollYProgress={scrollYProgress}
            centerX={centerX}
            centerY={centerY}
          />
        ))}

      </div>

    </div>
  )
}

export default ProjectCards
