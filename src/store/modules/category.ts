//种类数据
import { defineStore } from "pinia";
import { reqC1,reqC2,reqC3 } from "@/api/product/attr";
// import {ref} from 'vue'
import type {CategoryResponseData} from '@/api/product/attr/type'
import type { CategoryState } from "./types/type";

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
      // console.log(result); 
       if(result.code == 200){
      this.C1Arr = result.data}
    },
    async getC2(){
      let result:CategoryResponseData =await reqC2(this.c1id)
      // console.log(result);
      if(result.code == 200){
        this.C2Arr = result.data
      }
    },
    async getc3() {
      let result =await reqC3(this.c2id)
      if(result.code == 200){
        this.C3Arr = result.data
      }
    }
   
  }
})
export default UserCategoryStore