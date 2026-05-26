// pages/admin/EditProjectPage.jsx

import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import ProjectForm from "../../components/admin/ProjectForm";
import apiFetch from "../../hooks/apiFetch";
import toast from "react-hot-toast";
import ConfirmModal from "../../components/ui/ConfirmModal";

const EditProjectPage = () => {

  const { id } = useParams();
  const navigate = useNavigate();

  const [project, setProject] = useState(null);

  // modal
  const [openModal, setOpenModal] = useState(false);
  const [pendingData, setPendingData] = useState(null);

  useEffect(() => {
    (async () => {
      try {

        const data = await apiFetch(`/projects/${id}`);

        const formatted = {
          title: data.title,
          description: data.description,
          tech_stack: data.tech_stack,
          image_url: data.image_url,
          github_url: data.github_url,
          demo_url: data.demo_url,
        };

        setProject(formatted);

      } catch (err) {
        toast.error("Erreur lors du chargement du projet.");
        console.error(err);
      }
    })();
  }, [id]);

  // ouvre popup
  const handleEdit = async (formData) => {
    setPendingData(formData);
    setOpenModal(true);
  };

  // confirme modification
  const confirmEdit = async () => {
    try {

      await apiFetch(`/projects/${id}`, {
        method: "PUT",
        body: JSON.stringify(pendingData),
      });

      toast.success("Projet modifié avec succès !");
      navigate("/admin/projects");

    } catch (err) {
      toast.error("Erreur lors de la modification du projet.");
      console.error(err);
    }
  };

  if (!project) {
    return (
      <p className="text-center mt-20 text-slate-500">
        Chargement...
      </p>
    );
  }

  return (
    <>
      <ProjectForm
        initialValues={project}
        onSubmit={handleEdit}
        submitText="Modifier le projet"
      />

      <ConfirmModal
        isOpen={openModal}
        onClose={() => setOpenModal(false)}
        onConfirm={confirmEdit}
        title="Modifier le projet"
        message="Tu es sûr de vouloir enregistrer les modifications ?"
      />
    </>
  );
};

export default EditProjectPage;