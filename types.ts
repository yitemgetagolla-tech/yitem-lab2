
export type ModuleStatus = 'draft' | 'published';

export interface Module {
  id: string;
  title: string;
  subtitle: string;
  ageRange: string;
  description: string;
  thumbnailUrl: string;
  videoUrl: string;
  pdfUrl: string;
  status: ModuleStatus;
  order: number;
  createdAt: number;
  updatedAt: number;
}

export interface AdminUser {
  email: string;
  isLoggedIn: boolean;
}
