import { useRouter } from "next/navigation";

import { RolesServices } from "@/services/roleService";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import toast from "react-hot-toast";

import { ErrorResponseInterface } from "@/types/error";
import { UpdateRoleApiRequest } from "@/types/role";

import { handleApiError } from "@/utils/showErrorToast";

export const useGetAllRoles = () => {
  return useQuery({
    queryKey: ["roles"],
    queryFn: RolesServices.getAllRoles,
    retry: 2,
    staleTime: 1 * 60 * 1000, // 1 minutes
  });
};


export const useGetAllRolesWithFilter = (filters: {
  limit: number;
  page: number;
  search: string;
  type?: string;
  createdAfter?: Date;
  createdBefore?: Date;
}) => {
  return useQuery({
    queryKey: ["roles",filters],
    queryFn:() => RolesServices.getAllRoleswithFilter(filters),
    retry: 2,
    staleTime: 1 * 60 * 1000, // 1 minutes
  });
};

export const useGetAllRoleNames = () => {
  return useQuery({
    queryKey: ["roles", "names"],
    queryFn: RolesServices.getAllRoleNames,
    retry: 2,
    staleTime: 1 * 60 * 1000, // 1 minutes
  });
};

export const useGetSingleRoles = (id: string) => {
  return useQuery({
    queryKey: ["roles", id],
    queryFn: () => RolesServices.getSingleRole(id),
    enabled: Boolean(id),
    retry: 2,
    staleTime: 1 * 60 * 1000, // 1 minutes
  });
};

export const usePostRole = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: RolesServices.createRole,
    onSuccess: (data) => {
      toast(data.message);
      queryClient.invalidateQueries({ queryKey: ["roles"] });
    },
    onError: (error: AxiosError<ErrorResponseInterface>) => {
      handleApiError(error);
    },
  });
};

export const useUpdateRole = () => {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: UpdateRoleApiRequest;
    }) => RolesServices.updateRole(id, payload),
    onSuccess: (data) => {
      toast(data.message);
      queryClient.invalidateQueries({ queryKey: ["roles"] });
      router.push("/dashboard/role");
    },
    onError: (error: AxiosError<ErrorResponseInterface>) => {
      handleApiError(error);
    },
  });
};

export const useDeleteRole = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: RolesServices.deleteRole,
    onSuccess: () => {
      toast("Role Delete Successfully");
      queryClient.invalidateQueries({ queryKey: ["roles"] });
    },
    onError: (error: AxiosError<ErrorResponseInterface>) => {
      handleApiError(error);
    },
  });
};
