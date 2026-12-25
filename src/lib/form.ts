export type FormState =
  | { status: "idle" }
  | { status: "success" }
  | {
      status: "error";
      message: string;
      fieldErrors?: Record<string, string[] | undefined>;
      values?: Record<string, string>;
    };

export const NOT_CONFIGURED_MESSAGE =
  "Online requests are not available yet. Please contact us on WhatsApp or by phone instead.";
export const GENERIC_ERROR = "Something went wrong. Please try again, or contact us on WhatsApp.";

export function formDataToStrings(formData: FormData): Record<string, string> {
  const out: Record<string, string> = {};
  formData.forEach((value, key) => {
    if (typeof value === "string") out[key] = value;
  });
  return out;
}
