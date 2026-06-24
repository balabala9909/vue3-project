//角色管理模型
import request from "@/utils/request";
import { createAddOrUpdateRequest, createDeleteRequest } from "@/utils/api-helpers";
import type { RoleResponseData, RoleData, MenuResponseData } from './type'
enum API {
  //全部角色
  ALLROLE_URL = '/admin/acl/role/',
  //新增角色
  ADDROLE_URL = '/admin/acl/role/save',
  //更新角色
  UPDATERPLE_URL = '/admin/acl/role/update',
  //获取用户菜单
  ALLPERMISSION_URL = '/admin/acl/permission/toAssign/',
  //添加用户权限
  ADDPERMISSION_URL = '/admin/acl/permission/doAssign',
  //删除角色
  DELETEPERMISSION_URL = '/admin/acl/role/remove/',
}
export const reqAllRoleList = (page: number, limit: number, roleName: string) => request.get<any, RoleResponseData>(API.ALLROLE_URL + `${page}/${limit}?roleName=${roleName}`)

export const reqAddOrUpdateRole = createAddOrUpdateRequest<RoleData>(
  API.ADDROLE_URL,
  API.UPDATERPLE_URL,
  'put',
)

// 用户菜单权限
export const reqAllMenuList = (roleId: number) => request.get<any, MenuResponseData>(API.ALLPERMISSION_URL + roleId)
//添加用户权限
export const reqAddMenuList = (roleId: number, permissionId: number[]) => request.post(API.ADDPERMISSION_URL + `?roleId=${roleId}&permissionId=${permissionId.join(',')}`)
//删除
export const reqDeleteList = createDeleteRequest(API.DELETEPERMISSION_URL)
