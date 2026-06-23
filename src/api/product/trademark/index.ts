//品牌管理模块的接口
import request  from "@/utils/request";
import type {TradeMark, TradeMarkResponseData} from './type'
// 品牌管理模块
enum API {
  //获取已有品牌接口
  TRADEMAKE_URL="/admin/product/baseTrademark/",
  //添加品牌
  ADDTRADEMARK_URL='/admin/product/baseTrademark/save',
  //修改已有品牌
  UPDATETRADEMARK_URL='/admin/product/baseTrademark/update',
  //删除品牌
  DELETE_URL='/admin/product/baseTrademark/remove/'
}
//获取已有品牌的接口方法
// {page}/{limit} page 获取几页，limit已有数据几个
export const reqHasTrademark = (page:number,limit:number)=> request.get<any,TradeMarkResponseData>(API.TRADEMAKE_URL+ `${page}/${limit}`);

//添加与修改已有品牌接口
export const reqAddorUpdateTrademark=(data:TradeMark)=>{
  if(data.id){
    //修改
    return request.put<any,any>(API.UPDATETRADEMARK_URL,data)
  }else{
    //新增
    return request.post<any,any>(API.ADDTRADEMARK_URL,data)
  }
}
//删除已有品牌
export const reqDeleteTrademark = (id:number)=> request.delete<any,any>(API.DELETE_URL+id)