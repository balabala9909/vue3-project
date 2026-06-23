// 菜单类型
export interface Permission{
   "code":null,
    "createTime"?:string,
    "id"?: number,
    "level": number,
    "name": string,
    "pid": number,
    "select": boolean,
    "status": null,
    "toCode": null,
    "type": number,
    "updateTime"?: string,
    children?:PermisstionList
}
// 数据类型定义
export interface ResponseData{
  code:number,
  message:string,
  ok:boolean
}
export type  PermisstionList = Permission[]
export interface PermissionResponseData extends ResponseData{
  data:PermisstionList
}
//添加和修改的ts
export interface MenuParams {
  id?:number,
  code:string,
  level:number,
  name:string,
  pid:number
}