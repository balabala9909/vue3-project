//分类相关的数据ts类型
export interface ResponseData{
  code:number,
  message:string,
  ok:boolean
}

// 分类ts类型
export interface CategoryObj {
  id:number|string,
  name:string,
  category1Id?:number|string,
  category2Id?:number|string
}

// 相应的分类接口返回的数据类型
export interface CategoryResponseData extends ResponseData{
  data:CategoryObj[]
}
//相应属性对象

//已有属性值
export interface AttrValue {
  id?:number,
  valueName:string,
  attrid?:number,
  flag?:boolean
}
//存储每个属性值的类型
export type AttrValueList = AttrValue[]
//属性对象
export interface Attr {
  id?:number,
  attrName:string,
  categoryId:number|string,
  categoryLevel:number,
  attrValueList:AttrValueList
}

// 存储属性对象的数组类型
export type AttrList = Attr[]

//属性接口返回的数组类型
export interface AttrResponseData extends ResponseData{
  data:Attr[]
}