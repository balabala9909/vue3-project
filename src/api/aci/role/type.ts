export interface Responsedata{
  code:number,
  message:string,
  ok:boolean
}
export interface RoleData{
  createTime?:string,
  updateTime?:string,
  id?:number,
  roleName:string,
  remark?:string
}
export type Records = RoleData[]

export interface RoleResponseData extends Responsedata{
data:{
  records:Records,
  total:number,
  size:number,
  current:number,
  orders:[],
  pages:number,
  searchCount:boolean,
  maxLimit:null,
  countId:null,
  hitCount:boolean,
  optimizeCountSql:boolean
}
}
//菜单和按钮
export interface MenuData{
      "id": number,
      "level": number,
      "name": string,
      "pid": number,
      "select": boolean,
      "status": null,
      "code":string
      "toCode": string,
      "type": number,
      "updateTime": string,
      "createTime":string,
      "children"?:MenuList
}
export type MenuList = MenuData[]
//菜单按钮
export interface MenuResponseData extends Responsedata{
  data:MenuList
}