// spu接口
import request from "@/utils/request";
import { createAddOrUpdateRequest, createDeleteRequest } from "@/utils/api-helpers";
import type { SkuData, SpuData, HasSpuResponseData, AllTrademark, SpuHasImg, SaleAttrResponseData, HasSaleAttrResponseData, SkuInfoData } from './type'
enum API {
  HASSPU_URL = '/admin/product/',
  //获取全部品牌数据
  ALLTRRADEMARK_URL = '/admin/product/baseTrademark/getTrademarkList',
  //获取某个spu售卖商品的图片
  IMAGE_URL = '/admin/product/spuImageList/',
  //获取spu销售属性
  SPUHASSALEATTR_URL = '/admin/product/spuSaleAttrList/',
  //获取整个项目全部销售属性
  ALLSALEATTR_URL = '/admin/product/baseSaleAttrList',
  //更新已有的spu
  UPDATESPU_URL = '/admin/product/updateSpuInfo',
  //新增spu
  ADDSPU_URL = '/admin/product/saveSpuInfo',
  //追加一个新的sku的地址
  ADDSKU_URL = '/admin/product/saveSkuInfo',
  //查看spu下的所有sku
  SKUINFO_URL = '/admin/product/findBySpuId/',
  //删除已有的spu
  REMOVESPU_URL = '/admin/product/deleteSpu/'
}

export const reqHasSpu = (page: number, limit: number, category3Id: string | number) => request.get<any, HasSpuResponseData>(API.HASSPU_URL + `${page}/${limit}?category3Id=${category3Id}`)
export const reqAllTrademark = () => request.get<any, AllTrademark>(API.ALLTRRADEMARK_URL)
export const reqSpuImageList = (spuId: number) => request.get<any, SpuHasImg>(API.IMAGE_URL + spuId)
export const reqSpuHasSaleAttr = (spuId: number) => request.get<any, SaleAttrResponseData>(API.SPUHASSALEATTR_URL + spuId)
export const reqAllSaleAttr = () => request.get<any, HasSaleAttrResponseData>(API.ALLSALEATTR_URL)
//添加或者更新SPU
export const reqAddOrUpdateSpu = createAddOrUpdateRequest<SpuData>(
  API.ADDSPU_URL,
  API.UPDATESPU_URL,
  'post',
)
//添加sku请求的方法
export const reqAddSku = (data: SkuData) => request.post<any, any>(API.ADDSKU_URL, data)
//查看所有sku的方法
export const reqSkuList = (spuId: number | string) => request.get<any, SkuInfoData>(API.SKUINFO_URL + spuId)
//删除已有的spu
export const reqRemoveSpu = createDeleteRequest(API.REMOVESPU_URL)
