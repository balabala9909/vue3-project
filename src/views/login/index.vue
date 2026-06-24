<template>
  <div class="login_container">
    <el-row>
      <el-col :span="12" :xs="0"></el-col>
      <el-col :span="12" :xs="24">
        <el-form class="login_form" :model="loginForm" :rules="rules" ref="loginForms">
          <h1>Hello</h1>
          <h2>欢迎来到硅谷甄选</h2>
          <el-form-item prop="username">
            <el-input :prefix-icon="User" v-model="loginForm.username"></el-input>
          </el-form-item>
          <el-form-item prop="password">
            <el-input :prefix-icon="Lock" type="password" v-model="loginForm.password" show-password></el-input>
          </el-form-item>
          <el-form-item>
            <el-button :loading="loading" class="login_btn" type="primary" size="default" @click="login">登录</el-button>
          </el-form-item>
        </el-form>
      </el-col>
    </el-row>

  </div>

</template>

<script setup lang="ts">
import { User, Lock } from '@element-plus/icons-vue';
import { reactive, ref } from 'vue';
import useUserStore from '../../store/modules/user';
import { useRouter, useRoute } from 'vue-router'
import { ElNotification } from 'element-plus';
//引入获取时间早中晚
import { getTime } from '../../utils/time'
// import type {loginForm } from '@/api/user/type'
let userStore = useUserStore();
let $router = useRouter()
let $route = useRoute()
//登录加载的按钮
let loading = ref(false)
const loginForm = reactive({ username: '', password: '' })
//收集账号
let loginForms = ref()
//获取el-form组件
const login = async () => {
  //保证表单校验通过
  await loginForms.value.validate();

  //开始加载
  loading.value = true
  try {
    //保证登录成功
    const redirect: string = ($route.query.redirect as string) || '/'
    await userStore.userLogin(loginForm)
    // Only allow internal redirects to prevent open redirect attacks
    const safeRedirect = redirect.startsWith('/') && !redirect.startsWith('//') ? redirect : '/'
    $router.push({ path: safeRedirect })
    //成功
    ElNotification({
      type: 'success'
      , message: "欢迎回来",
      title: `HI,${getTime()}好`
    })
    loading.value = false
  } catch (error) {
    loading.value = false
    ElNotification({
      type: 'error'
      , message: (error as Error).message
    })


  }
  // console.log(result);



}
const validatorUsername = (_rule: any, value: any, callback: any) => {
  //rule:即为校验规则对象
  //value：表单文本内容
  // callback：函数
  if (value.length >= 5) {
    callback()
  } else {
    callback(new Error('用户名不少于5位'))
  }
}
const validatorPassword = (_rule: any, value: any, callback: any) => {
  if (value.length >= 6) {
    callback()
  } else {
    callback(new Error('密码不少于6位'))
  }
}





//定义表单校验需要配置的对象
const rules = {
  //required 字段必须校验
  //message 错误提示信息
  //trigger 触发校验时机 blur：失去焦点 change：文本变化
  username: [
    // { required: true, min: 6, max: 10, message: '用户名至少6位', trigger: 'change' }
    //自定义校验规则
    { trigger: 'change', validator: validatorUsername }
  ],
  password: [
    { trigger: 'change', validator: validatorPassword }
    // { required: true, min: 6, max: 15, message: '密码至少6位', trigger: 'change' }
  ]
}


</script>

<style lang="scss">
.login_container {
  height: 100vh;
  width: 100%;
  background: url('@/assets/images/background.jpg') no-repeat;
  background-size: cover;
}

.login_form {
  position: relative;
  width: 80%;
  top: 30vh;
  // background-color: pink;
  background: url('@/assets/images/login_form.png') no-repeat;
  background-size: cover;
  padding: 40px;


  h1 {
    color: white;
    font-size: 40px;
  }

  h2 {
    color: white;
    font-size: 30px;
    margin: 20px 0;
  }

  .login_btn {
    width: 100%;
    background-color: rgb(107, 173, 248);
    color: white;
  }

}
</style>