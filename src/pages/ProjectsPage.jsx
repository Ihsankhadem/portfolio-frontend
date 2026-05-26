import { useEffect, useState } from 'react';
import ProjectCard from '../components/admin/ProjectCard';

function ProjectsPage() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    const fetchProjects = async () => {

      try {
        const response = await fetch(
          'http://localhost:3001/api/projects'
        );

        const data = await response.json();
        setProjects(data);

      } catch (error) {
        console.error(error);

      }
    };

    fetchProjects();

  }, []);

  return (
    <section className="max-w-6xl mx-auto p-6">

<div className="mb-10 text-center">
  <h1 className="text-4xl font-bold text-slate-800 tracking-tight">
    Mes <span className="text-rose-400">Projets</span>
  </h1>

  <p className="text-slate-500 mt-2">
    Un aperçu de mon travail et de mes compétences
  </p>
</div>

      <div className="grid md:grid-cols-2 gap-6">

        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
          />
        ))}

      </div>

    </section>
  );
}

export default ProjectsPage;