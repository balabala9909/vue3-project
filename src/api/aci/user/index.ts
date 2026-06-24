//用户管理模型的接口
import request from "@/utils/request";
import { createAddOrUpdateRequest, createDeleteRequest } from "@/utils/api-helpers";
import type { UserResponseData, User, AllRoleResponseData, SetRoleData } from './type'
enum API {
  ALLUSER_URL = '/admin/acl/user/',
  //添加用户
  ADDUSER_URL = '/admin/acl/user/save',
  //跟新用户
  UPDATEUSER_URL = '/admin/acl/user/update',
  //获取全部值位
  ALLROLE_URL = '/admin/acl/user/toAssign/',
  //已有用户分配juese
  SETROLE_URL = '/admin/acl/user/doAssignRole',
  //删除账号信息
  DELETEUSER_URL = '/admin/acl/user/remove/',
  // 批量删除
  DELETEALLUSER_URL = '/admin/acl/user/batchRemove',
}

export const reqUserInfo = (page: number, limit: number, username: string) => request.get<any, UserResponseData>(API.ALLUSER_URL + `${page}/${limit}?username=${username}`)
//新增
export const reqAddOrUpdateUser = createAddOrUpdateRequest<User>(
  API.ADDUSER_URL,
  API.UPDATEUSER_URL,
  'put',
)
//获取所有值位
export const reqAllRole = (userId: number) => request.get<any, AllRoleResponseData>(API.ALLROLE_URL + userId)
//分配角色
export const reqSetUserRole = (data: SetRoleData) => request.post<any, any>(API.SETROLE_URL, data)
//删除某个用户的id
export const reqRemoveUser = createDeleteRequest(API.DELETEUSER_URL)
//批量删除
export const reqSelectUser = (idList: number[]) => request.delete(API.DELETEALLUSER_URL, { data: idList })
