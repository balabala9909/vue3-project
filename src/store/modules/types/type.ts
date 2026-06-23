import type{RouteRecordRaw} from 'vue-router';
import type { CategoryObj } from '@/api/product/attr/type';
export interface UserState{
  token:string | null;
  menuRoutes:RouteRecordRaw[];
  username:string,
  avatar:string,
  buttons:string[]
}

//分类仓库state 类型
export interface CategoryState  {
  c1id:string|number,
  C1Arr:CategoryObj[],
  C2Arr:CategoryObj[],
  c2id:string|number,
  C3Arr:CategoryObj[],
  c3id:string|number
}