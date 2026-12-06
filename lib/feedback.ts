export type FeedbackFormState = {
  status: "idle" | "error" | "success";
  errors: {
    title?: string;
    body?: string;
    type?: string;
    form?: string;
  };
};

export const initialFeedbackFormState: FeedbackFormState = {
  status: "idle",
  errors: {},
};
