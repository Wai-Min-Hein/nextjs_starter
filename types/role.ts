import { Pagination } from "./globalTypes";

export interface RoleInterface {
  _id: string;
  name: string;
  type: string;
  createdAt: string;
  actions?: string;
}

export interface PermissionsInterface {
  overAdmin: {
    createAdmin: boolean;
    getAdmin: boolean;
    updateAdmin: boolean;
    deleteAdmin: boolean;
  };
  overRole: {
    createRole: boolean;
    getRole: boolean;
    updateRole: boolean;
    deleteRole: boolean;
  };
 
}

export interface GetAllRoleApiResponse {
  success: boolean;
  message: string;
  status: number;
  data: {
    roles: RoleInterface[];
    pagination: Pagination;
  };
}
export interface GetAllRoleNamesApiResponse {
  success: boolean;
  message: string;
  status: number;
  data: {
    roles: {
      _id: string;
      name: string;
      type: string;
    }[];
  };
}

export interface GetSingleRoleApiResponse {
  success: boolean;
  message: string;
  status: number;
  data: {
    role: {
      _id: string;
      name: string;
      type: string;
      permissions: PermissionsInterface;
    };
  };
  createAt: string;
}

export interface PostRoleApiResponse {
  success: boolean;
  message: string;
  status: number;
}

export interface UpdateRoleApiRequest {
  name: string;
  permissions: PermissionsInterface;
}
