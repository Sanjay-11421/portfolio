import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github, Code2 } from "lucide-react";
import { Button } from "./ui/button";
import fit from "/fit.png";
import diary from "/diary.png";
import weather from "/weather.png";

interface Project {
  id: number;
  title: string;
  description: string;
  longDescription: string;
  tech: string[];
  image: string;
  liveUrl: string;
  githubUrl: string;
  featured: boolean;
}

const projects: Project[] = [
  {
    id: 1,
    title: "My-Diary",
    description:
      "MyDiary is a secure and user-friendly personal diary web application that allows users to write, edit, and manage daily journal entries",
    longDescription:
      "MyDiary is a secure and user-friendly personal diary web application that allows users to write, edit, and manage daily journal entries.",
    tech: ["React", "Node.js", "MongoDB", "Express", "Tailwindcss", "JWT"],
    image: diary,
    liveUrl: "https://my-diary-red.vercel.app/",
    githubUrl: "https://github.com/Sanjay-11421/MyDiary",
    featured: true,
  },
  {
    id: 2,
    title: "FitAuraX",
    description:
      "Responsive landing page for fitness enthusiasts with structured workout sections and animations",
    longDescription:
      "Responsive landing page for fitness enthusiasts with structured workout sections and animations",
    tech: ["TypeScript", "React", "Tailwindcss", "Framer motion"],
    image: fit,
    liveUrl: "https://fit-aura-x.vercel.app/",
    githubUrl: "https://github.com/Sanjay-11421/FitAuraX",
    featured: true,
  },
  {
    id: 3,
    title: "WeatherLy",
    description:
      "Displays real-time weather using OpenWeatherMap API with clean UI and error handling",
    longDescription:
      "Displays real-time weather using OpenWeatherMap API with clean UI and error handling.",
    tech: ["React", "Axios", "Tailwindcss"],
    image: weather,
    liveUrl: "https://weatherly-drab.vercel.app/",
    githubUrl: "https://github.com/Sanjay-11421/WeatherLy",
    featured: true,
  },
  /* {
    id: 4,
    title: "CodeSync IDE",
    description:
      "Collaborative code editor with real-time synchronization and AI assistance",
    longDescription:
      "A web-based IDE that enables real-time collaborative coding, features AI-powered code suggestions, and supports multiple programming languages with syntax highlighting.",
    tech: [
      "React",
      "Monaco Editor",
      "WebSockets",
      "Node.js",
      "OpenAI API",
      "Docker",
    ],
    image:
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600&h=400&fit=crop",
    liveUrl: "https://codesync-demo.com",
    githubUrl: "https://github.com/alexchen/codesync-ide",
    featured: false,
  }, */
];

const ProjectCard = ({
  project,
  index,
}: {
  project: Project;
  index: number;
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className={`cyber-border bg-surface/30 rounded-lg overflow-hidden hover-glow group ${
        project.featured ? "md:col-span-2" : ""
      }`}
    >
      <div className={`${project.featured ? "md:flex" : ""}`}>
        {/* Project Image */}
        <div
          className={`relative overflow-hidden ${
            project.featured ? "md:w-1/2" : ""
          }`}
        >
          <motion.img
            src={project.image}
            alt={project.title}
            className="w-full h-48 md:h-64 object-cover transition-transform duration-500 group-hover:scale-110"
            whileHover={{ scale: 1.05 }}
          />
          <div className="absolute inset-0 bg-gradient-glow opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>

        {/* Project Content */}
        <div
          className={`p-6 ${
            project.featured
              ? "md:w-1/2 md:flex md:flex-col md:justify-center"
              : ""
          }`}
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl md:text-2xl font-orbitron font-bold text-foreground">
              {project.title}
            </h3>
            {project.featured && (
              <span className="px-2 py-1 bg-gradient-cyber text-primary-foreground text-xs font-mono rounded">
                FEATURED
              </span>
            )}
          </div>

          <p className="text-muted-foreground mb-4 leading-relaxed">
            {project.featured ? project.longDescription : project.description}
          </p>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tech.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 bg-muted/50 text-primary text-xs font-mono rounded-full border border-primary/20"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-4">
            <Button
              variant="outline"
              size="sm"
              className="cyber-border border-primary/50 text-primary hover:bg-primary/10 font-mono"
              asChild
            >
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink className="mr-2 h-4 w-4" />
                Live Demo
              </a>
            </Button>

            <Button
              variant="outline"
              size="sm"
              className="cyber-border border-secondary/50 text-secondary hover:bg-secondary/10 font-mono"
              asChild
            >
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github className="mr-2 h-4 w-4" />
                Code
              </a>
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section id="projects" className="py-20 relative">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-orbitron font-bold mb-6 cyber-text-glow">
            Project Showcase
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A selection of projects that demonstrate my technical expertise and
            creative problem-solving
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center"
        >
          <p className="text-muted-foreground mb-6 font-mono">
            Want to see more of my work?
          </p>
          <Button
            className="cyber-border bg-gradient-cyber text-primary-foreground font-mono font-bold px-8 py-3"
            asChild
          >
            <a
              href="https://github.com/Sanjay-11421"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Code2 className="mr-2 h-5 w-5" />
              View All Projects on GitHub
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};
