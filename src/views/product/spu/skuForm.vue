<template>
  <el-form label-width="100px">
    <!-- 名称 -->
    <el-form-item label="sku名称">
      <el-input placeholder="SKU名称" v-model="skuParams.skuName"></el-input>
    </el-form-item>
    <!-- 价格 -->
    <el-form-item label="价格（元）">
      <el-input type="number" placeholder="价格（元）" v-model="skuParams.price"></el-input>
    </el-form-item>
    <!-- 重量 -->
    <el-form-item label="重量（克）">
      <el-input type="number" placeholder="重量（克）" v-model="skuParams.weight"></el-input>
    </el-form-item>
    <!-- 描述 -->
    <el-form-item label="sku描述">
      <el-input type="textarea" placeholder="SKU描述" v-model="skuParams.skuDesc"></el-input>
    </el-form-item>
    <!-- 平台属性 -->
    <el-form-item label="平台属性">
      <el-form :inline="true">
        <!-- 手机一级 -->
        <el-form-item label-width="100px" v-for="(item) in attrArr" :key="item.id" :label="item.attrName">
          <el-select v-model="item.attrIdAndValueId" style="width: 150px;">
            <el-option :value="`${item.id}:${attrValue.id}`" v-for="(attrValue) in item.attrValueList"
              :key="attrValue.id" :label="attrValue.valueName"></el-option>
          </el-select>
          <!-- 电池容量 -->
        </el-form-item>

      </el-form>
    </el-form-item>

    <el-form-item label="销售属性">
      <el-form>
        <el-form-item label-width="70px" v-for="(item) in saleArr" :key="item.id" :label="item.saleAttrName">
          <el-select v-model="item.saleIdAndValueId" style="width: 150px;">
            <el-option :value="`${item.id}:${saleAttrValue.id}`" v-for="(saleAttrValue) in item.spuSaleAttrValueList"
              :key="saleAttrValue.id" :label="saleAttrValue.saleAttrValueName">
            </el-option>
          </el-select>
        </el-form-item>
      </el-form>
    </el-form-item>


    <el-form-item label="图片名称">
      <el-table ref="table" border :data="imgArr">
        <el-table-column type="selection" width="80px" align="center"></el-table-column>
        <el-table-column label="图片">
          <template #="{ row }">
            <img :src="row.imgUrl" style="width: 100px;height: 100px;" alt="">
          </template>
        </el-table-column>
        <el-table-column label="名称" prop="imgName"></el-table-column>
        <el-table-column label="操作">
          <template #="{ row }">
            <el-button type="primary" size="small" @click="handler(row)">设置默认</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-form-item>
    <el-form-item>
      <el-button type="primary" size="default" @click="save">保存</el-button>
      <el-button type="primary" size="default" @click="cancel">取消</el-button>
    </el-form-item>
  </el-form>
</template>
<script setup lang="ts">
import { reqAttr } from '@/api/product/attr';
import { reqSpuImageList, reqSpuHasSaleAttr, reqAddSku } from '@/api/product/spu';
import { ref, reactive } from 'vue';
import type { SkuData } from '@/api/product/spu/type';
import { ElMessage } from 'element-plus';

//获取table组件实例
let table = ref<any>()

//平台属性
let attrArr = ref<any>([])
//销售属性
let saleArr = ref<any>([])
//照片墙
let imgArr = ref<any>([])
const cancel = () => {
  $emit('changeScene', { flag: 0, params: '' })
}
//收集sku参数
let skuParams = reactive<SkuData>({
  //父组件传递过来的数组
  "cateGory3Id": "",
  "spuId": "",
  "tmId": "",
  // v-model收集
  "skuName": "",
  "price": "",
  "weight": "",
  "skuDesc": "",
  "skuAttrValueList": [
    // {
    //   "attrId": "",
    //   "valueId": "",
    // }
  ],
  "skuSaleAttrValueList": [
    // {
    //   "saleAttrId": "",
    //   "saleAttrValueId": "",
    // }
  ],
  "skuDefaultImg": ""
})



//获取父组件的数据
const initSkuData = async (c1Id: number | string, c2Id: number | string, spu: any) => {
  skuParams.cateGory3Id = spu.category3Id;
  skuParams.spuId = spu.id;
  skuParams.tmId = spu.tmId;

  try {
    let result: any = await reqAttr(c1Id, c2Id, spu.category3Id)
    let result1: any = await reqSpuHasSaleAttr(spu.id)
    let result2: any = await reqSpuImageList(spu.id)

    attrArr.value = result.data;
    saleArr.value = result1.data;
    imgArr.value = result2.data
  } catch {
    ElMessage({ type: 'error', message: '获取SKU数据失败' })
  }
}

//图片点击事件设置默认
const handler = (row: any) => {
  //复选框选中
  console.log('1111111', row);
  //选中的图片
  console.log('2222222', imgArr.value);
  //所有的图片
  imgArr.value.forEach((item: any) => {
    table.value.toggleRowSelection(item, false)
  });


  table.value.toggleRowSelection(row, true);

  skuParams.skuDefaultImg = row.imgUrl

}
//保存按钮
const save = async () => {
  //整理参数
  // 平台属性
  skuParams.skuAttrValueList = attrArr.value.reduce((prev: any, next: any) => {
    if (next.attrIdAndValueId) {
      let [attrId, valueId] = next.attrIdAndValueId.split(':')
      prev.push({
        attrId,
        valueId
      })

    } return prev
  }, []);
  //销售属性
  skuParams.skuSaleAttrValueList = saleArr.value.reduce((prev: any, next: any) => {
    if (next.saleIdAndValueId) {
      let [saleAttrId, saleAttrValueId] = next.saleIdAndValueId.split(":");
      prev.push({
        saleAttrId,
        saleAttrValueId
      })

    }
    return prev
  }, [])
  //请求sku
  let result: any = await reqAddSku(skuParams)
  if (result.code == 200) {
    ElMessage({
      type: 'success',
      message: '添加sku成功'
    });
    $emit('changeScene', { flag: 0, params: '' })
  } else {
    ElMessage({
      type: 'error',
      message: '添加sku失败'
    })
  }
}
//对外暴露的方法
defineExpose({ initSkuData })

//自定义事件
let $emit = defineEmits(['changeScene'])
</script>
<style lang="scss"></style>