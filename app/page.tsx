import { FeedbackForm } from "./feedback-form";

export default function Home() {
  return (
    <div className="flex flex-1 justify-center bg-zinc-50 px-4 py-16 dark:bg-black">
      <main className="w-full max-w-xl">
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
          Share feedback
        </h1>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          Tell us about a bug, an idea, or anything else on your mind.
        </p>
        <FeedbackForm />
      </main>
    </div>
  );
}
