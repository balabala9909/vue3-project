<template>
  <el-table :data="PermissionArr" style="width: 100%; margin-bottom: 20px" row-key="id" border>
    <el-table-column prop="name" label="名称" sortable />
    <el-table-column prop="code" label="权限值" sortable />
    <el-table-column prop="updateTime" label="修改时间" sortable />
    <el-table-column label="操作" sortable>
      <template #="{ row }">
        <el-button type="primary" size="small" :disabled="row.level == 4 ? true : false" @click="addPermission(row)">{{
          row.level == 3
            ? '添加功能' : '添加菜单' }}</el-button>
        <el-button type="primary" size="small" :disabled="row.level == 1 ? true : false"
          @click="updatePermission(row)">编辑</el-button>

        <el-popconfirm width="260px" :title="`你确定删除${row.name}?`" @confirm="deletePermission(row)">
          <template #reference>
            <el-button type="primary" size="small" :disabled="row.level == 1 ? true : false">删除</el-button>
          </template>
        </el-popconfirm>


      </template>
    </el-table-column>
  </el-table>
  <!-- 对话框 -->
  <el-dialog style="width: 400px;" v-model="dialogVisible" :title="menuData.id ? '更新菜单' : '添加菜单'">
    <el-form>
      <el-form-item label="名称">
        <el-input placeholder="请输入名称" v-model="menuData.name"></el-input>

      </el-form-item>
      <el-form-item label="权限值">
        <el-input placeholder="请输入权限值" v-model="menuData.code"></el-input>
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="save">确定</el-button>
      </div>
    </template>
  </el-dialog>

</template>
<script setup lang="ts">
import { ref, onMounted, reactive } from 'vue'
import { reqDeleteMenu, reqAllPermission, reqAddOrUpdateMenu } from '@/api/aci/menu/index'
import type { MenuParams, Permission, PermissionResponseData, PermisstionList } from '@/api/aci/menu/type'
import { ElMessage } from 'element-plus'
//存储菜单数组
let PermissionArr = ref<PermisstionList>([])
//控制对话框的显示和隐藏
let dialogVisible = ref<boolean>(false)
//携带对象
let menuData = reactive<MenuParams>({
  "code": "",
  "level": 0,
  "name": "",
  "pid": 0
})
onMounted(() => {
  getHasPermission()
})
const getHasPermission = async () => {
  let result: PermissionResponseData = await reqAllPermission()
  if (result.code == 200) {
    PermissionArr.value = result.data
  } else {
    ElMessage({ type: 'error', message: '获取菜单数据失败' })
  }
}
//点击添加
const addPermission = (row: Permission) => {
  Object.assign(menuData, {
    id: 0,
    "code": "",
    "level": 0,
    "name": "",
    "pid": 0
  })
  dialogVisible.value = true
  menuData.level = row.level + 1;
  menuData.pid = (row.id as number)
}
//点击编辑
const updatePermission = (row: Permission) => {
  dialogVisible.value = true
  Object.assign(menuData, row)
}
//保存菜单
const save = async () => {
  let result = await reqAddOrUpdateMenu(menuData)
  if (result.code == 200) {
    dialogVisible.value = false
    getHasPermission()
    ElMessage({ type: 'success', message: menuData.id ? '修改成功' : '添加成功' })
  } else {
    ElMessage({ type: 'error', message: menuData.id ? '修改失败' : '添加失败' })
  }
}
//删除
const deletePermission = async (row: Permission) => {
  let result = await reqDeleteMenu(row.id as number)
  if (result.code == 200) {
    dialogVisible.value = false
    getHasPermission()
    ElMessage({ type: 'success', message: '删除成功' })
    getHasPermission()
  } else {
    ElMessage({ type: 'error', message: '删除失败' })
  }
}
</script>
<style lang="scss"></style>