import { readClient } from "@/client/readClient";
import { writeClient } from "@/client/writeClient";
import { ROLE } from "@/constant/ednpoint";

import {
  GetAllRoleApiResponse,
  GetAllRoleNamesApiResponse,
  GetSingleRoleApiResponse,
  PostRoleApiResponse,
  UpdateRoleApiRequest,
} from "@/types/role";
import { formatDateString } from "@/utils/formatDate";

export const RolesServices = {
  getAllRoles: async (): Promise<GetAllRoleApiResponse> => {
  
    const { data } = await readClient.get(
          `${ROLE}`
        );

    return data;
  },
  getAllRoleswithFilter: async (filters: {
  limit: number;
  page: number;
  search: string;
  type?: string;
  createdAfter?: Date;
  createdBefore?: Date;
}): Promise<GetAllRoleApiResponse> => {
  const params: Record<string, string> = {
        page: String(filters.page),
        limit: String(filters.limit),
        search: filters.search,
       
        ...(filters.type && { type: filters.type }),
  
        ...(filters.createdAfter && {
          createdAfter: formatDateString(filters.createdAfter),
        }),
        ...(filters.createdBefore && {
          createdBefore: formatDateString(filters.createdBefore),
        }),
      };
    const { data } = await readClient.get(
          `${ROLE}?${new URLSearchParams(params)}`
        );

    return data;
  },
  getAllRoleNames: async (): Promise<GetAllRoleNamesApiResponse> => {
    const { data } = await readClient.get(`${ROLE}/name`);

    return data;
  },
  getSingleRole: async (id: string): Promise<GetSingleRoleApiResponse> => {
    const { data } = await readClient.get(`${ROLE}/${id}`);
    return data;
  },

  createRole: async (payload: {
    name: string;
  }): Promise<PostRoleApiResponse> => {
    const { data } = await writeClient.post(ROLE, payload);
    return data;
  },

  updateRole: async (
    id: string,
    payload: UpdateRoleApiRequest
  ): Promise<PostRoleApiResponse> => {
    const { data } = await writeClient.patch(`${ROLE}/${id}`, payload);
    return data;
  },

  deleteRole: async (payload: string) => {
    const { data } = await writeClient.delete(`${ROLE}/${payload}`);
    return data;
  },
};
