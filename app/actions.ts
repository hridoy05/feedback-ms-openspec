"use server";

import { db } from "@/lib/db";
import { feedback, feedbackTypeValues } from "@/lib/db/schema";
import type { FeedbackFormState } from "@/lib/feedback";

type FeedbackType = (typeof feedbackTypeValues)[number];

function isFeedbackType(value: string): value is FeedbackType {
  return (feedbackTypeValues as readonly string[]).includes(value);
}

export async function submitFeedback(
  _prevState: FeedbackFormState,
  formData: FormData,
): Promise<FeedbackFormState> {
  const honeypot = formData.get("website");
  if (typeof honeypot === "string" && honeypot.trim().length > 0) {
    return { status: "success", errors: {} };
  }

  const rawTitle = formData.get("title");
  const rawBody = formData.get("body");
  const rawType = formData.get("type");

  const title = typeof rawTitle === "string" ? rawTitle.trim() : "";
  const body = typeof rawBody === "string" ? rawBody.trim() : "";
  const type = typeof rawType === "string" ? rawType : "";

  const errors: FeedbackFormState["errors"] = {};
  if (!title) {
    errors.title = "Please add a title.";
  }
  if (!body) {
    errors.body = "Please add a body.";
  }
  if (!isFeedbackType(type)) {
    errors.type = "Choose a type: bug, idea, or other.";
  }

  if (Object.keys(errors).length > 0 || !isFeedbackType(type)) {
    return { status: "error", errors };
  }

  try {
    await db.insert(feedback).values({ title, body, type });
  } catch {
    return {
      status: "error",
      errors: { form: "Something went wrong. Please try again." },
    };
  }

  return { status: "success", errors: {} };
}
