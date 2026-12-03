import { handleSubmission } from "@/lib/formApi";
import { volunteerSchema } from "@/lib/schemas";

export async function POST(request: Request) {
  return handleSubmission(request, "volunteer", volunteerSchema);
}
