import { useEffect, useState } from 'react';
import apiFetch from '../../hooks/apiFetch';
import toast from 'react-hot-toast';
import ConfirmModal from '../../components/ui/ConfirmModal';

const MessagesPage = () => {

  const [messages, setMessages] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    (async () => {
      try {

        const data = await apiFetch('/contact');
        setMessages(data || []);

      } catch (err) {
        console.error(err);
      }
    })();
  }, []);

  // OUVRIR MODAL
  const askDelete = (id) => {
    setSelectedId(id);
    setOpenModal(true);
  };

  // DELETE
  const handleDelete = async () => {
    try {

      await apiFetch(`/contact/${selectedId}`, {
        method: "DELETE",
      });

      toast.success("Message supprimé avec succès");

      setMessages((prev) =>
        prev.filter((msg) => msg.id !== selectedId)
      );

      setOpenModal(false);

    } catch (err) {
      console.error(err);
      toast.error("Erreur lors de la suppression");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-cyan-50 p-8">

      <div className="max-w-5xl mx-auto">

        <div className="mb-10">
          <h1 className="text-4xl font-bold text-sky-700">
            Inbox
          </h1>

          <p className="text-slate-500 mt-2">
            Tous les messages reçus depuis ton portfolio.
          </p>
        </div>

        {messages.length === 0 ? (
          <div className="bg-white rounded-3xl p-10 shadow text-center">
            <p className="text-slate-400 text-lg">
              Aucun message pour le moment
            </p>
          </div>
        ) : (
          <div className="grid gap-6">

            {messages.map((msg) => (
              <div
                key={msg.id}
                className="bg-white/80 backdrop-blur-md border border-sky-100 rounded-3xl p-6 shadow-lg hover:shadow-xl transition"
              >

                <div className="flex justify-between items-start gap-4">

                  <div>
                    <h2 className="text-xl font-bold text-slate-800">
                      {msg.name}
                    </h2>

                    <p className="text-sky-600 text-sm mt-1">
                      {msg.email}
                    </p>
                  </div>

                  <span className="bg-sky-100 text-sky-700 text-xs px-3 py-1 rounded-full">
                    Nouveau message
                  </span>

                </div>

                <div className="mt-5 bg-slate-50 rounded-2xl p-4">
                  <p className="text-slate-600 leading-relaxed">
                    {msg.message}
                  </p>
                </div>

                <div className="flex gap-3 mt-5">

                  <a
                    href={`mailto:${msg.email}`}
                    className="bg-sky-500 hover:bg-sky-600 text-white px-5 py-2 rounded-2xl transition"
                  >
                    Répondre
                  </a>

                  <button
                    onClick={() => askDelete(msg.id)}
                    className="border border-red-200 text-red-500 hover:bg-red-50 px-5 py-2 rounded-2xl transition"
                  >
                    Supprimer
                  </button>

                </div>

              </div>
            ))}

          </div>
        )}

      </div>

      <ConfirmModal
        isOpen={openModal}
        title="Supprimer le message"
        message="Êtes-vous sûr de vouloir supprimer ce message ?"
        confirmText="Supprimer"
        cancelText="Annuler"
        onConfirm={handleDelete}
        onCancel={() => setOpenModal(false)}
      />

    </div>
  );
};

export default MessagesPage;