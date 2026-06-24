<template>


  <el-card>
    <el-form class="form">
      <el-form-item label="用户名：">
        <el-input v-model="keywords" placeholder="请输入职位名"></el-input>
      </el-form-item>
      <el-form-item>

        <el-button type="primary" size="default" :disabled="keywords.trim().length ? false : true"
          @click="search">搜索</el-button>
        <el-button type="primary" size="default" @click="reset">重置</el-button>

      </el-form-item>
    </el-form>
  </el-card>

  <el-card style="margin: 10px 0px;">
    <el-button type="primary" size="default" icon="Plus" @click='addRole'>添加职位</el-button>
    <el-table :data="AllRole" style="margin: 10px 0px;" border>
      <el-table-column type="index" label="#"></el-table-column>
      <el-table-column label="id" align="center" prop="id"></el-table-column>
      <el-table-column label="用户昵称" show-overflow-tooltip align="center" prop="roleName"></el-table-column>
      <el-table-column label="创建时间" show-overflow-tooltip align="center" prop="createTime"></el-table-column>
      <el-table-column label="更新时间" show-overflow-tooltip align="center" prop="updateTime"></el-table-column>
      <el-table-column label="操作" align="center" width="300px">
        <template #="{ row }">
          <el-button type="primary" size="small" icon="User" @click="setPromisstion(row)">分配角色</el-button>
          <el-button type="primary" size="small" icon="Edit" @click="updateRole(row)">编辑</el-button>

          <el-popconfirm width="260px" :title="`你确定删除${row.roleName}`" @confirm="deleteRole(row.id)">
            <template #reference>
              <el-button type="primary" size="small" icon="Delete">删除</el-button>
            </template>
          </el-popconfirm>

        </template>
      </el-table-column>

    </el-table>
    <el-pagination v-model:current-page="pageNo" v-model:page-size="pageSize" :page-sizes="[5, 7, 9, 11]"
      :background="true" layout="prev, pager, next, jumper,-> ,total, sizes, " :total="total"
      @current-change="getHasRole" @size-change="sizechange" />

  </el-card>
  <!-- 弹出的对话框 -->
  <el-dialog v-model="dialogVisite" :title="RoleParams.id ? '更新职位' : '添加职位'">
    <el-form :model="RoleParams" :rules="rules" ref="form">
      <el-form-item label="职位名称" prop="roleName">
        <el-input v-model="RoleParams.roleName" placeholder="请你输入职位的名称"></el-input>
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="save">确定</el-button>
      </div>
    </template>

  </el-dialog>
  <!-- 编辑权限的对话框 -->
  <el-drawer v-model="drawer1" direction="rtl" size="500px">
    <template #header>
      <h4>分配权限</h4>
    </template>
    <template #default>
      <!-- 树形控件-->
      <!-- style="max-width: 600px" -->

      <el-tree-v2 ref='treev2' style="max-width: 600px;" node-key="id" :data="menuArr" show-checkbox default-expand-all
        :default-checked-keys="defaultCheckedKeys" :expand-on-click-node="false" :props="defaultProps" />


    </template>
    <template #footer>
      <div style="flex: auto">
        <el-button @click="drawer1 = false">取消</el-button>
        <el-button type="primary" @click="confirmClick">确定</el-button>
      </div>
    </template>
  </el-drawer>
</template>
<script setup lang="ts">
import { ref, onMounted, reactive, nextTick } from 'vue'
import { reqDeleteList, reqAddMenuList, reqAllMenuList, reqAllRoleList, reqAddOrUpdateRole } from '@/api/aci/role/index'
import type { MenuResponseData, RoleResponseData, RoleData, Records, MenuList } from '@/api/aci/role/type'
import useLayOutSettingStore from '@/store/modules/setting'
import { ElMessage } from 'element-plus'

const settingstore = useLayOutSettingStore()
//控制权限管理的对话框
const drawer1 = ref<boolean>(false)
//控制对话框的显示和隐藏
let dialogVisite = ref<boolean>(false)
let pageNo = ref<number>(1)
let pageSize = ref<number>(5)
//输入的字符
let keywords = ref<string>('')
//收集角色
let AllRole = ref<Records>([])
//获取form组件实例
let form = ref<any>()
//职位总个数
let total = ref<number>(0)
let treev2 = ref<any>()

let dialogFormVisible = ref<boolean>(false)

//存储用户权限
let menuArr = ref<MenuList>([])
//存储勾选的权限
let defaultCheckedKeys = ref<number[]>([])
const sizechange = () => {
  getHasRole()
}
//挂载的时候
onMounted(() => {
  getHasRole()
})
//获取用户角色
const getHasRole = async (pager = 1) => {
  pageNo.value = pager
  let result: RoleResponseData = await reqAllRoleList(pageNo.value, pageSize.value, keywords.value)
  if (result.code == 200) {
    total.value = result.data.total
    AllRole.value = result.data.records
  } else {
    ElMessage({ type: 'error', message: '获取角色列表失败' })
  }
}
const search = () => {
  getHasRole()
}
//重置
const reset = () => {
  settingstore.refresh = !settingstore.refresh
}
//添加职位
const addRole = () => {
  // let result = await reqAddOrUpdateRole(row)
  dialogVisite.value = true
  Object.assign(RoleParams, {
    roleName: '',
    id: 0
  });
  nextTick(() => {
    form.value.clearValidate('roleName')
  })
}
const updateRole = (row: RoleData) => {
  dialogVisite.value = true
  Object.assign(RoleParams, row)
  nextTick(() => {
    form.value.clearValidate('roleName')
  })
}

//新增职位
const RoleParams = reactive<RoleData>({
  roleName: ''
})

//role校验规则
const validatorRoleName = (_rule: any, value: any, callBack: any) => {
  if (value.trim().length >= 2) {
    callBack()
  } else {
    callBack(new Error('职位名称至少为2位'))
  }
}
//添加校验规则
const rules = {
  roleName: [
    { required: true, trigger: 'blur', validator: validatorRoleName }
  ]
}
//保存校验规则
const save = async () => {
  await form.value.validate()
  const result = await reqAddOrUpdateRole(RoleParams)
  console.log(result);
  if (result.code == 200) {
    ElMessage({
      type: 'success',
      message: RoleParams.id ? '更新职位成功' : '添加职位成功'
    })
    dialogVisite.value = false
    getHasRole(RoleParams.id ? pageNo.value : 1)
  } else {
    ElMessage({
      type: 'error',
      message: RoleParams.id ? '更新职位失败' : '添加职位失败'
    })


  }

}
//拿到四级的select
const filterSelectArr = (AllData: any, initArr: any) => {
  // console.log('11111', AllData);

  AllData.forEach((item: any) => {
    if (item.select && item.level == 4) {

      initArr.push(item.id)
    }
    if (item.children && item.children.length > 0) {
      filterSelectArr(item.children, initArr)
    }

  })
  return initArr
}
// 分类权限
const setPromisstion = async (row: RoleData) => {

  drawer1.value = true
  Object.assign(RoleParams, row)
  console.log(RoleParams.id);

  let result: MenuResponseData = await reqAllMenuList(RoleParams.id as number)
  console.log(result);
  if (result.code == 200) {
    menuArr.value = result.data
    defaultCheckedKeys.value = filterSelectArr(menuArr.value, [])
  }

}

//树形控件
// import type { TreeNode, TreeNodeData } from 'element-plus'
// import { fa } from 'element-plus/es/locale/index.mjs'

// interface Tree {
//   id?: string
//   value?: string
//   label?: string
//   isPenultimate?: boolean
//   children?: MenuList,

// }
const defaultProps = {
  children: 'children',
  label: 'name'
}
// 权限的确定按钮
const confirmClick = async () => {
  let arr = treev2.value.getCheckedKeys()
  let arr1 = treev2.value.getHalfCheckedKeys()
  let permissionId = arr.concat(arr1)
  let roleid = (RoleParams.id as number)
  let result: any = await reqAddMenuList(roleid, permissionId)

  if (result.code == 200) {
    drawer1.value = false
    ElMessage({ type: 'success', message: '修改成功' })
    window.location.reload()
  } else {
    ElMessage({ type: 'error', message: '分配权限失败' })
  }
}

const deleteRole = async (id: number) => {
  let result: any = await reqDeleteList(id)
  console.log('3', result);

  if (result.code == 200) {

    ElMessage({ type: 'success', message: '删除成功' })
    getHasRole(AllRole.value.length > 1 ? pageNo.value : pageNo.value - 1)

  } else {
    ElMessage({ type: 'error', message: '修改失败' })
  }
}
</script>




<style lang="scss">
.form {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

:deep(.el-drawer) {
  .el-drawer__header {
    margin-bottom: 0;
    padding: 16px 20px;
    border-bottom: 1px solid #e4e7ed;
  }

  .el-drawer__body {
    padding: 20px;
    overflow-y: auto;
    flex: 1;
  }

  .el-drawer__footer {
    padding: 16px 20px;
    border-top: 1px solid #e4e7ed;
  }

  .el-tree-v2 {
    overflow: visible;
  }
}
</style>