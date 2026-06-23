<template>
  <!-- <div>添加和修改spu</div> -->
  <el-form label-width="100px">
    <el-form-item label="SPU名称">
      <el-input placeholder="请输入SPU名称" v-model="SpuParams.spuName"></el-input>
    </el-form-item>

    <el-form-item label="SPU品牌">
      <el-select v-model="SpuParams.tmId">
        <el-option v-for="(item) in AllTradeMark" :key="item.id" :label="item.tmName" :value="item.id"></el-option>

      </el-select>
    </el-form-item>

    <el-form-item label="SPU描述">
      <el-input type="textarea" placeholder="请输入SPU描述" v-model="SpuParams.description"></el-input>
    </el-form-item>

    <el-form-item label="SPU图标">
      <!-- v-model:fileList 默认图片
      action 上传图片的接口地址
      list-type 文件列表类型 
      :on-preview-->
      <el-upload v-model:file-list="imgList" action="/api/admin/product/fileUpload" list-type="picture-card"
        :on-preview="handlePictureCardPreview" :on-remove="handleRemove" :before-upload="handlerUpload">
        <el-icon>
          <Plus />
        </el-icon>
      </el-upload>

      <el-dialog v-model="dialogVisible">
        <img w-full :src="dialogImageUrl" alt="Preview Image" style="width: 100%;height:100%;" />
      </el-dialog>
    </el-form-item>

    <el-form-item label="SPU销售属性">
      <el-select v-model="saleAttrIdAndValueName" style="width: 100px;"
        :placeholder="unSelectSaleAttr.length ? `还未选择${unSelectSaleAttr.length}个` : '无'">
        <el-option :value="`${item.id}:${item.name}`" v-for="(item) in unSelectSaleAttr" :key="item.id"
          :label="item.name"></el-option>

      </el-select>
      <el-button type="primary" icon="Plus" style="margin-left: 10px;" :disabled="saleAttrIdAndValueName ? false : true"
        @click="addSaleAttr">添加属性值</el-button>
      <!-- 展示销售属性和销售值 -->
      <el-table border style="margin: 10px 0px;" :data="saleAttr">
        <el-table-column label="序号" type="index" align="center" width="80px"></el-table-column>
        <el-table-column label="销售属性名字" width="120px" prop="saleAttrName"></el-table-column>
        <el-table-column label="销售属性值">
          <template #="{ row }">
            <!-- row销售属性对象 -->
            <el-tag @close="row.spuSaleAttrValueList.splice(index, 1)" style="margin: 0px 5px;"
              v-for="(item, index) in row.spuSaleAttrValueList" :key="row.id" closable>
              {{ item.saleAttrValueName }}
            </el-tag>
            <el-input @blur="toLook(row)" v-model="row.saleAttrValue" v-if="row.flag == true" placeholder="请输入属性值"
              size="small" style="width: 100px;"></el-input>
            <el-button @click="toEdit(row)" v-else type="primary" size="small" icon="Plus"></el-button>

          </template>
        </el-table-column>
        <el-table-column label="操作" width="120px">
          <template #="{ $index }">
            <el-button type="primary" size="small" icon="Delete" @click="saleAttr.splice($index, 1)"></el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-form-item>

    <el-form-item>
      <el-button :disabled="saleAttr.length > 0 ? false : true" type="primary" size="default"
        @click="save">保存</el-button>
      <el-button type="primary" size="default" @click="cancel">取消</el-button>
    </el-form-item>
  </el-form>
</template>
<script setup lang="ts">
import { ref, computed } from 'vue'
import type { SaleAttrValue, HasSaleAttr, SaleAttr, SpuImg, Trademark, SpuData, AllTrademark, SpuHasImg, SaleAttrResponseData, HasSaleAttrResponseData } from '@/api/product/spu/type';
import { reqAddOrUpdateSpu, reqAllSaleAttr, reqSpuHasSaleAttr, reqSpuImageList, reqAllTrademark } from '@/api/product/spu';
import { ElMessage } from 'element-plus';
let $emit = defineEmits(['changeScene'])
const cancel = () => {
  $emit('changeScene', { flag: 0, params: 'update' })
}
//存储已有的spu数据
let AllTradeMark = ref<Trademark[]>([])
// 存储照片墙的数据
let imgList = ref<SpuImg[]>([])
//已有的销售属性
let saleAttr = ref<SaleAttr[]>([])
//控制图片对话框的显示和隐藏
let dialogVisible = ref<boolean>(false)
//存储预览图片的地址
let dialogImageUrl = ref<string>('')
//将来收集还未选择的idname
let saleAttrIdAndValueName = ref<string>('')
//存储已有的spu对象
let SpuParams = ref<SpuData>({
  category3Id: "",//三级分类名字
  description: "", // 描述
  spuName: "", //spu的名字
  tmId: "", //品牌idid
  spuImageList: [
    // {
    //   "id": 0,
    //   "imgName": "string",
    //   "imgUrl": "string",
    //   "spuId": 0, 
    // }
  ],

  spuSaleAttrList: [
    // {
    //   "baseSaleAttrId": 0,
    //   "id": 0,
    //   "saleAttrName": "string",
    //   "spuId": 0,
    //   "spuSaleAttrValueList": [
    //     {
    //       "baseSaleAttrId": 0,
    //       "id": 0,
    //       "saleAttrValueName": "string",
    //       "spuId": 0,
    //     }
    //   ]
    // }
  ],

})
//所有的销售属性
let allSaleAttr = ref<HasSaleAttr[]>([])
const initHasSpuData = async (spu: SpuData) => {
  SpuParams.value = spu
  // spu为父组件的传递过来的对象
  //获取全部品牌数据
  let result: AllTrademark = await reqAllTrademark()
  //获取猴哥品牌旗下全部商品图片
  let result1: SpuHasImg = await reqSpuImageList((spu.id as number))
  //获取已有spu销售属性
  let result2: SaleAttrResponseData = await reqSpuHasSaleAttr((spu.id as number))
  console.log(result2);

  //q全部spu销售属性
  let result3: HasSaleAttrResponseData = await reqAllSaleAttr()


  console.log(result3);
  //存储全部品牌的数组
  AllTradeMark.value = result.data
  imgList.value = result1.data.map(item => {
    return {
      name: item.imgName,
      url: item.imgUrl
    }
  })
  //已有的销售属性
  saleAttr.value = result2.data
  //全部的销售属性
  allSaleAttr.value = result3.data
}

//照片墙点击预览 按钮触发的钩子
const handlePictureCardPreview = (file: any) => {
  dialogImageUrl.value = file.url
  dialogVisible.value = true
}
//照片墙删除文件的钩子
const handleRemove = () => {

}
// 照片墙上传成功之前的钩子
const handlerUpload = (file: any) => {
  if (file.type == 'image/png' || file.type == 'image/jpeg' || file.type == 'image/gif') {
    if (file.size / 1024 / 1024 < 3) {
      return true
    } else {
      ElMessage({
        type: 'error',
        message: '上传文件过大,3'
      })
      return false
    }

  } else {
    ElMessage({
      type: 'error',
      message: '上传文件类型必须是PNG,JPEG,GIF'
    })
    return false
  }
}


//计算出还未拥有的销售属性
let unSelectSaleAttr = computed(() => {
  //已有的销售属性
  let unSelectArr = allSaleAttr.value.filter(item => {
    return saleAttr.value.every(item1 => {
      return item.name != item1.saleAttrName;
    })
  })
  return unSelectArr
})

// 添加销售属性值

const addSaleAttr = () => {
  const [baseSaleAttrId, saleAttrName] = saleAttrIdAndValueName.value.split(':');

  let newSaleAttr: SaleAttr = { //准备一个新的销售属性对象
    baseSaleAttrId: Number(baseSaleAttrId), // 这里是使用 Number() 进行数据类型转换
    saleAttrName: saleAttrName || '',
    spuSaleAttrValueList: [],
  }
  saleAttr.value.push(newSaleAttr)
  saleAttrIdAndValueName.value = ''
}
const toEdit = (row: SaleAttr) => {
  row.flag = true,
    row.saleAttrValue = ''
}
// input失去焦点的时候
const toLook = (row: SaleAttr) => {
  // 收集id属性值

  const { baseSaleAttrId, saleAttrValue } = row
  let newSaleAttrValue: SaleAttrValue = {
    baseSaleAttrId,
    saleAttrValueName: (saleAttrValue as string)
  }
  const repeat = row.spuSaleAttrValueList.find(item => {
    return item.saleAttrValueName == saleAttrValue
  })
  if (repeat) {
    ElMessage({
      type: 'error',
      message: '属性值不能重复'
    })
    return
  }
  // 追加
  if (saleAttrValue?.trim() == '') {
    ElMessage({
      type: 'error',
      message: '属性值不能为空'
    })
    return
  }
  row.spuSaleAttrValueList.push(newSaleAttrValue)
  row.flag = false

}
//保存属性值
const save = async () => {
  SpuParams.value.spuImageList = imgList.value.map((item: any) => {
    return {
      imgName: item.name,
      imgUrl: (item.response && item.response.data) || item.url
    }
  })
  SpuParams.value.spuSaleAttrList = saleAttr.value
  const result = await reqAddOrUpdateSpu(SpuParams.value)
  console.log(result);

  if (result.code == 200) {
    ElMessage({
      type: 'success',
      message: SpuParams.value.id ? '更新成功' : '添加成功'
    })
    //通知父组件 切换场景0
    $emit('changeScene', { flag: 0, params: SpuParams.value.id ? 'update' : 'add' })
  } else {
    ElMessage({
      type: 'error',
      message: SpuParams.value.id ? '更新失败' : '添加失败'
    })
  }
}
//添加一个spu的请求方法
const initAddSpu = async (id: number) => {
  //清空数据
  Object.assign(SpuParams.value, {
    category3Id: "",//三级分类名字
    description: "", // 描述
    spuName: "", //spu的名字
    tmId: "", //品牌idid
    spuImageList: [],

    spuSaleAttrList: [],

  });
  // 清空照片墙，清空属性
  imgList.value = [],
    saleAttr.value = [],
    // 清空曾经收集的属性值
    saleAttrIdAndValueName.value = ''
  //存储id
  SpuParams.value.category3Id = id

  //获取全部品牌数据
  let result: AllTrademark = await reqAllTrademark()
  //所有销售属性
  let result1: HasSaleAttrResponseData = await reqAllSaleAttr()
  //存储数组
  AllTradeMark.value = result.data
  allSaleAttr.value = result1.data
}

//向外暴露
defineExpose({ initHasSpuData, initAddSpu })
</script>
<style lang="scss"></style>