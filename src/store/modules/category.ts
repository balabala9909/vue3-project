//种类数据
import { defineStore } from "pinia";
import { reqC1,reqC2,reqC3 } from "@/api/product/attr";
// import {ref} from 'vue'
import type {CategoryResponseData} from '@/api/product/attr/type'
import type { CategoryState } from "./types/type";
import { ElMessage } from 'element-plus'

let UserCategoryStore = defineStore ('Categorystore',{

  state:():CategoryState=>{
return{
  C1Arr:[],
  c1id:'',
  C2Arr:[],
  c2id:'',
  C3Arr:[],
  c3id:''
 
}
  },
  actions:{
   
    async getc1data (){
      let result:CategoryResponseData = await reqC1()
       if(result.code == 200){
        this.C1Arr = result.data
      } else {
        ElMessage({ type: 'error', message: '获取一级分类数据失败' })
        return Promise.reject(new Error('获取一级分类数据失败'))
      }
    },
    async getC2(){
      let result:CategoryResponseData =await reqC2(this.c1id)
      if(result.code == 200){
        this.C2Arr = result.data
      } else {
        ElMessage({ type: 'error', message: '获取二级分类数据失败' })
        return Promise.reject(new Error('获取二级分类数据失败'))
      }
    },
    async getc3() {
      let result =await reqC3(this.c2id)
      if(result.code == 200){
        this.C3Arr = result.data
      } else {
        ElMessage({ type: 'error', message: '获取三级分类数据失败' })
        return Promise.reject(new Error('获取三级分类数据失败'))
      }
    }
   
  }
})
export default UserCategoryStore