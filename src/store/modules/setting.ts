// 小仓库：layout组件相关配置
import {defineStore} from 'pinia'

let useLayOutSettingStore = defineStore('SettingStore',{
  state:()=>{
    return{
      fold:false, //控制菜单折叠
      refresh:false
    }
  }
})

export default useLayOutSettingStore