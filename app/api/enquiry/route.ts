import { handleSubmission } from "@/lib/formApi";
import { enquirySchema } from "@/lib/schemas";

export async function POST(request: Request) {
  return handleSubmission(request, "enquiry", enquirySchema);
}
