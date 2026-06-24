import request from "@/utils/request";
import { createDeleteRequest } from "@/utils/api-helpers";
import type { SkuResponseoData, SkuInfoData } from './type'
//sku接口管理
enum API {
  //获取已有商品数据
  SKU_URL = '/admin/product/list/',
  //上架
  SALE_URL = '/admin/product/onSale/',
  //下架
  CANCELSALE_URL = '/admin/product/cancelSale/',
  //获取sku商品详细信息
  SKUINFO_URL = '/admin/product/getSkuInfo/',
  //删除sku
  DELETESKU_URL = '/admin/product/deleteSku/',
}
//获取商品SKU的接口
export const reqSkuList = (page: number, limit: number) => request.get<any, SkuResponseoData>(API.SKU_URL + `${page}/${limit}`)
//上架
export const reqSaleSku = (skuId: number) => request.get<any, any>(API.SALE_URL + skuId)
//下架
export const reqCancelSale = (skuId: number) => request.get<any, any>(API.CANCELSALE_URL + skuId)
//获取商品信息
export const reqSkuInfo = (skuId: number) => request.get<any, SkuInfoData>(API.SKUINFO_URL + skuId)
//删除sku
export const reqRemoveSku = createDeleteRequest(API.DELETESKU_URL)
