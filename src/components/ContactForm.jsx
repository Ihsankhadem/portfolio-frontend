import { useForm } from 'react-hook-form';
import apiFetch from '../hooks/apiFetch';

const ContactForm = () => {

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm();

  const onSubmit = async (data) => {
    try {
      await apiFetch('/contact', {
        method: 'POST',
        body: JSON.stringify(data),
      });

      alert('Message envoyé ✨');
      reset();

    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="max-w-xl mx-auto bg-white rounded-3xl shadow-lg p-8 space-y-5 relative overflow-hidden"
    >

      {/* petits blobs pastel */}
      <div className="absolute -top-10 -left-10 w-40 h-40 bg-pink-200/40 blur-3xl rounded-full"></div>
      <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-sky-200/40 blur-3xl rounded-full"></div>

      <div className="relative text-center">
        <h2 className="text-3xl font-bold text-slate-800">
          Écris-moi 
        </h2>

        <p className="text-slate-500 mt-2">
          Une idée ? un projet ? 
        </p>
      </div>

      {/* NAME */}
      <input
        type="text"
        placeholder="Ton prénom"
        {...register('name', { required: 'Nom obligatoire' })}
        className="
          w-full px-4 py-3
          rounded-2xl
          border border-pink-100
          focus:outline-none
          focus:ring-2 focus:ring-pink-200
          transition
        "
      />
      {errors.name && (
        <p className="text-red-400 text-sm">{errors.name.message}</p>
      )}

      {/* EMAIL */}
      <input
        type="email"
        placeholder="Ton email"
        {...register('email', { required: 'Email obligatoire' })}
        className="
          w-full px-4 py-3
          rounded-2xl
          border border-sky-100
          focus:outline-none
          focus:ring-2 focus:ring-sky-200
          transition
        "
      />
      {errors.email && (
        <p className="text-red-400 text-sm">{errors.email.message}</p>
      )}

      {/* MESSAGE */}
      <textarea
        rows="5"
        placeholder="Ton message..."
        {...register('message', { required: 'Message obligatoire' })}
        className="
          w-full px-4 py-3
          rounded-2xl
          border border-slate-100
          resize-none
          focus:outline-none
          focus:ring-2 focus:ring-pink-200
          transition
        "
      />
      {errors.message && (
        <p className="text-red-400 text-sm">{errors.message.message}</p>
      )}

      {/* BUTTON */}
      <button
        type="submit"
        className="
          w-full
          py-3
          rounded-2xl
          bg-gradient-to-r from-pink-400 to-sky-400
          text-white
          font-semibold
          shadow-md
          hover:scale-[1.02]
          transition
        "
      >
        Envoyer 
      </button>

    </form>
  );
};

export default ContactForm;