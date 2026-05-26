import { useForm } from 'react-hook-form';
import apiFetch from '../hooks/apiFetch';
import { useAuth } from '../context/AuthProvider';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

const LoginPage = () => {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm();

  const { login } = useAuth();
  const navigate = useNavigate();
  const [apiError, setApiError] = useState('');

  const onSubmit = async (data) => {
    try {
      setApiError('');

      const res = await apiFetch('/auth/login', {
        method: 'POST',
        body: JSON.stringify(data),
      });

      login(res.token);
      navigate('/admin');

    } catch (err) {
      setApiError(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center 
      bg-gradient-to-br from-pink-50 via-sky-50 to-indigo-50 px-4">

      {/* fond décoratif doux */}
      <div className="absolute w-72 h-72 bg-pink-200/30 rounded-full blur-3xl top-10 left-10"></div>
      <div className="absolute w-72 h-72 bg-sky-200/30 rounded-full blur-3xl bottom-10 right-10"></div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="relative w-full max-w-md 
        bg-white/70 backdrop-blur-xl 
        border border-white/60 
        shadow-2xl 
        rounded-3xl 
        p-10 space-y-6"
      >

        {/* TITRE */}
        <h1 className="text-4xl font-extrabold text-center 
          bg-gradient-to-r from-pink-500 to-sky-500 text-transparent bg-clip-text">
          Connexion
        </h1>

        {/* ERROR */}
        {apiError && (
          <div className="bg-pink-100 text-pink-600 p-3 rounded-xl text-sm">
            {apiError}
          </div>
        )}

        {/* EMAIL */}
        <div>
          <input
            type="email"
            placeholder="Email"
            {...register('email', {
              required: 'Email obligatoire',
              pattern: {
                value: /^\S+@\S+$/i,
                message: 'Format email invalide'
              }
            })}
            className="w-full bg-white border border-sky-100 
              rounded-2xl px-4 py-3 
              focus:outline-none focus:ring-2 focus:ring-sky-200"
          />

          {errors.email && (
            <p className="text-pink-500 text-sm mt-1">
              {errors.email.message}
            </p>
          )}
        </div>

        {/* PASSWORD */}
        <div>
          <input
            type="password"
            placeholder="Mot de passe"
            {...register('password', {
              required: 'Mot de passe obligatoire'
            })}
            className="w-full bg-white border border-pink-100 
              rounded-2xl px-4 py-3 
              focus:outline-none focus:ring-2 focus:ring-pink-200"
          />

          {errors.password && (
            <p className="text-pink-500 text-sm mt-1">
              {errors.password.message}
            </p>
          )}
        </div>

        {/* BUTTON */}
        <button
          type="submit"
          className="w-full py-3 rounded-2xl font-semibold text-white
            bg-gradient-to-r from-pink-400 to-sky-400
            hover:from-pink-500 hover:to-sky-500
            shadow-md transition"
        >
          Se connecter
        </button>

      </form>
    </div>
  );
};

export default LoginPage;