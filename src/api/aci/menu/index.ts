import request from "@/utils/request";
import { createAddOrUpdateRequest, createDeleteRequest } from "@/utils/api-helpers";
import type { PermissionResponseData, MenuParams } from './type'
enum API {
  ALLPERMISSION_URL = '/admin/acl/permission',
  //给某一级菜单添加子菜单
  ADDMENU_URL = '/admin/acl/permission/save',
  //更新已有的菜单
  UPDATE_URL = '/admin/acl/permission/update',
  //删除菜单
  DELETE_URL = '/admin/acl/permission/remove/',
}
// 获取全部菜单请求
export const reqAllPermission = () => request.get<any, PermissionResponseData>(API.ALLPERMISSION_URL)
//添加子菜单
export const reqAddOrUpdateMenu = createAddOrUpdateRequest<MenuParams>(
  API.ADDMENU_URL,
  API.UPDATE_URL,
  'put',
)
//删除菜单
export const reqDeleteMenu = createDeleteRequest(API.DELETE_URL)
