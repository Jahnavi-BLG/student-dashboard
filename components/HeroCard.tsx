export default function HeroCard() {
  return (
    <section className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
      <h1 className="text-2xl font-bold">
        Welcome back, Jahnavi 👋
      </h1>

      <div className="mt-6">
        <p className="text-zinc-400">
          Current Streak
        </p>

        <h2 className="text-4xl font-bold mt-2">
          12 Days
        </h2>

        <p className="text-zinc-500 mt-3">
          Keep going. You're making progress.
        </p>
      </div>
    </section>
  );
}