
import { useGetSingleRoles } from "@/queries/useRole";
import { PermissionsInterface } from "@/store/authStore";
import { TestIntrface } from "@/types/globalTypes";

const useGetUserPermission = (
  roleId: string
): PermissionsInterface |TestIntrface| undefined => {
  const { data } = useGetSingleRoles(roleId);

  // const permissions = data?.data.role.permissions;
  const permissions = data

  return permissions;
};

export default useGetUserPermission;
