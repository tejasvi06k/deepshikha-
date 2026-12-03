import { handleSubmission } from "@/lib/formApi";
import { feedbackSchema } from "@/lib/schemas";

export async function POST(request: Request) {
  return handleSubmission(request, "feedback", feedbackSchema);
}
