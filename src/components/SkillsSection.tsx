import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  SiReact,
  SiTypescript,
  SiNextdotjs,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiPostgresql,
  SiGit,
  SiDocker,
  SiAmazon,
  SiRedux,
  SiGraphql,
  SiJest,
  SiCypress,
  SiPrisma,
  SiRedis,
  SiSocketdotio,
  SiKubernetes,
  SiGithubactions,
  SiPostman,
} from "react-icons/si";

interface Skill {
  name: string;
  icon: JSX.Element;
  category: string;
}

const skills: Skill[] = [
  // Frontend
  { name: "React.js", icon: <SiReact size={28} />, category: "Frontend" },
  {
    name: "TypeScript",
    icon: <SiTypescript size={28} />,
    category: "Frontend",
  },
  /*   { name: "Next.js", icon: <SiNextdotjs size={28} />, category: "Frontend" }, */
  {
    name: "Tailwind CSS",
    icon: <SiTailwindcss size={28} />,
    category: "Frontend",
  },

  // Backend
  { name: "Node.js", icon: <SiNodedotjs size={28} />, category: "Backend" },
  { name: "Express.js", icon: <SiExpress size={28} />, category: "Backend" },
  { name: "MongoDB", icon: <SiMongodb size={28} />, category: "Backend" },
  { name: "PostgreSQL", icon: <SiPostgresql size={28} />, category: "Backend" },

  // Tools
  { name: "Git", icon: <SiGit size={28} />, category: "Tools" },
  /*   { name: "Docker", icon: <SiDocker size={28} />, category: "Tools" }, */
  { name: "Postman", icon: <SiPostman size={28} />, category: "Tools" },
  { name: "Redux Toolkit", icon: <SiRedux size={28} />, category: "Tools" },
];

/* const extraTools: Skill[] = [
  { name: "GraphQL", icon: <SiGraphql size={22} />, category: "Extra" },
  { name: "Jest", icon: <SiJest size={22} />, category: "Extra" },
  { name: "Cypress", icon: <SiCypress size={22} />, category: "Extra" },
  { name: "Prisma", icon: <SiPrisma size={22} />, category: "Extra" },
  { name: "Redis", icon: <SiRedis size={22} />, category: "Extra" },
  { name: "Socket.io", icon: <SiSocketdotio size={22} />, category: "Extra" },
  { name: "Kubernetes", icon: <SiKubernetes size={22} />, category: "Extra" },
  {
    name: "GitHub Actions",
    icon: <SiGithubactions size={22} />,
    category: "Extra",
  },
]; */

const SkillTile = ({ skill }: { skill: Skill }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="flex items-center space-x-4 p-4 rounded-lg cyber-border bg-surface/30 hover-glow transition"
    >
      <div className="text-primary">{skill.icon}</div>
      <span className="text-foreground font-mono">{skill.name}</span>
    </motion.div>
  );
};

export const SkillsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const categories = ["Frontend", "Backend", "Tools"];

  return (
    <section id="skills" className="py-20 relative">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-orbitron font-bold mb-6 cyber-text-glow">
            Technical Arsenal
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Technologies and tools I use to bring ideas to life
          </p>
        </motion.div>

        {categories.map((category, categoryIndex) => (
          <motion.div
            key={category}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: categoryIndex * 0.2 }}
            className="mb-12"
          >
            <h3 className="text-2xl font-orbitron font-bold text-secondary mb-6 text-center md:text-left">
              {category}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {skills
                .filter((skill) => skill.category === category)
                .map((skill) => (
                  <SkillTile key={skill.name} skill={skill} />
                ))}
            </div>
          </motion.div>
        ))}

        {/* Extra Tools Section */}
        {/* <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <h3 className="text-xl font-mono text-primary mb-8">
            Also experienced with
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {extraTools.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, scale: 0 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.3, delay: 1 + index * 0.1 }}
                className="px-4 py-2 bg-surface/50 cyber-border rounded-lg text-sm font-mono text-muted-foreground hover:text-primary transition-colors flex items-center space-x-2"
              >
                <span className="text-primary">{skill.icon}</span>
                <span>{skill.name}</span>
              </motion.div>
            ))}
          </div>
        </motion.div> */}
      </div>
    </section>
  );
};
