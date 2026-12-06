"use client";

import { useActionState } from "react";
import { submitFeedback } from "./actions";
import { initialFeedbackFormState } from "@/lib/feedback";

export function FeedbackForm() {
  const [state, formAction, pending] = useActionState(
    submitFeedback,
    initialFeedbackFormState,
  );

  if (state.status === "success") {
    return (
      <div
        role="status"
        className="rounded-lg border border-green-200 bg-green-50 p-6 text-green-900 dark:border-green-900 dark:bg-green-950 dark:text-green-100"
      >
        <h2 className="text-lg font-semibold">Thanks for your feedback</h2>
        <p className="mt-1 text-sm">
          Your feedback has been received.
        </p>
      </div>
    );
  }

  const errors = state.errors;

  return (
    <form action={formAction} className="mt-8 flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <label htmlFor="title" className="text-sm font-medium">
          Title
        </label>
        <input
          id="title"
          name="title"
          type="text"
          required
          aria-invalid={errors.title ? true : undefined}
          aria-describedby={errors.title ? "title-error" : undefined}
          className="rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-500 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50"
        />
        {errors.title ? (
          <p id="title-error" className="text-sm text-red-600 dark:text-red-400">
            {errors.title}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="body" className="text-sm font-medium">
          Body
        </label>
        <textarea
          id="body"
          name="body"
          required
          rows={6}
          aria-invalid={errors.body ? true : undefined}
          aria-describedby={errors.body ? "body-error" : undefined}
          className="rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-500 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50"
        />
        {errors.body ? (
          <p id="body-error" className="text-sm text-red-600 dark:text-red-400">
            {errors.body}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="type" className="text-sm font-medium">
          Type
        </label>
        <select
          id="type"
          name="type"
          required
          defaultValue=""
          aria-invalid={errors.type ? true : undefined}
          aria-describedby={errors.type ? "type-error" : undefined}
          className="rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-500 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50"
        >
          <option value="" disabled>
            Choose a type
          </option>
          <option value="bug">Bug</option>
          <option value="idea">Idea</option>
          <option value="other">Other</option>
        </select>
        {errors.type ? (
          <p id="type-error" className="text-sm text-red-600 dark:text-red-400">
            {errors.type}
          </p>
        ) : null}
      </div>

      <div
        aria-hidden="true"
        className="absolute left-[-9999px] top-[-9999px] h-px w-px overflow-hidden"
      >
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div aria-live="polite">
        {errors.form ? (
          <p className="text-sm text-red-600 dark:text-red-400">
            {errors.form}
          </p>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-zinc-900 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-zinc-700 disabled:opacity-60 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-300"
      >
        {pending ? "Sending…" : "Send feedback"}
      </button>
    </form>
  );
}
