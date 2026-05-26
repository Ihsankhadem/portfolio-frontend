import { Link } from "react-router-dom";

function ProjectCard({ project }) {
  return (
    <Link
      to={`/projects/${project.id}`}
      className="block bg-white border border-slate-100 rounded-2xl p-5 shadow-sm hover:shadow-xl transition duration-300"
    >

      {/* IMAGE */}
      <img
        src={project.image_url}
        alt={project.title}
        className="w-full h-48 object-cover rounded-xl"
      />

      {/* TITLE */}
      <h2 className="text-2xl font-bold mt-4 text-slate-800">
        {project.title}
      </h2>

      {/* DESCRIPTION */}
      <p className="mt-2 text-slate-600 line-clamp-3">
        {project.description}
      </p>

      {/* TECH STACK */}
      <div className="flex flex-wrap gap-2 mt-4">
        {project.tech_stack?.split(",").map((tech, index) => (
          <span
            key={index}
            className="bg-sky-100 text-sky-700 text-sm px-3 py-1 rounded-full"
          >
            {tech.trim()}
          </span>
        ))}
      </div>

      {/* BUTTONS */}
      <div className="flex gap-4 mt-6">

        {project.github_url && (
          <a
            href={project.github_url}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()} // IMPORTANT
            className="bg-slate-800 hover:bg-slate-900 text-white px-4 py-2 rounded-lg transition"
          >
            Github
          </a>
        )}

        {project.demo_url && (
          <a
            href={project.demo_url}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()} // IMPORTANT
            className="bg-pink-100 text-pink-600 hover:bg-pink-200 px-4 py-2 rounded-lg transition"
          >
            Demo
          </a>
        )}

      </div>

    </Link>
  );
}

export default ProjectCard;