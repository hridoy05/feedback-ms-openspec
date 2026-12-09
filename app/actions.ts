"use server";

import { z } from "zod";
import { db } from "@/lib/db";
import { feedback, feedbackTypeValues } from "@/lib/db/schema";
import type { FeedbackFormState } from "@/lib/feedback";

const feedbackSchema = z.object({
  title: z.string().trim().min(1, "Please add a title."),
  body: z.string().trim().min(1, "Please add a body."),
  type: z.enum(feedbackTypeValues, "Choose a type: bug, idea, or other."),
});

function getString(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

export async function submitFeedback(
  _prevState: FeedbackFormState,
  formData: FormData,
): Promise<FeedbackFormState> {
  const honeypot = formData.get("website");
  if (typeof honeypot === "string" && honeypot.trim().length > 0) {
    return { status: "success", errors: {} };
  }

  const parsed = feedbackSchema.safeParse({
    title: getString(formData, "title"),
    body: getString(formData, "body"),
    type: getString(formData, "type"),
  });

  if (!parsed.success) {
    const fieldErrors = parsed.error.flatten().fieldErrors;
    const errors: FeedbackFormState["errors"] = {};
    if (fieldErrors.title?.[0]) {
      errors.title = fieldErrors.title[0];
    }
    if (fieldErrors.body?.[0]) {
      errors.body = fieldErrors.body[0];
    }
    if (fieldErrors.type?.[0]) {
      errors.type = fieldErrors.type[0];
    }
    return { status: "error", errors };
  }

  try {
    await db.insert(feedback).values(parsed.data);
  } catch {
    return {
      status: "error",
      errors: { form: "Something went wrong. Please try again." },
    };
  }

  return { status: "success", errors: {} };
}
