// components/ProjectForm.jsx

import { useState } from "react";

export default function ProjectForm({
  initialValues,
  onSubmit,
  submitText = "Save",
}) {
  const [formData, setFormData] = useState({
    title: initialValues?.title || "",
    description: initialValues?.description || "",
    tech_stack: initialValues?.tech_stack || "",   
    image_url: initialValues?.image_url || "",
    github_url: initialValues?.github_url || "",
    demo_url: initialValues?.demo_url || "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <section className="min-h-screen bg-[#fafaf9] text-slate-700 py-16 px-6">

      <div className="max-w-6xl mx-auto">

        {/* HEADER */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-black text-slate-800">
            {submitText}
          </h1>
        </div>

        <form onSubmit={handleSubmit} className="grid lg:grid-cols-2 gap-8">

          {/* LEFT BLOCK */}
          <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-lg border border-slate-100 p-8 space-y-6">

            <h2 className="text-2xl font-bold text-slate-800">
              Informations du projet
            </h2>

            <input
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Titre du projet"
              className="w-full border border-slate-200 bg-white/70 rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-rose-300"
            />

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Description du projet"
              rows="5"
              className="w-full border border-slate-200 bg-white/70 rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-rose-300"
            />

            <input
              name="tech_stack"
              value={formData.tech_stack}
              onChange={handleChange}
              placeholder="Tech stack (React, Node, etc...)"
              className="w-full border border-slate-200 bg-white/70 rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-rose-300"
            />

          </div>

          {/* RIGHT BLOCK */}
          <div className="space-y-8">

            {/* LINKS */}
            <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-lg border border-slate-100 p-8 space-y-6">

              <h2 className="text-2xl font-bold text-slate-800">
                Liens & média
              </h2>

              <input
                name="image_url"
                value={formData.image_url}
                onChange={handleChange}
                placeholder="Image URL"
                className="w-full border border-slate-200 bg-white/70 rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sky-300"
              />

              <input
                name="github_url"
                value={formData.github_url}
                onChange={handleChange}
                placeholder="Github URL"
                className="w-full border border-slate-200 bg-white/70 rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sky-300"
              />

              <input
                name="demo_url"
                value={formData.demo_url}
                onChange={handleChange}
                placeholder="Demo URL"
                className="w-full border border-slate-200 bg-white/70 rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sky-300"
              />

            </div>

            {/* PREVIEW */}
            <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-lg border border-slate-100 p-8">

              <h2 className="text-2xl font-bold text-slate-800 mb-6">
                Aperçu
              </h2>

              {formData.image_url && (
                <img
                  src={formData.image_url}
                  className="w-full h-52 object-cover rounded-2xl shadow-sm"
                  alt="preview"
                />
              )}

              <h3 className="mt-5 text-2xl font-bold text-slate-800">
                {formData.title || "Titre du projet"}
              </h3>

              <p className="mt-3 text-slate-500">
                {formData.description || "Description du projet"}
              </p>

              <p className="mt-2 text-sm text-rose-400 font-medium">
                {formData.tech_stack || "Tech stack"}
              </p>

            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-rose-400 to-sky-400 hover:from-rose-500 hover:to-sky-400 text-white font-bold py-4 rounded-2xl shadow-md transition"
            >
              {submitText}
            </button>

          </div>

        </form>

      </div>

    </section>
  );
}