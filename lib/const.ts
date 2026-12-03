export const roles = [
  { value: 'author', label: 'Author' },
  { value: 'lead', label: 'Team Lead' },
  { value: 'developer', label: 'Fullstack Developer' },
  { value: 'frontend', label: 'Frontend Developer' },
  { value: 'backend', label: 'Backend Developer' },
  { value: 'ai', label: 'AI Engineer' },
  { value: 'designer', label: 'Designer' },
  { value: 'solo', label: 'Solo project' },
];

export const statuses = [
  { value: 'completed', label: 'Completed' },
  { value: 'production', label: 'In production' },
  { value: 'live', label: 'Live' },
  { value: 'archived', label: 'Archived' },
  { value: 'development', label: 'In development' },
];

export const urlKey = {
  sk: 'cvSkUrl',
  en: 'cvEnUrl',
  hu: 'cvHuUrl',
} as const;

export const MAX_PDF_SIZE = 3 * 1024 * 1024; // 3MB
