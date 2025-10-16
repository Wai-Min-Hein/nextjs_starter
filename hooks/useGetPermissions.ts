
import { useGetSingleRoles } from "@/queries/useRole";
import { PermissionsInterface } from "@/types/role";

const useGetUserPermission = (
  roleId: string
): PermissionsInterface | undefined => {
  const { data } = useGetSingleRoles(roleId);

  const permissions = data?.data.role.permissions;

  return permissions;
};

export default useGetUserPermission;
