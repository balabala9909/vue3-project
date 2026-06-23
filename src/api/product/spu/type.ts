//spu类型
export interface ResponseData{
  code:number,
  message:string,
  ok:boolean
}
export interface SpuData{
   id?:number|string, //已有的spu的id
   spuName:string,
   description:string,
   category3Id:number|string,
   tmId:number|string,  //品牌id
   spuImageList:null|SpuImg[],
   spuSaleAttrList:null|SaleAttr[]
}
//数组包含元素都是已有spu类型
export type Records = SpuData[]
//定义获取已有spu的接口
export interface HasSpuResponseData extends ResponseData{
  data:{
    records:Records,
    total:number,
    size:number,
    current:number,
    searchCount:boolean,
    pages:number
  }
}
//所有品牌数据的ts类型
export interface Trademark {
  id:number,
  tmName:string,
  logoUrl:string,

}
// 品牌接口返回数据类型
export interface AllTrademark extends ResponseData{
  data:Trademark[]
}
//商品图片的ts类型
export interface SpuImg{
  id?:number,
   imgName?:string,
  imgUrl?:string,
  createTime?:string,
  updateTime?:string,
  spuId?:number,
  name?:string,
  url?:string
 
}
//图片spu照片墙数据返回类型
export interface SpuHasImg extends ResponseData{
  data:SpuImg[]
}
//已有spu销售属性值
export interface SaleAttrValue {
  id?:number,
  createTime?:null,
  updateTime?:null,
  spuId?:number,
  baseSaleAttrId:number|string,    //属性id    
  saleAttrValueName:string,    //销售属性值的名字
  saleAttrName?:string,
  isChecked?:null
}
// 存储已有销售属性值类型数组
export type spuSaleAttrValueList = SaleAttrValue[]
//销售属性对象ts类型
export interface SaleAttr {
  id?:number,
  createTime?:null,
  updateTime?:null,
  spuId?:number,
  baseSaleAttrId:number,  
  saleAttrName:string,      //销售属性的名字
  spuSaleAttrValueList:spuSaleAttrValueList ,
  flag?:boolean,
  saleAttrValue?:string

}



// SPU已有销售接口类型
export interface SaleAttrResponseData extends ResponseData{
  data:SaleAttr[]
}
//已有全部spu返回数据ts
export interface HasSaleAttr {
  id:number,
  name:string
}
export interface HasSaleAttrResponseData extends ResponseData{
  data:HasSaleAttr[]
}
export interface Attr{
    
      attrId:number|string,
      valueId:number|string,
    
}
export interface saleAttr {
    saleAttrId:number|string,
    saleAttrValueId:number|string,}
    
export interface SkuData {
  cateGory3Id:string|number,
  spuId:string|number,
  tmId:string|number,
  skuName:string,
  price:string|number,
  weight:string|number,
  skuDesc:string,
 "skuAttrValueList"?:Attr[
  
  ],
 "skuSaleAttrValueList"?:saleAttr[
  ],
  skuDefaultImg:string
}

//获取sku数据接口的ts类型
export interface SkuInfoData extends ResponseData{
data:SkuData[]
}
