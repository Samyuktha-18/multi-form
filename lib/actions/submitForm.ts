'use server';

import { formSchema, FormData } from "@/lib/schemas/form";

export async function submitForm(data: FormData) {
  // Simulate server delay
  await new Promise((resolve) => setTimeout(resolve, 1500));

  // Validate data on server
  const validated = formSchema.safeParse(data);
  
  if (!validated.success) {
    return {
      success: false,
      errors: validated.error.flatten().fieldErrors,
    };
  }

  console.log("Form submitted successfully:", validated.data);

  // In a real app, you'd save to DB here
  return {
    success: true,
    submissionId: `REQ-${Math.random().toString(36).substring(2, 11).toUpperCase()}`,
    message: "Thank you! Your healthcare request has been submitted successfully.",
  };
}
