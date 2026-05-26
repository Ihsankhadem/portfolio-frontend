
// components/admin/MessagePreviewCard.jsx

const MessagePreviewCard = ({ message }) => {
  return (
    <div className="bg-white rounded-3xl shadow-lg p-6 border border-slate-100">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="font-bold text-slate-800 text-lg">
            {message.name}
          </h3>

          <p className="text-cyan-600 text-sm">
            {message.email}
          </p>
        </div>

        <span className="bg-cyan-100 text-cyan-700 px-3 py-1 rounded-full text-xs font-medium">
          Nouveau
        </span>
      </div>

      <p className="mt-4 text-slate-600 line-clamp-2">
        {message.message}
      </p>
    </div>
  );
};

export default MessagePreviewCard;