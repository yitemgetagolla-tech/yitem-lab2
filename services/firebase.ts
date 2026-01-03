
import { Module } from '../types';

// NOTE: In production, replace these with real Firebase SDK implementations.
// This mock persists data to localStorage for demonstration purposes.

const STORAGE_KEY = 'yitem_labs_modules';

const INITIAL_DATA: Module[] = [
  {
    id: '1',
    title: 'The Earth With a Warm Belly',
    subtitle: 'Understanding Geothermal Energy',
    ageRange: '5–7',
    description: 'Learn how our planet keeps warm from the inside out and how we can use that warmth for energy!',
    thumbnailUrl: 'https://1drv.ms/i/c/abeb9a858a89acf9/IQA2Kob6sltcTY5uv977ukCNAdt79g5Snp_MXOMyHi6LZH8?e=UQtFOc',
    videoUrl: 'https://1drv.ms/v/c/abeb9a858a89acf9/IQBKuAW04lrdSLgmFgqlNXLXAbAHEeQ8xBLKY9WswqppFj0?e=CjXj6A',
    pdfUrl: 'https://1drv.ms/b/c/abeb9a858a89acf9/IQCDcLTT7LRXTZmRD7wqHFgXAZoCy9b0IvSJIVWUkOnKlWU?e=APjXsK',
    status: 'published',
    order: 1,
    createdAt: Date.now(),
    updatedAt: Date.now(),
  }
];

export const getModules = async (): Promise<Module[]> => {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_DATA));
    return INITIAL_DATA;
  }
  return JSON.parse(data);
};

export const saveModule = async (module: Module): Promise<void> => {
  const modules = await getModules();
  const index = modules.findIndex(m => m.id === module.id);
  if (index > -1) {
    modules[index] = { ...module, updatedAt: Date.now() };
  } else {
    modules.push({ ...module, id: Date.now().toString(), createdAt: Date.now(), updatedAt: Date.now() });
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(modules));
};

export const deleteModule = async (id: string): Promise<void> => {
  const modules = await getModules();
  const filtered = modules.filter(m => m.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
};

/**
 * MOCK FILE UPLOAD
 * In a real app, this would use Firebase Storage:
 * const ref = storage.ref(`modules/${file.name}`);
 * await ref.put(file);
 * return await ref.getDownloadURL();
 */
export const uploadFile = async (file: File, onProgress?: (pct: number) => void): Promise<string> => {
  return new Promise((resolve) => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += 10;
      if (onProgress) onProgress(progress);
      if (progress >= 100) {
        clearInterval(interval);
        // Using a Blob URL for local demonstration. 
        // In reality, this would be a permanent URL from Firebase Storage.
        resolve(URL.createObjectURL(file));
      }
    }, 100);
  });
};

// Admin Auth Mock
export const loginAdmin = async (email: string, pass: string) => {
  if (email === 'admin@yitemlabs.com' && pass === 'password123') {
    return { email, isLoggedIn: true };
  }
  throw new Error('Invalid credentials');
};