export default function StatCard({ label, value, icon: Icon }) {
  return (
    <div className="card-dark p-6 flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <span className="font-sans text-xs uppercase tracking-widest text-gold/40">{label}</span>
        {Icon && <Icon size={16} className="text-gold/30" />}
      </div>
      <p className="font-serif text-4xl text-gold">{value}</p>
    </div>
  );
}
