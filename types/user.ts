export interface Role {
  _id: string;
  name: string;
}

export interface AdminInterface {
  _id: string;
  name: string;
  email: string;
  profile: string | null;
  role: Role;
  status: string;
  createdAt: string;
  updatedAt?: string;
  actions?: string;
}

export interface Jwt {
  token: string;
  expiresIn: number;
}
