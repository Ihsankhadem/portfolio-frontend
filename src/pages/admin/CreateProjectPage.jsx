// pages/admin/CreateProjectPage.jsx

import { useState } from "react";
import { useNavigate } from "react-router-dom";

import ProjectForm from "../../components/admin/ProjectForm";
import ConfirmModal from "../../components/ui/ConfirmModal";

import apiFetch from "../../hooks/apiFetch";

import toast from "react-hot-toast";

export default function CreateProjectPage() {

  const navigate = useNavigate();

  // modal
  const [openModal, setOpenModal] = useState(false);
  const [pendingData, setPendingData] = useState(null);

  // ouvre popup
  const handleCreate = async (data) => {
    setPendingData(data);
    setOpenModal(true);
  };

  // confirme création
  const confirmCreate = async () => {
    try {

      await apiFetch("/projects", {
        method: "POST",
        body: JSON.stringify(pendingData),
      });

      toast.success("Projet créé avec succès !");
      navigate("/admin/projects");

    } catch (err) {
      console.error(err);
      toast.error("Erreur lors de la création du projet.");
    }
  };

  return (
    <>
      <ProjectForm
        onSubmit={handleCreate}
        submitText="Créer le projet"
      />

      <ConfirmModal
        isOpen={openModal}
        onClose={() => setOpenModal(false)}
        onConfirm={confirmCreate}
        title="Créer le projet"
        message="Tu es sûr de vouloir créer ce projet ?"
      />
    </>
  );
}