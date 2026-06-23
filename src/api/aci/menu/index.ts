import request from "@/utils/request";
import type{PermissionResponseData,MenuParams} from './type'
enum API{
  ALLPERMISSION_URL='/admin/acl/permission',
  //给某一级菜单添加子菜单
  ADDMENU_URL='/admin/acl/permission/save',
  //更新已有的菜单
  UPDATE_URL='/admin/acl/permission/update',
  //删除菜单
  DELETE_URL='/admin/acl/permission/remove/',
}
// 获取全部菜单请求
export const reqAllPermission = ()=>request.get<any,PermissionResponseData>(API.ALLPERMISSION_URL)
//添加子菜单
export const reqAddOrUpdateMenu = (data:MenuParams)=>{
  if(data.id){
    return request.put<any,any>(API.UPDATE_URL,data)
  }else{
    return request.post<any,any>(API.ADDMENU_URL,data)
  }
}
//添加菜单
export const reqDeleteMenu = (menuId:number)=>request.delete<any,any>(API.DELETE_URL+menuId)
