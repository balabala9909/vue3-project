//SKU 类型
export interface ResponseData{
  code:number,
  message:string,
  ok:boolean
}
//定义sku对象类型
export interface Attr{
    id?:number,
      attrId:number|string,
      valueId:number|string,
    
}
export interface saleAttr {
  id?:number,
  saleAttrId:number|string,
  saleAttrValueId:number|string,}
    
export interface SkuData {
  id?:number,
  cateGory3Id?:string|number,
  spuId?:string|number,
  tmId?:string|number,
  skuName?:string,
  price?:string|number,
  weight?:string|number,
  skuDesc?:string,
  isSale?:number,
 "skuAttrValueList"?:Attr[
  
  ],
 "skuSaleAttrValueList"?:saleAttr[
  ],
  skuDefaultImg?:string
}

//获取sku数据接口的ts类型
export interface SkuResponseoData extends ResponseData{
data:{
  records:SkuData[],
  total:number,
  size:number,
  current:number,
  orders:[],
  optimizeCountSql:boolean,
  hitCount:boolean,
  countId:null,
  maxLimit:null,
  searchCount:boolean,
  pages:number

}}
//SKU详情信息
export interface SkuInfoData extends ResponseData{
  data:SkuData
}
