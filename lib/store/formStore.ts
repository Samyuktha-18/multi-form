'use client';

import { FormData } from '@/lib/schemas/form';

const STORAGE_KEY = 'form_workflow_draft';

export const formStore = {
  // Save draft to localStorage
  saveDraft: (formData: Partial<FormData>) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
    }
  },

  // Retrieve draft from localStorage
  getDraft: (): Partial<FormData> | null => {
    if (typeof window !== 'undefined') {
      const draft = localStorage.getItem(STORAGE_KEY);
      return draft ? JSON.parse(draft) : null;
    }
    return null;
  },

  // Update specific step
  updateStep: <K extends keyof FormData>(step: K, data: FormData[K]) => {
    const draft = formStore.getDraft() || {};
    const updatedDraft = {
      ...draft,
      [step]: data,
    };
    formStore.saveDraft(updatedDraft);
  },

  // Clear draft
  clearDraft: () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(STORAGE_KEY);
    }
  },

  // Check if draft exists
  hasDraft: (): boolean => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem(STORAGE_KEY) !== null;
    }
    return false;
  },
};
