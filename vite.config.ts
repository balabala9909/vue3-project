import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'

//引入svg需要用到的插件
import { createSvgIconsPlugin } from 'vite-plugin-svg-icons'
import path from 'path'
import { viteMockServe } from 'vite-plugin-mock'
// https://vite.dev/config/
export default defineConfig(({command,mode})=>{
  //获取各种环境下的对应变量
  let env = loadEnv(mode,process.cwd())
 return {
  plugins: [vue(), 
     viteMockServe({
        enable: command === 'serve',//保证开发阶段使用mack接口
      }),
    //SVG 图标
       createSvgIconsPlugin({
        iconDirs: [path.resolve(process.cwd(), 'src/assets/icons')], 
        symbolId: 'icon-[dir]-[name]',
      }),],
      resolve:{
        alias:{
          '@':path.resolve(__dirname,'src')
        }
      },
      css: {
      preprocessorOptions: {
        scss: {
          // javascriptEnabled: true,
         additionalData: '@use "D:/files/vue3_admin_template/project/src/styles/variable.scss" as *;'
        },
      },
    },
    // 代理跨域
    server:{
      proxy:{
        [env.VITE_APP_BASE_API]: {
          //获取数据的服务器地址设置 
        target: env.VITE_SERVE,
        //需要代理跨域
        changeOrigin: true,
        //路径重写
        rewrite: (path) => path.replace(/^\/api/, '')
      }
      }
    }
}
})
