import React from 'react';
import { CheckCircle2, MessageCircle, MessageSquare, X, Info } from 'lucide-react';
import { useOrder } from '../../context/OrderContext';

export const Toast: React.FC = () => {
  const { toast, clearToast } = useOrder();

  if (!toast) return null;

  const isWhatsApp = toast.type === 'whatsapp';
  const isSMS = toast.type === 'sms';
  const isSuccess = toast.type === 'success';

  return (
    <div className="fixed top-20 right-4 sm:right-6 z-50 max-w-sm w-full">
      <div
        className={`p-3.5 rounded-xl shadow-lg shadow-[#2c1d13]/10 border flex items-start gap-3 bg-white/95 backdrop-blur-md ${
          isWhatsApp
            ? 'border-emerald-300 text-[#2c1d13]'
            : isSMS
            ? 'border-sky-300 text-[#2c1d13]'
            : isSuccess
            ? 'border-[#d8be88] text-[#2c1d13]'
            : 'border-[#e5d8c5] text-[#2c1d13]'
        }`}
      >
        <div className="shrink-0 mt-0.5">
          {isWhatsApp && <MessageCircle className="w-5 h-5 text-emerald-600" />}
          {isSMS && <MessageSquare className="w-5 h-5 text-sky-600" />}
          {isSuccess && <CheckCircle2 className="w-5 h-5 text-[#b87d14]" />}
          {!isWhatsApp && !isSMS && !isSuccess && <Info className="w-5 h-5 text-[#755c47]" />}
        </div>

        <div className="flex-1 text-xs min-w-0 pr-1">
          <div className="font-semibold text-[#2c1d13] mb-0.5 truncate">{toast.title}</div>
          <p className="leading-relaxed text-[#5c4636] break-words">{toast.message}</p>
        </div>

        <button
          type="button"
          onClick={clearToast}
          aria-label="Dismiss notification"
          className="text-[#8a7560] hover:text-[#2c1d13] shrink-0 p-1 rounded-md transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
