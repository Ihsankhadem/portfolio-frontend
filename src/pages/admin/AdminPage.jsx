import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import apiFetch from "../../hooks/apiFetch";

import StatCard from "../../components/admin/StatCard";
import MessagePreviewCard from "../../components/admin/MessagePreviewCard";

const AdminPage = () => {
  const [projects, setProjects] = useState([]);
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const projectsData = await apiFetch("/projects");
        const messagesData = await apiFetch("/contact");

        setProjects(projectsData || []);
        setMessages(messagesData || []);
      } catch (err) {
        console.error(err);
      }
    })();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-white to-indigo-50 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-5xl font-black text-slate-800">
          Dashboard Administrateur
        </h1>
      </div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6 mt-10">
        <StatCard
          title="Total projets"
          value={projects.length}
          color="text-cyan-600"
          buttonText="Voir les projets"
          link="/admin/projects"
        />

        <StatCard
          title="Messages reçus"
          value={messages.length}
          color="text-indigo-600"
          buttonText="Ouvrir la messagerie"
          link="/admin/message"
        />
      </div>

      <div className="max-w-6xl mx-auto mt-12">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-bold text-slate-800">
            Derniers messages...
          </h2>

          <Link
            to="/admin/message"
            className="text-cyan-600 hover:underline"
          >
            Voir tout →
          </Link>
        </div>

        <div className="grid gap-5 mt-6">
          {messages.slice(0, 3).map((msg) => (
            <MessagePreviewCard
              key={msg.id}
              message={msg}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminPage;