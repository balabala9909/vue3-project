<template>
  <!-- 三级分类全局组件 -->
  <category :scene="scene"></category>

  <el-card style="margin: 10px 0px;">
    <div v-show="scene == 0">
      <el-button type="primary" icon="Plus" size="default" :disabled="categoryStore.c3id ? false : true"
        @click="AddAttr">添加平台属性</el-button>
      <!-- 属性内容 -->
      <el-table border style="margin:10px 0px" :data="attrArr">
        <el-table-column label="序号" type="index" align="center" width="80px"></el-table-column>
        <el-table-column label="属性名称" width="120px" prop="attrName"></el-table-column>
        <el-table-column label="属性值名称">
          <!-- row 属性对象 -->
          <template #="{ row }">
            <el-tag style="margin: 5px;" v-for="(item) in row.attrValueList" :key="item.id">{{ item.valueName
            }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="120px">
          <template #="{ row }">
            <!-- 修改已有属性 -->
            <el-button type="primary" size="small" icon="Edit" @click="updateAttr(row)"></el-button>

            <el-popconfirm title="你确定要删除吗?" width="200px" @confirm="deleteAttr(row.id)">
              <template #reference>
                <el-button type="primary" size="small" icon="Delete"></el-button>
              </template>
            </el-popconfirm>
          </template>
        </el-table-column>

      </el-table>
    </div>
    <div v-show="scene == 1">
      <el-form>
        <el-form-item label="属性名称">
          <el-input placeholder="请输入属性名称" v-model="attrParams.attrName"></el-input>
        </el-form-item>
      </el-form>
      <el-button @click="addAttrValue" type="primary" size="default" icon="plus"
        :disabled="attrParams.attrName ? false : true">添加按钮</el-button>
      <el-button @click="cancel">取消</el-button>
      <el-table border style="margin: 10px 0px;" :data="attrParams.attrValueList">
        <el-table-column label="序号" width="80px" type="index" align="center"></el-table-column>
        <el-table-column label="属性值名称">
          <template #="{ row, $index }">
            <!-- row当前属性值对象 -->
            <el-input :ref="(vc: any) => { inputArr[$index] = vc }" v-if="row.flag" @blur="toLook(row, $index)"
              size="small" placeholder="请输入属性值名称" v-model="row.valueName"></el-input>
            <div v-else @click="toEdit(row, $index)"> {{ row.valueName }}</div>
          </template>
        </el-table-column>
        <el-table-column label="属性值操作">
          <template #="{ index }">
            <el-button type="primary" size="small" icon="Delete"
              @click="attrParams.attrValueList.splice(index, 1)"></el-button>
          </template>

        </el-table-column>
      </el-table>
      <el-button type="primary" @click="save"
        @disabled="attrParams.attrValueList.length > 0 ? false : true">保存</el-button>
      <el-button type="primary" @click="cancel">取消</el-button>
    </div>
  </el-card>


</template>
<script setup lang="ts">
import { watch, ref, reactive, nextTick, onBeforeUnmount } from 'vue'
//引入获取属性值的接口
import { reqAttr, reqAddOrUpdateAttr, reqRemoveAttr } from '@/api/product/attr';
import UserCategoryStore from '@/store/modules/category';
import type { AttrResponseData, Attr, AttrValue } from '@/api/product/attr/type';
import { ElMessage } from 'element-plus';
const categoryStore = UserCategoryStore();
let attrArr = ref<Attr[]>([])

//准备一个数组，用来存放对印的组件实例 el-input
let inputArr = ref<any>([])

// 显示或隐藏
let scene = ref<number>(0)  //scene =0 显示属性，scene=1 显示添加属性
//手机新增属性
//输入框的查看和编辑模式

let attrParams = reactive<Attr>({
  attrName: "", //新增属性名字
  attrValueList: [    //新增属性值的数组
  ],
  categoryId: '', //三级分类的id
  categoryLevel: 3, //三级分类


  //  id?:number,
  // attrName:string,
  // categoryId:number|string,
  // cagegoryLevel:number,
  // attrValueList:AttrValueList
})
//编辑转查看
const toLook = (row: AttrValue, $index: number) => {

  if (row.valueName.trim() == '') {
    //删除对应属性值为空的数组
    attrParams.attrValueList.splice($index, 1)
    ElMessage({
      type: 'error',
      message: '输入框不能为空'
    })
    return
  }
  //重复的属性值
  let repeat = attrParams.attrValueList.find((item) => {
    if (item != row) {
      //扣除自己
      return item.valueName === row.valueName
    }
  })
  if (repeat) {
    //将重复的属性值从数组中干掉
    attrParams.attrValueList.splice($index, 1)
    ElMessage({
      type: 'error',
      message: '属性值不能重复'
    })
    return

  }

  row.flag = false
}

//查看转编辑
const toEdit = (row: AttrValue, $index: number) => {
  row.flag = true
  nextTick(() => {
    inputArr.value[$index].focus();
  })
}

// 监听三级
watch(() => categoryStore.c3id, () => {
  // console.log(123);
  if (!categoryStore.c3id) {
    attrArr.value = []
    return
  }
  getAttr()

})

const getAttr = async () => {
  const { c1id, c2id, c3id } = categoryStore
  let result: AttrResponseData = await reqAttr(c1id, c2id, c3id)
  if (result.code == 200) {
    attrArr.value = result.data
  } else {
    ElMessage({ type: 'error', message: '获取属性数据失败' })
  }
}
//修改添加属性的组件出现
const AddAttr = () => {
  //添加属性 按钮的回调
  Object.assign(attrParams, {
    attrName: "", //新增属性名字
    attrValueList: [    //新增属性值的数组
    ],
    categoryId: categoryStore.c3id, //三级分类的id
    categoryLevel: 3 //三级分类
  })
  scene.value = 1

}

//修改已有属性的组件出现 
const updateAttr = (row: Attr) => {
  scene.value = 1
  Object.assign(attrParams, JSON.parse(JSON.stringify(row)))
}
//取消按钮
const cancel = () => {
  scene.value = 0
}
//添加属性值的按钮
const addAttrValue = () => {
  attrParams.attrValueList.push({
    valueName: '',
    flag: true //控制每个属性值的编辑
  });
  //获取最后的input组件聚焦
  nextTick(() => {
    inputArr.value[attrParams.attrValueList.length - 1].focus()
  })
}
//保存属性值
const save = async () => {
  const result: any = await reqAddOrUpdateAttr(attrParams)
  if (result.code == 200) {
    scene.value = 0 //切换场景
    ElMessage({
      type: 'success',
      message: attrParams.id ? '修改成功' : '添加成功'

    })
    //获取所有属性值
    getAttr()
  } else {
    ElMessage({
      type: 'error',
      message: attrParams.id ? '修改失败' : '添加失败'
    })
  }
}
//删除已有属性值
const deleteAttr = async (attrId: number) => {
  let result: any = await reqRemoveAttr(attrId)
  if (result.code == 200) {
    ElMessage({
      type: 'success',
      message: '删除成功'
    })
    // 再次获取属性和属性值
    getAttr()
  } else {
    ElMessage({
      type: 'error',
      message: '删除失败'
    })
  }

}
//卸载前清空
onBeforeUnmount(() => {
  categoryStore.$reset();
})
</script>
<style lang="scss"></style>