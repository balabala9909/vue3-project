

//常量路由
export const constantRoute = [
    //登录
    {
      path:'/login',
      component:()=>import('@/views/login/index.vue'),
      name:'login',
      meta:{
        title:'登录',
         hidden:true
      } 
    },
    //数据
    {
      path:'/',
      component:()=>import('@/layout/index.vue'),
      name:'layout',
      meta:{
        title:'',
         hidden:false,
         icon:''
      },
      //重定向，重新定位到路由首页
      redirect:'/home',
      children:[
        {
          path:'/home',
          component:()=>import('@/views/home/index.vue'),
          name:'home',
          meta:{
            title:'首页', //菜单标题
            hidden:false,
            icon:'HomeFilled'
        }}
        
      ]
    },
   
    //数据大屏
    {
      path:'/screen',
      component:()=>import('@/views/screen/index.vue'),
      name:'Screen',
      meta:{
        title:'数据大屏',
        hidden:false,
        icon:'Platform'
      }
    },

  // {
  //     path:'/acl',
  //     component:()=>import('@/layout/index.vue'),
  //     name:'Acl',
  //     meta:{
  //       title:'权限管理',
  //       hidden:false,
  //       icon:'Lock'
  //     },
  //     redirect:'/acl/user',
  //     children:[
  //       {
    
  //         path:'/acl/permission',
  //         component:()=>import('@/views/acl/permission/index.vue'),
  //         name:'Permission',
  //         meta:{
  //           title:'菜单管理',
  //           hidden:false,
  //           icon:'Monitor'
  //         }
  //       },
  //       {
  //         path:'/acl/user',
  //         component:()=>import('@/views/acl/user/index.vue'),
  //         name:'User',
  //         meta:{
  //           title:'用户管理',
          
  //           icon:'User'

  //         }
  //       },
  //       {
  //         path:'/acl/role',
  //         component:()=>import('@/views/acl/role/index.vue'),
  //         name:'Role',
  //         meta:{
  //           title:'角色管理',
         
  //           icon:'UserFilled'
  //         }
  //       }
  //     ]
  //   },

  //   {
  //     path:'/product',
  //     component:()=>import('@/layout/index.vue'),
  //     name:'Product',
  //     meta:{
  //       title:'商品管理',
  //       icon:"Goods",
  //       hidden:false
  //     },
  //     redirect:'/product/trademark',
  //     children:[
  //       {
  //       path:'/product/trademark',
  //       component:()=>import('@/views/product/trademark/index.vue'),
  //       name:'Trademark',
  //       meta:{
  //         title:'品牌管理',
  //         icon:'ShoppingCart',
  //         hidden:false
  //             }
  //       },
  //        {
  //       path:'/product/attr',
  //       component:()=>import('@/views/product/attr/index.vue'),
  //       name:'Attr',
  //       meta:{
  //         title:'属性管理',
  //         icon:'ChromeFilled',
  //         hidden:false
  //             }
  //       },
  //        {
  //       path:'/product/spu',
  //       component:()=>import('@/views/product/spu/index.vue'),
  //       name:'Spu',
  //       meta:{
  //         title:'SPU管理',
  //         icon:'Calendar',
  //         hidden:false
  //             }
  //       },
  //        {
  //       path:'/product/sku',
  //       component:()=>import('@/views/product/sku/index.vue'),
  //       name:'Sku',
  //       meta:{
  //         title:'SKU管理',
  //         icon:'Orange',
  //         hidden:false
  //             }
  //       },
  //   ]
  //   },
     //404
    {
      path:'/404',
      component:()=>import('@/views/404/index.vue'),
      name:'404',
      meta:{
        title:'404',
         hidden:true
      }
    },
     {
      path:'/:pathMatch(.*)*',
      redirect:'/404',
      name:'Any',
      meta:{
        title:'任意路由',
         hidden:true
      }
    }

  ]

  export const asnycRoute = [
        //权限管理
    {
      path:'/acl',
      component:()=>import('@/layout/index.vue'),
      name:'Acl',
      meta:{
        title:'权限管理',
        hidden:false,
        icon:'Lock'
      },
      redirect:'/acl/user',
      children:[
        {
    
          path:'/acl/permission',
          component:()=>import('@/views/acl/permission/index.vue'),
          name:'Permission',
          meta:{
            title:'菜单管理',
            hidden:false,
            icon:'Monitor'
          }
        },
        {
          path:'/acl/user',
          component:()=>import('@/views/acl/user/index.vue'),
          name:'User',
          meta:{
            title:'用户管理',
          
            icon:'User'

          }
        },
        {
          path:'/acl/role',
          component:()=>import('@/views/acl/role/index.vue'),
          name:'Role',
          meta:{
            title:'角色管理',
         
            icon:'UserFilled'
          }
        }
      ]
    },
    {
      path:'/product',
      component:()=>import('@/layout/index.vue'),
      name:'Product',
      meta:{
        title:'商品管理',
        icon:"Goods",
        hidden:false
      },
      redirect:'/product/trademark',
      children:[
        {
        path:'/product/trademark',
        component:()=>import('@/views/product/trademark/index.vue'),
        name:'Trademark',
        meta:{
          title:'品牌管理',
          icon:'ShoppingCart',
          hidden:false
              }
        },
         {
        path:'/product/attr',
        component:()=>import('@/views/product/attr/index.vue'),
        name:'Attr',
        meta:{
          title:'属性管理',
          icon:'ChromeFilled',
          hidden:false
              }
        },
         {
        path:'/product/spu',
        component:()=>import('@/views/product/spu/index.vue'),
        name:'Spu',
        meta:{
          title:'SPU管理',
          icon:'Calendar',
          hidden:false
              }
        },
         {
        path:'/product/sku',
        component:()=>import('@/views/product/sku/index.vue'),
        name:'Sku',
        meta:{
          title:'SKU管理',
          icon:'Orange',
          hidden:false
              }
        },
    ]
    },
  ]

  export const anyRoute =      {
      path:'/:pathMatch(.*)*',
      redirect:'/404',
      name:'Any',
      meta:{
        title:'任意路由',
         hidden:true
      }
    }
  // 其他路由，跑到404
   