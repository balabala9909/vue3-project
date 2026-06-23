//引入项目中全部的全局组件
import svgicon from '@/components/SvgIcon/index.vue'
import pagination from './Pagination/index.vue'
import Category from'./Category/index.vue'
import{ type App}  from 'vue'
const allGlobalComponents = {SvgIcon:svgicon,Pagination:pagination,Category}
//引入element-plus全部图标
import * as ElementPlusIconsVue from '@element-plus/icons-vue'

export default{
  install(app:App){
    Object.keys(allGlobalComponents).forEach(item=>{
  app.component(item,allGlobalComponents[item as keyof typeof allGlobalComponents]);
});
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}

  }
}