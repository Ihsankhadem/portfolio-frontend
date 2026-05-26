
// components/ui/ConfirmModal.jsx

export default function ConfirmModal({
  isOpen,
  title,
  message,
  confirmText = "Confirmer",
  cancelText = "Annuler",
  onConfirm,
  onCancel,
}) {

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">

      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl border border-slate-100">

        <h2 className="text-2xl font-bold text-slate-800">
          {title}
        </h2>

        <p className="mt-3 text-slate-500 leading-relaxed">
          {message}
        </p>

        <div className="mt-8 flex justify-end gap-3">

          <button
            onClick={onCancel}
            className="px-5 py-2 rounded-2xl border border-slate-200 text-slate-600 hover:bg-slate-50 transition"
          >
            {cancelText}
          </button>

          <button
            onClick={onConfirm}
            className="px-5 py-2 rounded-2xl bg-red-500 hover:bg-red-600 text-white transition"
          >
            {confirmText}
          </button>

        </div>

      </div>

    </div>
  );
}