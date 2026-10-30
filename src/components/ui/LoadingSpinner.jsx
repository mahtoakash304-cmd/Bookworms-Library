export default function LoadingSpinner({ message = "Loading the collection..." }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 gap-4 animate-fade-in">
      <div className="w-8 h-8 border-2 border-gold/20 border-t-gold rounded-full animate-spin" />
      <p className="font-serif italic text-gold/40 text-sm">{message}</p>
    </div>
  );
}
