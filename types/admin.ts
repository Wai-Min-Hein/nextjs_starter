import { Pagination } from "./globalTypes";
import { AdminInterface } from "./user";



export interface AdminFileLocation {
  admin: string;
}

export interface AdminGetApiResponse {
  success: boolean;
  message: string;
  status: number;
  data: {
    admins: AdminInterface[];
    pagination: Pagination;
    fileLocation: AdminFileLocation;
  };
}

export interface AdminGetSingleApiResponse {
  success: boolean;
  message: string;
  status: number;
  data: {
    admin: AdminInterface;
    fileLocation: AdminFileLocation;
  };
}

export interface AdminPostApiResponse {
  success: boolean;
  message: string;
  status: number;
}
