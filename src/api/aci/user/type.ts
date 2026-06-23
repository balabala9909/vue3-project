// 账号信息
export interface ResponseData{
  code:number,
  message:string,
  ok:boolean
}
//账号信息
export interface User{
  id?: number,
  createTime?: string,    
  name: string,
  password: string,
  phone?: string,
  roleName?: string,
  updateTime?: string,
  username: string 
}
//数组包含全部的用户信息
export type Records = User[]
//获取全部用户信息接口返回的ts类型 
export interface UserResponseData extends ResponseData{
  data:{
    records:Records,
    "current": number,
    "pages": number,
    "size": number,
    "total": number
  }
}
//职位的ts类型
export interface RoleData{
  id?:number,
  createTime?:string,
  updateTime?:string,
  roleName:string,
  remark:null
}
// 全部值位
export type AllRole = RoleData[]
//获取数组
export interface AllRoleResponseData extends ResponseData{
  data:{
    //当前用户
    assignRoles:AllRole,
    allRolesList:AllRole
  }
}
//用户分配值位接口
export interface SetRoleData {
  roleIdList:number[],
  userId:number
}
