//品牌属性相关代码
import request from "@/utils/request";
import { createDeleteRequest } from "@/utils/api-helpers";
import type { CategoryResponseData, AttrResponseData, Attr } from './type'
enum API {
  C1_URL = "/admin/product/getCategory1",
  C2_URL = "/admin/product/getCategory2/",
  C3_URL = "/admin/product/getCategory3/",
  // 获取分类下的属性和属性值
  ATTR_URL = "/admin/product/attrInfoList/",
  //添加后者删除亦有接口
  ADDORUPDATEATTR_URL = '/admin/product/saveAttrInfo',
  //删除已有属性
  DELETEATTR_URL = '/admin/product/deleteAttr/',
}
export const reqC1 = () => request.get<any, CategoryResponseData>(API.C1_URL)
export const reqC2 = (CategoryId: number | string) => request.get<any, CategoryResponseData>(API.C2_URL + CategoryId)
export const reqC3 = (CategoryId: number | string) => request.get<any, CategoryResponseData>(API.C3_URL + CategoryId)
//获取对应分类下的属性和属性值接口
export const reqAttr = (category1Id: number | string, category2Id: number | string, category3Id: number | string) => request.get<any, AttrResponseData>(API.ATTR_URL + `${category1Id}/${category2Id}/${category3Id}`)
//添加属性值或者修改属性值
export const reqAddOrUpdateAttr = (data: Attr) => request.post<any, any>(API.ADDORUPDATEATTR_URL, data)
//删除某一个已有属性
export const reqRemoveAttr = createDeleteRequest(API.DELETEATTR_URL)
