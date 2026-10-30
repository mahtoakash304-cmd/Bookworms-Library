import { AlertTriangle } from "lucide-react";

export default function ErrorMessage({ message = "Something went wrong.", onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 gap-4 animate-fade-in">
      <AlertTriangle size={28} className="text-gold/40" />
      <p className="font-serif italic text-gold/50">{message}</p>
      {onRetry && (
        <button onClick={onRetry} className="btn-outline text-xs mt-2">
          Try Again
        </button>
      )}
    </div>
  );
}
