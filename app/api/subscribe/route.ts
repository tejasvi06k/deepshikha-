import { handleSubmission } from "@/lib/formApi";
import { subscribeSchema } from "@/lib/schemas";

export async function POST(request: Request) {
  return handleSubmission(request, "subscribe", subscribeSchema);
}
