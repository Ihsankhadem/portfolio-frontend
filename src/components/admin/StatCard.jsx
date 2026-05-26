

// components/admin/StatCard.jsx

import { Link } from "react-router-dom";

const StatCard = ({
  title,
  value,
  color,
  buttonText,
  link,
}) => {
  return (
    <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl p-8">
      <p className="text-slate-500 text-sm">
        {title}
      </p>

      <h2 className={`text-5xl font-black mt-2 ${color}`}>
        {value}
      </h2>

      <Link
        to={link}
        className="inline-block mt-6 bg-slate-100 text-slate-700 px-5 py-3 rounded-2xl hover:bg-slate-200 transition"
      >
        {buttonText}
      </Link>
    </div>
  );
};

export default StatCard;