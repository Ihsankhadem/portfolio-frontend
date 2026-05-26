import { Link } from 'react-router-dom';
import ContactForm from '../components/ContactForm';

const HomePage = () => {
  return (
    <div className="min-h-screen bg-[#fafaf9] text-slate-700">

      {/* HERO */}
      <section className="relative px-6 py-24 text-center overflow-hidden bg-gradient-to-b from-rose-50 via-sky-50 to-white">

        <div className="absolute inset-0">
          <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[380px] h-[380px] bg-rose-200/30 blur-[120px] rounded-full"></div>
          <div className="absolute bottom-0 right-10 w-[280px] h-[280px] bg-sky-200/30 blur-[120px] rounded-full"></div>
        </div>

        <div className="relative z-10 max-w-3xl mx-auto">

          <p className="text-rose-400 font-medium tracking-widest uppercase text-sm">
            Creative Developer Software
          </p>

          <h1 className="mt-6 text-5xl font-extrabold leading-tight text-slate-800">
            Je construis des sites web
            <span className="text-rose-400"> simples et efficaces</span>
            <br />
            qui donnent envie d’être utilisés
          </h1>

          <div className="mt-10 flex justify-center gap-4">
            <Link
              to="/projects"
              className="bg-sky-400 hover:bg-sky-500 text-white px-6 py-3 rounded-2xl shadow-md transition"
            >
              Voir mes projets
            </Link>

            <a
              href="#contact"
              className="border border-rose-200 text-rose-500 px-6 py-3 rounded-2xl hover:bg-rose-50 transition"
            >
              Me contacter
            </a>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="px-6 py-20">
        <div className="max-w-4xl mx-auto text-center">

          <h2 className="text-3xl font-bold text-slate-800">
            À propos de moi
          </h2>

          <p className="mt-6 text-slate-600 leading-relaxed">
            Je construis des interfaces modernes et agréables à utiliser.
            J’aime coder et developper
          </p>

          <div className="mt-10 grid md:grid-cols-3 gap-6">

            {[
              { title: "Frontend", desc: "React & UI modernes", color: "sky" },
              { title: "Backend", desc: "Node.js & APIs solides", color: "rose" },
              { title: "Design", desc: "Pastel & minimalisme", color: "emerald" }
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white border border-slate-100 p-6 rounded-2xl shadow-sm hover:shadow-md transition"
              >
                <h3 className={`font-bold text-${item.color}-500`}>
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 mt-2">
                  {item.desc}
                </p>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="px-6 py-16 bg-white">
        <h2 className="text-3xl font-bold text-center text-slate-800">
          Stack technique
        </h2>

        <div className="mt-8 flex flex-wrap justify-center gap-3">

          {["React", "Node.js", "Express", "MySQL", "Tailwind", "Symfony"].map((skill) => (
            <span
              key={skill}
              className="bg-slate-100 text-slate-700 px-4 py-2 rounded-full"
            >
              {skill}
            </span>
          ))}

        </div>
      </section>

      {/* CTA */}
      <section className="text-center py-20 bg-gradient-to-r from-rose-50 to-sky-50">
        <h2 className="text-3xl font-bold text-slate-800">
          On construit quelque chose ensemble ?
        </h2>

        <p className="text-slate-600 mt-3">
          Un projet web sécurisé, moderne et efficace 
        </p>

        <Link
          to="/projects"
          className="inline-block mt-8 bg-rose-400 hover:bg-rose-500 text-white px-8 py-3 rounded-2xl transition"
        >
          Explorer
        </Link>
      </section>

      {/* CONTACT */}
      <section id="contact" className="px-6 py-24 bg-white">
        <div className="max-w-3xl mx-auto">
          <ContactForm />
        </div>
      </section>

    </div>
  );
};

export default HomePage;