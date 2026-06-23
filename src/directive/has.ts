
// import pinia from '@/store'
// import useUserStore from '@/store/modules/user'



// export const isHasButton = (app:any)=>{
// app.directive('has',{
//   mounted(el:any,options:any){
//     let userStore = useUserStore(pinia)
//     if(!userStore.buttons.includes(options.value)){
//       console.log('@@@',options);
      
//       el.parentNode?.removeChild(el);
//     }
//   }
// })
// }

import pinia from '@/store'
import useUserStore from '@/store/modules/user'

let userStore = useUserStore(pinia)

export const isHasButton = (app: any) => {
  app.directive('has', {
    mounted(el: any, options: any) {
      // 使用 as any 或者先断言为数组
      const buttons = userStore.buttons as any[]
      
      if (!buttons.includes(options.value)) {
        el.parentNode?.removeChild(el)
      }
    }
  })
}