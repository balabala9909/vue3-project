<template>
  <el-card style="height: 80px;">
    <el-form inline="true" class="form">
      <el-form-item label="用户名：">
        <el-input v-model="keyword" placeholder="请输入用户名"></el-input>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" size="default" :disabled="keyword ? false : true" @click="search">提交</el-button>
        <el-button type="primary" size="default" @click="reset">重置</el-button>
      </el-form-item>
    </el-form>
  </el-card>

  <el-card style="margin: 10px 0px;">

    <el-button type="primary" size="default" @click="addUser">添加用户</el-button>
    <el-button type="primary" size="default" :disabled="selectIdArr.length >= 1 ? false : true"
      @click="deleteSelectUser">批量删除</el-button>

    <el-table @selection-change="selectChange" style="margin: 10px 0px;" border :data="userArr">
      <el-table-column type="selection" align="center"></el-table-column>
      <el-table-column label="#" align="center" type="index"></el-table-column>
      <el-table-column label="ID" align="center" prop="id"></el-table-column>
      <el-table-column label="用户名字" show-overflow-tooltip align="center" prop="username"></el-table-column>
      <el-table-column label="用户名称" show-overflow-tooltip align="center" prop="name"></el-table-column>
      <el-table-column label="用户角色" show-overflow-tooltip align="center" prop="roleName"></el-table-column>
      <el-table-column label="创建时间" show-overflow-tooltip align="center" prop="createTime"></el-table-column>
      <el-table-column label="更新时间" show-overflow-tooltip align="center" prop="updateTime"></el-table-column>
      <el-table-column label="操作" width="300px" align="center">
        <template #="{ row }">
          <el-button type="primary" size="small" icon="User" @click="setRole(row)">分配角色</el-button>
          <el-button v-has="`btn.User-update`" type="primary" size="small" icon="Edit"
            @click="updateUser(row)">编辑</el-button>

          <el-popconfirm :title="`你确定删除${row.username}?`" width="260px" @confirm="deleteUser(row.id)">
            <template #reference>
              <el-button v-has="`btn.User-remove`" type="primary" size="small" icon="Delete">删除</el-button>
            </template>
          </el-popconfirm>

        </template>
      </el-table-column>
    </el-table>

    <el-pagination v-model:current-page="pageNo" v-model:page-size="pageSize" :page-sizes="[5, 7, 9, 11]"
      :background="true" layout="prev, pager, next, jumper,-> ,total, sizes, " :total="total"
      @size-change="handleSizeChange" @current-change="getHasUser" />
  </el-card>



  <el-drawer v-model="drawer1" direction="rtl">
    <template #header>
      <h4>分配用户角色</h4>
    </template>
    <template #default>
      <div>
        <el-form ref="formRef" :rules="rules" :model="userParams">
          <el-form-item label="用户姓名：" prop="name">
            <el-input :disabled="true" v-model="userParams.username"></el-input>
          </el-form-item>
          <el-form-item label="角色列表">
            <el-checkbox @change="handleCheckAllChange" v-model="checkAll"
              :indeterminate="isIndeterminate">全选</el-checkbox>
            <!-- 显示值位 -->
            <!-- checkedCities 已经勾选的 -->
            <el-checkbox-group @change="handleCheckedCitiesChange" v-model="userRole">
              <el-checkbox v-for="(role, index) in allRole" :key="index" :value="role">
                {{ role.roleName }}
              </el-checkbox>
            </el-checkbox-group>
          </el-form-item>
        </el-form>
      </div>
    </template>
    <template #footer>
      <div style="flex: auto">
        <el-button @click="drawer1 = false">取消</el-button>
        <el-button type="primary" @click="save">确定</el-button>
      </div>
    </template>
  </el-drawer>

  <el-drawer v-model="drawer" direction="rtl">
    <template #header>
      <h4>{{ userParams.id ? '更新用户' : '添加用户' }}</h4>
    </template>
    <template #default>
      <div>
        <el-form ref="formRef" :rules="rules" :model="userParams">
          <el-form-item label="用户姓名：" prop="name">
            <el-input placeholder="请输入用户姓名" v-model="userParams.name"></el-input>
          </el-form-item>
          <el-form-item label="用户昵称：" prop="username">
            <el-input placeholder="请输入用户昵称" v-model="userParams.username"></el-input>
          </el-form-item>
          <el-form-item label="用户密码：" prop="password" v-if="!userParams.id">
            <el-input placeholder="请输入用户密码" v-model="userParams.password"></el-input>
          </el-form-item>
        </el-form>
      </div>
    </template>
    <template #footer>
      <div style="flex: auto">
        <el-button @click="cancelClick">取消</el-button>
        <el-button type="primary" @click="confirmClick">确定</el-button>
      </div>
    </template>
  </el-drawer>
</template>
<script setup lang="ts">

import { ref, onMounted, reactive, nextTick } from 'vue'
import { reqSelectUser, reqRemoveUser, reqSetUserRole, reqUserInfo, reqAddOrUpdateUser, reqAllRole } from '@/api/aci/user/index'
import type { SetRoleData, UserResponseData, Records, User, AllRoleResponseData, AllRole } from '@/api/aci/user/type'
import { ElMessage } from 'element-plus'
import { useSearchReset, handleDelete, handleSave } from '@/composables'
import { createMinLengthValidator } from '@/composables'

let pageNo = ref<number>(1)
let pageSize = ref<number>(5)
//用户信息
let total = ref<number>(0)
let userArr = ref<Records>([])
//获取form组件
let formRef = ref<any>()
//控制抽屉的显示和隐藏
let drawer = ref<boolean>(false)
//分配角色的抽屉
let drawer1 = ref<boolean>(false)
onMounted(() => {
  getHasUser()
})
let userParams = reactive<User>({
  username: '',
  name: '',
  password: ''

})
//存储全部值位的数组
let allRole = ref<AllRole>([])
//当前用户已有的值位
let userRole = ref<AllRole>([])

//顶部复选框全选
let checkAll = ref<boolean>(false)
//设置全选的不确定的初始值
let isIndeterminate = ref<boolean>(true)
//准备一个数组批量id
let selectIdArr = ref<User[]>([])

// 全选框发生变化
let handleCheckAllChange = (val: boolean) => {
  userRole.value = val ? allRole.value : []
  isIndeterminate.value = false
}
const handleCheckedCitiesChange = (value: string[]) => {
  checkAll.value = value.length === allRole.value.length
  isIndeterminate.value = !(value.length === allRole.value.length)
}


const getHasUser = async (pager = 1) => {
  pageNo.value = pager;

  let result: UserResponseData = await reqUserInfo(pageNo.value, pageSize.value, keyword.value)
  console.log(result);
  if (result.code == 200) {
    total.value = result.data.total
    userArr.value = result.data.records
  }
}

const { keyword, search, reset } = useSearchReset(getHasUser)

//下拉菜单变化
let handleSizeChange = () => {
  getHasUser();
}
//添加用户显示抽屉
const addUser = () => {

  drawer.value = true
  Object.assign(userParams, {
    id: 0,
    username: '',
    name: '',
    password: ''

  })

  nextTick(() => {
    formRef.value.clearValidate('username')
    formRef.value.clearValidate('name')
    formRef.value.clearValidate('password')
  })
}

const updateUser = (row: User) => {
  drawer.value = true
  Object.assign(userParams, row)
  nextTick(() => {
    formRef.value.clearValidate('name')
    formRef.value.clearValidate('username')
  })
}
//  保存 draw1分配角色
const confirmClick = async () => {
  await formRef.value.validate();

  await handleSave(
    () => reqAddOrUpdateUser(userParams),
    {
      isUpdate: !!userParams.id,
      onSuccess: () => {
        drawer.value = false
        getHasUser(userParams.id ? pageNo.value : 1);
        window.location.reload();
      },
      onError: () => {
        drawer.value = false
      },
    },
  )
}
const cancelClick = () => {
  drawer.value = false
}

//校验用户规则
const rules = {
  username: [{ required: true, trigger: 'blur', validator: createMinLengthValidator(5, '用户长度应大于5位') }],
  name: [{ required: true, trigger: 'blur', validator: createMinLengthValidator(5, '用户昵称长度应大于5位') }],
  password: [{ required: true, trigger: 'blur', validator: createMinLengthValidator(6, '密码长度应大于6位') }],
}

const setRole = async (row: User) => {
  drawer1.value = true
  Object.assign(userParams, row)
  console.log(userParams.id);
  let result: AllRoleResponseData = await reqAllRole((userParams.id as number))
  if (result.code == 200) {
    allRole.value = result.data.allRolesList
    userRole.value = result.data.assignRoles
    drawer1.value = true
  }
}

// draw1的确定 按钮
const save = async () => {
  let data: SetRoleData = {
    userId: (userParams.id as number),
    roleIdList: userRole.value.map(item => item.id as number)
  }

  let result: any = await reqSetUserRole(data)
  if (result.code == 200) {
    ElMessage({
      type: 'success',
      message: "分配值位成功"
    })
    drawer1.value = false,
      getHasUser(pageNo.value)
  } else {
    ElMessage({
      type: 'error',
      message: "分配值位失败"
    })
    drawer1.value = false
  }

}

const deleteUser = async (num: number) => {
  await handleDelete(
    () => reqRemoveUser(num),
    {
      onSuccess: () => {
        getHasUser(userArr.value.length > 1 ? pageNo.value : pageNo.value - 1)
      },
    },
  )
}

//复选框选择table
const selectChange = (value: any) => {
  console.log(value);
  selectIdArr.value = value
}
//批量删除的按钮
const deleteSelectUser = async () => {
  let idList: any = selectIdArr.value.map(item => { return item.id })

  await handleDelete(
    () => reqSelectUser(idList),
    {
      onSuccess: () => {
        getHasUser(userArr.value.length > 1 ? pageNo.value : pageNo.value - 1)
      },
    },
  )
}
</script>
<style lang="scss">
.form {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
