<template>
  <el-card>
    <el-table border style="margin: 10px 0px;" :data="skuArr">
      <el-table-column label="序号" type="index" align="center" width="80px"></el-table-column>
      <el-table-column label="名称" width="200px" show-overflow-tooltip prop="skuName"></el-table-column>
      <el-table-column label="描述" width="200px" show-overflow-tooltip prop="skuDesc"></el-table-column>
      <el-table-column label="默认图片" width="150px">
        <template #="{ row }">
          <img :src="row.skuDefaultImg" alt="" style="height: 100px; width: 100px;">
        </template>
      </el-table-column>
      <el-table-column label="重量(g)" width="150px" prop="weight"></el-table-column>
      <el-table-column label="价格(元)" width="150px" prop="price"></el-table-column>
      <el-table-column label="操作" width="250px" fixed="right">
        <template #="{ row }">
          <el-button type="primary" size="small" :icon="row.isSale == 1 ? 'Bottom' : 'Top'"
            @click="updataSale(row)"></el-button>
          <el-button type="primary" size="small" icon="Edit" @click="updateSku"></el-button>
          <el-button type="primary" size="small" icon="InfoFilled" @click="findSku(row)" value="rtl"></el-button>

          <el-popconfirm :title="`你确定要删除${row.skuName}嘛?`" width="200px" @confirm="RemoveSku(row.id)">
            <template #reference>
              <el-button type="primary" size="small" icon="Delete"></el-button>
            </template>
          </el-popconfirm>

        </template>
      </el-table-column>
    </el-table>
    <el-pagination v-model:current-page="pageNo" v-model:page-size="pageSize" :page-sizes="[10, 20, 30, 40]"
      :background="true" layout=" prev, pager, next, jumper,->,sizes,total" :total="total" @current-change="getHasSku"
      @size-change="handler" />
    <!-- 抽屉组件 -->

    <el-drawer v-model="drawer" direction="rtl">
      <template #header>
        <h4>查看商品详情</h4>
      </template>
      <template #default>
        <div>
          <el-form>
            <el-row style="margin: 10px 0px;">
              <el-col :span="6">名称</el-col>
              <el-col :span="18">{{ skuInfo.skuName }}</el-col>
            </el-row>
            <el-row style="margin: 10px 0px;">
              <el-col :span="6">描述</el-col>
              <el-col :span="18">{{ skuInfo.skuDesc }}</el-col>
            </el-row>
            <el-row style="margin: 10px 0px;">
              <el-col :span="6">价格</el-col>
              <el-col :span="18">{{ skuInfo.price }}</el-col>
            </el-row>

            <el-row style="margin: 10px 0px;">
              <el-col :span="6">平台属性</el-col>
              <el-col :span="18">
                <el-tag v-for="item in skuInfo.skuAttrValueList" type="info" :key="item.id" style="margin: 5px;">{{
                  item.valueName }}</el-tag>
              </el-col>
            </el-row>
            <el-row style="margin: 10px 0px;">
              <el-col :span="6">销售属性</el-col>
              <el-col :span="18">
                <el-tag type="danger" style="margin: 5px;" v-for="item in skuInfo.skuSaleAttrValueList"
                  :key="item.id">{{ item.saleAttrValueName }} </el-tag>
              </el-col>
            </el-row>
            <el-row style="margin: 10px 0px;">
              <el-col :span="6">商品图片</el-col>
              <el-col :span="18">
                <el-carousel :interval="4000" type="card" height="200px">
                  <el-carousel-item v-for="item in skuInfo.skuImageList" :key="item.id">
                    <img style="width: 100%;height: 100%;" :src="item.imgUrl" alt="">
                  </el-carousel-item>
                </el-carousel>
              </el-col>
            </el-row>

          </el-form>
        </div>
      </template>
      <template #footer>
        <div style="flex: auto">

        </div>
      </template>
    </el-drawer>

  </el-card>
</template>
<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { reqRemoveSku, reqSkuInfo, reqCancelSale, reqSaleSku, reqSkuList } from '@/api/product/sku/index'
import type { SkuInfoData, SkuResponseoData, SkuData } from '@/api/product/sku/type';
import { ElMessage } from 'element-plus';

//抽屉的显示隐藏
let drawer = ref<boolean>(false)
//当前页码
let pageNo = ref<number>(1);
//每页展示几条数组
let pageSize = ref<number>(10);
//sku总量
let total = ref<number>(0);
//sku数组
let skuArr = ref<SkuData[]>([])
//sku
let skuInfo = ref<any>({})
//获取sku数据
onMounted(() => {
  getHasSku()
})
const getHasSku = async (pager = 1) => {
  pageNo.value = pager
  let result: SkuResponseoData = await reqSkuList(pageNo.value, pageSize.value)
  if (result.code == 200) {
    total.value = result.data.total;
    skuArr.value = result.data.records;
  } else {
    ElMessage({ type: 'error', message: '获取SKU列表失败' })
  }
}
// 当前页码大小变化 自动注入当前页数
const handler = (num: number) => {
  // pageSize.value= num;
  getHasSku()
  console.log(num);

}
//上架或下架
const updataSale = async (row: SkuData) => {
  try {
    if (row.isSale == 1) {
      await reqCancelSale((row.id as number));
      ElMessage({ type: 'success', message: '下架成功' })
      row.isSale = 0
    } else {
      await reqSaleSku((row.id as number));
      ElMessage({ type: 'success', message: '上架成功' })
      row.isSale = 1
    }
    getHasSku(pageNo.value)
  } catch {
    ElMessage({ type: 'error', message: row.isSale == 1 ? '下架失败' : '上架失败' })
  }
}
const updateSku = () => {
  ElMessage({
    type: 'success',
    message: '程序员在更新'
  })
}

//查看商品
const findSku = async (row: SkuData) => {
  drawer.value = true
  try {
    let result: SkuInfoData = await reqSkuInfo((row.id as number))
    skuInfo.value = result.data
  } catch {
    ElMessage({ type: 'error', message: '获取商品详情失败' })
  }
}

const RemoveSku = async (id: number) => {
  let result: any = await reqRemoveSku(id)
  if (result.code == 200) {
    ElMessage({
      type: 'success',
      message: '删除成功'
    })
    getHasSku(skuArr.value.length > 1 ? pageNo.value : pageNo.value - 1)
  } else {
    ElMessage({
      type: 'error',
      message: '系统数据删除失败'
    })
  }
}
</script>
<style lang="scss" scoped>
.el-carousel__item h3 {
  color: #475669;
  opacity: 0.75;
  line-height: 200px;
  margin: 0;
  text-align: center;
}

.el-carousel__item:nth-child(2n) {
  background-color: #99a9bf;
}

.el-carousel__item:nth-child(2n + 1) {
  background-color: #d3dce6;
}
</style>