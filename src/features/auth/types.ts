export interface Profile {
    id: string;
    firstName: string;
    lastName: string;
    birthday: string;
    gender: string;
    company?: string | null;
    role: string;
  }

  export type UserRole = 'client' | 'engineer' | 'employee';