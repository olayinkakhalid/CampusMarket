
import { useEffect } from "react";
import { X, Check } from "lucide-react";

const Toast = ({ message, onClose }) => {
  useEffect(() => {
    if (!message) return;

    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [message, onClose]);

  if (!message) return null;

  return (
    <div className="fixed top-6 right-6 z-[99999] w-80 max-md:w-70 overflow-hidden rounded-xl border border-gray-100 bg-white shadow-xl animate-in slide-in-from-right duration-300">

      <div className="flex items-center gap-3 p-4">
        <div className="rounded-full bg-green-100 p-2 text-green-600">
          <Check size={18} />
        </div>

        <p className="flex-1 text-sm font-medium text-gray-800">
          {message}
        </p>

        <button
          onClick={onClose}
          className="text-gray-400 hover:text-gray-700"
        >
          <X size={18} />
        </button>
      </div>

      <div className="h-1 w-full bg-gray-100">
        <div className="toast-progress h-full w-full bg-green-500" />
      </div>

      <style>{`
        .toast-progress {
          transform-origin: right;
          animation: toast-countdown 3s linear forwards;
        }

        @keyframes toast-countdown {
          from { transform: scaleX(1); }
          to { transform: scaleX(0); }
        }
      `}</style>

    </div>
  );
};

export default Toast;
