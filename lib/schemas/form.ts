import { z } from "zod";

// Step 1: Patient Details
export const step1Schema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  age: z.string().regex(/^\d+$/, "Age must be a valid number").min(1),
  gender: z.enum(["male", "female", "other"], {
    message: "Please select a gender",
  }),
  phoneNumber: z.string().regex(/^\d{10}$/, "Phone number must be 10 digits"),
  email: z.string().email("Invalid email address"),
});

export type Step1Data = z.infer<typeof step1Schema>;

// Step 2: Medical Information
export const step2Schema = z.object({
  symptoms: z.string().min(10, "Please describe your symptoms in detail"),
  existingConditions: z.array(z.string()),
  allergies: z.string().optional(),
  currentMedications: z.string().optional(),
});

export type Step2Data = z.infer<typeof step2Schema>;

// Step 3: Request Details
export const step3Schema = z.object({
  requestType: z.enum(["appointment", "lab_test", "complaint"], {
    message: "Please select a request type",
  }),
  preferredDate: z.string().refine((date) => !isNaN(Date.parse(date)), "Invalid date"),
  preferredDoctor: z.string().optional(),
  additionalNotes: z.string().optional(),
});

export type Step3Data = z.infer<typeof step3Schema>;

// Step 4: Uploads
export const step4Schema = z.object({
  reportFiles: z.array(z.string().url()),
  prescriptionFiles: z.array(z.string().url()),
});

export type Step4Data = z.infer<typeof step4Schema>;

// Step 5: Consent/Agreement
export const step5Schema = z.object({
  agreeToTerms: z.boolean().refine((val) => val === true, {
    message: "You must agree to the terms",
  }),
  consentToContact: z.boolean(),
});

export type Step5Data = z.infer<typeof step5Schema>;

export const EXISTING_CONDITIONS = [
  { id: 'diabetes', label: 'Diabetes' },
  { id: 'bp', label: 'High Blood Pressure' },
  { id: 'heart', label: 'Heart Disease' },
  { id: 'asthma', label: 'Asthma' },
  { id: 'thyroid', label: 'Thyroid' },
  { id: 'kidney', label: 'Kidney Disease' },
];

export const formSchema = z.object({
  step1: step1Schema,
  step2: step2Schema,
  step3: step3Schema,
  step4: step4Schema,
  step5: step5Schema,
});

export type FormData = z.infer<typeof formSchema>;
