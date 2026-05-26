import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import apiFetch from "../hooks/apiFetch";

const ProjectDetailPage = () => {
  const { id } = useParams();
  const [project, setProject] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await apiFetch(`/projects/${id}`);
        setProject(data);
      } catch (err) {
        console.error(err);
      }
    };

    load();
  }, [id]);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-rose-50 via-white to-sky-50">
        <p className="text-slate-500">Loading project...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-sky-50 py-16 px-6">

      <div className="max-w-6xl mx-auto space-y-16">

        {/* HERO SPLIT */}
        <div className="grid md:grid-cols-2 gap-10 items-center">

          {/* IMAGE */}
          <div className="rounded-3xl overflow-hidden shadow-xl">
            <img
              src={project.image_url}
              alt={project.title}
              className="w-full h-[420px] object-cover"
            />
          </div>

          {/* INFO */}
          <div className="bg-white/80 backdrop-blur-xl border border-slate-100 rounded-3xl p-10 shadow-lg">

            <h1 className="text-4xl font-black text-slate-800">
              {project.title}
            </h1>

            <p className="mt-5 text-slate-600 leading-relaxed">
              {project.description}
            </p>

            {/* TECH */}
            {project.tech_stack && (
              <div className="mt-6 flex flex-wrap gap-2">
                {project.tech_stack.split(",").map((tech, i) => (
                  <span
                    key={i}
                    className="bg-sky-100 text-sky-700 px-3 py-1 rounded-full text-sm"
                  >
                    {tech.trim()}
                  </span>
                ))}
              </div>
            )}

            {/* LINKS */}
            <div className="mt-8 flex gap-3 flex-wrap">

              {project.github_url && (
                <a
                  href={project.github_url}
                  target="_blank"
                  className="bg-slate-800 text-white px-5 py-2 rounded-2xl hover:bg-slate-900 transition"
                >
                  Github
                </a>
              )}

              {project.demo_url && (
                <a
                  href={project.demo_url}
                  target="_blank"
                  className="bg-rose-400 text-white px-5 py-2 rounded-2xl hover:bg-rose-500 transition"
                >
                  Live Demo
                </a>
              )}

            </div>

          </div>
        </div>

        {/* SECTION DETAILS */}
        <div className="bg-white/70 backdrop-blur-xl border border-slate-100 rounded-3xl p-10 shadow">

          <h2 className="text-2xl font-bold text-slate-800">
            À propos du projet
          </h2>

          <p className="mt-4 text-slate-600 leading-relaxed">
            Ce projet a été conçu pour démontrer une approche moderne du développement web :
            performance, UI propre et architecture scalable.
          </p>

        </div>

        {/* CONTACT CTA */}
        <div className="bg-gradient-to-r from-rose-100 to-sky-100 rounded-3xl p-12 text-center shadow">

          <h2 className="text-3xl font-bold text-slate-800">
            Intéressé par ce type de projet ?
          </h2>

          <p className="mt-3 text-slate-600">
            Discutons de ton idée et construisons quelque chose ensemble.
          </p>

          <a
            href="/#contact"
            className="inline-block mt-6 bg-rose-400 hover:bg-rose-500 text-white px-8 py-3 rounded-2xl transition"
          >
            Me contacter
          </a>

        </div>

        {/* BACK */}
        <div className="text-center">
          <Link to="/projects" className="text-sky-500 hover:underline">
            ← Retour aux projets
          </Link>
        </div>

      </div>
    </div>
  );
};

export default ProjectDetailPage;