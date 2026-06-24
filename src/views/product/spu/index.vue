<template>
  <category :scene=scene></category>
  <el-card style="margin: 10px 0px;">
    <div v-show="scene == 0">
      <el-button @click="addSpu" type="primary" size="default" icon="Plus"
        :disabled="CategoryStore.c3id ? false : true">添加SPU</el-button>
      <el-table border style="margin: 10px 0px;" :data="records">
        <el-table-column label="序号" type="index" align="center" width="80px"></el-table-column>
        <el-table-column label="SPU名称" prop="spuName"></el-table-column>
        <!-- show-overflow-tooltip 文字展示一行 -->
        <el-table-column label="SPU描述" prop="description"></el-table-column>
        <el-table-column label="SPU操作">
          <template #="{ row }">
            <el-button type='primary' size="small" icon="Plus" title="添加SKU" @click="addsku(row)"></el-button>
            <el-button type="primary" size="small" icon="Edit" title="添加SPU" @click="updateSpu(row)"></el-button>
            <el-button type="primary" size="small" icon="View" title="添加SKU列表" @click="findSku(row)"></el-button>
            <el-popconfirm @confirm="DeleteSpu(row)" :title="`你确定删除 ${row.spuName} 吗?`" width="200px">
              <template #reference>
                <el-button type="primary" size="small" icon="Delete" title="删除SPU"></el-button>
              </template>
            </el-popconfirm>

          </template>
        </el-table-column>
      </el-table>
      <!-- 分页器 -->
      <el-pagination v-model:current-page="pageNo" v-model:page-size="pageSize" :page-sizes="[3, 5, 7, 9]"
        :background="true" layout=" prev, pager, next, jumper,->,sizes,total" :total="total" @current-change="getHasSpu"
        @size-change="changeSize" />
    </div>

    <!-- 添加sku -->
    <skuForm ref="sku" v-show="scene == 2" @changeScene="changeScene"></skuForm>
    <!-- 新增和添加spu  -->
    <spu-form v-show="scene == 1" @changeScene="changeScene" ref="spu"></spu-form>
    <!-- dialog对话框 -->
    <el-dialog v-model="show" title="sku列表">
      <el-table border :data="skuArr">
        <el-table-column label="SKU名字" prop='skuName'></el-table-column>
        <el-table-column label="SKU价格" prop='price'></el-table-column>
        <el-table-column label="SKU重量" prop='weight'></el-table-column>
        <el-table-column label="SKU图片">
          <template #="{ row }">
            <img :src="row.skuDefaultImg" style="width: 100px;height: 100px;" alt="">
          </template>
        </el-table-column>
      </el-table>
    </el-dialog>
  </el-card>
</template>
<script setup lang="ts">
//引入sku和spu的组件
import skuForm from './skuForm.vue';

import { ref, watch, onBeforeUnmount } from 'vue'
//引入类型
import type { SkuData, HasSpuResponseData, Records, SpuData, SkuInfoData } from '@/api/product/spu/type';
//引入分类仓库
import UserCategoryStore from '@/store/modules/category';
import { reqHasSpu, reqRemoveSpu, reqSkuList } from '@/api/product/spu';
import SpuForm from './spuForm.vue';
import { ElMessage } from 'element-plus';
//dialog显示和隐藏
let show = ref<boolean>(false)
let CategoryStore = UserCategoryStore()

let scene = ref<number>(0);
// 分页器默认页码
let pageNo = ref<number>(1)
//每一页展示几条数据
let pageSize = ref<number>(3)
//定义数组
let records = ref<Records>([])
//存储已有总页数
let total = ref<number>(0)
//获取子组件实例
let spu = ref<any>()
//获取sku子组件实例
let sku = ref<any>()
//存储sku数据
let skuArr = ref<SkuData[]>([])
//监听三级分类ID变化
watch(() => CategoryStore.c3id, () => {
  if (!CategoryStore.c3id) return
  getHasSpu()
})
//三级分类下的全部已有spu
const getHasSpu = async (pager = 1) => {
  let result: HasSpuResponseData = await reqHasSpu(pageNo.value, pageSize.value, CategoryStore.c3id)
  pageNo.value = pager

  if (result.code == 200) {
    records.value = result.data.records
    total.value = result.data.total
  } else {
    ElMessage({ type: 'error', message: '获取SPU列表失败' })
  }
}
//分页器的下拉菜单
const changeSize = () => {
  getHasSpu()
}
//点击添加新的spu
const addSpu = () => {
  // 切换1
  scene.value = 1
  spu.value.initAddSpu(CategoryStore.c3id)
}
//子组件spuform
const changeScene = (obj: any) => {
  scene.value = obj.flag
  //
  if (obj.params == 'update') {
    getHasSpu(pageNo.value)
  } else {
    getHasSpu()
  }

}
//修改spu 切换场景1
const updateSpu = (row: SpuData) => {
  scene.value = 1;
  console.log(spu.value);
  spu.value.initHasSpuData(row)


}

//切换为场景2
const addsku = (row: SpuData) => {
  scene.value = 2;
  // 调用子组件的方法，初始化添加sku的数据
  sku.value.initSkuData(CategoryStore.c1id, CategoryStore.c2id, row)
  console.log(CategoryStore.c1id, CategoryStore.c2id, row);

}
//查看sku列表
const findSku = async (row: SpuData) => {
  let result: SkuInfoData = await reqSkuList((row.id as number))
  if (result.code == 200) {
    skuArr.value = result.data,
      show.value = true
  } else {
    ElMessage({ type: 'error', message: '获取SKU列表失败' })
  }
}

//删除spu
const DeleteSpu = async (row: SpuData) => {
  let result: any = await reqRemoveSpu((row.id as number))
  if (result.code == 200) {
    ElMessage({
      type: 'success',
      message: '删除spu成功'
    });
    //获取现有的spu
    getHasSpu(records.value.length > 1 ? pageNo.value : pageNo.value - 1)
  } else {
    ElMessage({
      type: 'error',
      message: '删除spu失败'
    })
  }

}
//路由组件销毁
onBeforeUnmount(() => {
  CategoryStore.$reset()
})
</script>
<style lang="scss"></style>