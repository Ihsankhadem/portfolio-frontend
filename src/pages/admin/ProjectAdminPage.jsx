import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import apiFetch from "../../hooks/apiFetch";
import toast from "react-hot-toast";
import ConfirmModal from "../../components/ui/ConfirmModal";

const ProjectsAdminPage = () => {

  const [projects, setProjects] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {

      const data = await apiFetch("/projects");

      setProjects(data || []);

    } catch (err) {
      console.error(err);
    }
  };

  // OUVRIR MODAL
  const askDelete = (id) => {
    setSelectedId(id);
    setOpenModal(true);
  };

  // DELETE
  const handleDelete = async () => {
    try {

      await apiFetch(`/projects/${selectedId}`, {
        method: "DELETE",
      });

      toast.success("Projet supprimé avec succès !");

      setProjects((prev) =>
        prev.filter((p) => p.id !== selectedId)
      );

      setOpenModal(false);

    } catch (err) {

      toast.error("Erreur lors de la suppression");

      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-sky-50 p-10">

      <div className="max-w-5xl mx-auto flex justify-between items-center">

        <h1 className="text-4xl font-black text-slate-800">
          Gestion des projets
        </h1>

        <Link
          to="/admin/projects/new"
          className="bg-rose-400 text-white px-5 py-2 rounded-xl hover:bg-rose-500 transition"
        >
          + Nouveau
        </Link>

      </div>

      <div className="mt-10 grid gap-4 max-w-5xl mx-auto">

        {projects.map((p) => (
          <div
            key={p.id}
            className="bg-white rounded-2xl shadow p-5 flex justify-between items-center border border-slate-100"
          >

            <div>

              <h2 className="font-bold text-slate-800">
                {p.title}
              </h2>

              <p className="text-slate-500 text-sm">
                {p.description}
              </p>

            </div>

            <div className="flex gap-4 items-center">

              <Link
                to={`/admin/projects/${p.id}/edit`}
                className="text-sky-500 hover:text-sky-600 font-medium"
              >
                Modifier
              </Link>

              <button
                onClick={() => askDelete(p.id)}
                className="text-rose-500 hover:text-rose-600 font-medium"
              >
                Supprimer
              </button>

            </div>

          </div>
        ))}

      </div>

      <ConfirmModal
        isOpen={openModal}
        title="Supprimer le projet"
        message="Êtes-vous sûr de vouloir supprimer ce projet ?"
        confirmText="Supprimer"
        cancelText="Annuler"
        onConfirm={handleDelete}
        onCancel={() => setOpenModal(false)}
      />

    </div>
  );
};

export default ProjectsAdminPage;