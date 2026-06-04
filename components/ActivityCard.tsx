export default function ActivityCard() {
  const data = Array.from(
    { length: 84 },
    () => Math.floor(Math.random() * 5)
  );

  return (
    <section className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
      <h3 className="font-semibold mb-4">
        Learning Activity
      </h3>

      <div className="grid grid-cols-12 gap-1">
        {data.map((value, index) => (
          <div
            key={index}
            className={`w-4 h-4 rounded ${
              value === 0
                ? "bg-zinc-800"
                : value === 1
                ? "bg-emerald-900"
                : value === 2
                ? "bg-emerald-700"
                : value === 3
                ? "bg-emerald-600"
                : "bg-emerald-500"
            }`}
          />
        ))}
      </div>
    </section>
  );
}