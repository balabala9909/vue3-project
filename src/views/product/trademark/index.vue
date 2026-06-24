<template>
  <el-card class="box-card">
    <!-- 卡片顶部添加品牌按钮 -->
    <el-button class="test-btn" type="primary" size="default" icon="Plus" @click="addTrademark">添加品牌</el-button>

    <!-- table border 是否有边框
    column 列 -->


    <el-table style="margin: 10px 0px;" border :data="list">
      <el-table-column label="序号" width="80px" align="center" type="index"></el-table-column>
      <!-- <el-table-column label="品牌名称" prop="tmName"></el-table-column> -->
      <el-table-column label="品牌名称">
        <template #="{ row }">
          <pre>{{ row.tmName }}</pre>

        </template>
      </el-table-column>
      <el-table-column label="品牌LOGO">
        <template #="{ row }">
          <img :src="row.logoUrl" alt="图片莫得" style="width: 100px;height: 100px;">
        </template>
      </el-table-column>
      <el-table-column label="品牌操作">
        <!-- row 就是当前这一行所对应的那条数据 -->
        <template #="{ row }">
          <el-button v-has="`btn.Trademark.remove`" type="primary" size="small" icon="Edit"
            @click="updateTrademark(row)"></el-button>
          <!-- 气泡确认框 -->
          <el-popconfirm :title="`你确定要删除${row.tmName}吗？`" width="250px" icon="Delete"
            @confirm="removeTradeMark(row.id)">
            <template #reference>
              <el-button v-has="`btn.Trademark.remove`" type="primary" size="small" icon="Delete"></el-button>
            </template>
          </el-popconfirm>
        </template>
      </el-table-column>
    </el-table>
    <!-- 分页器组件 -->
    <el-pagination @size-change="handleSizeChange" @current-change="fetchList" :pager-count="9"
      v-model:current-page="pageNo" v-model:page-size="pageSize" :page-sizes="[3, 5, 7, 9]" :background="true"
      layout=" prev, pager, next, jumper ,->, sizes,total" :total="total" />
  </el-card>

  <el-dialog v-model="dialogFormVisible" :title="trademarkParams.id ? '修改品牌' : '添加品牌'" width="500">
    <el-form style="width: 70%;" :model="trademarkParams" :rules="rules" ref="formRef">
      <el-form-item label="品牌名称" label-width="80px" prop="tmName">
        <el-input placeholder="请输入品牌名称" v-model="trademarkParams.tmName"></el-input>
      </el-form-item>

      <el-form-item label="品牌LOGO" label-width="80px" prop="logoUrl">
        <!-- //图片上传路径的书写 
        show-file-list 是否上传已上传的列表 
        before-upload 上传文件之前的钩子，返回false 停止上传 约束文件
        -->
        <el-upload class="avatar-uploader" action="/api/admin/product/fileUpload" :headers="headers"
          :show-file-list="false" :on-success="handleAvatarSuccess" :before-upload="beforeAvatarUpload">
          <img v-if="trademarkParams.logoUrl" :src="trademarkParams.logoUrl" class="avatar" />
          <el-icon v-else class="avatar-uploader-icon">
            <Plus />
          </el-icon>
        </el-upload>
      </el-form-item>

    </el-form>
    <template #footer>
      <el-button size="defalut" type="primary" @click="cancel">取消</el-button>
      <el-button size="defalut" type="primary" @click="confirm">确定</el-button>
    </template>
  </el-dialog>

</template>
<script setup lang="ts">
// 定义钩子类型
import { ElMessage, type UploadProps } from 'element-plus'
import { ref, reactive, nextTick } from 'vue'
import { reqHasTrademark, reqAddorUpdateTrademark, reqDeleteTrademark } from '@/api/product/trademark'
import { type TradeMark, type Records, type TradeMarkResponseData } from '@/api/product/trademark/type'
import { usePagedList } from '@/composables'
import { handleDelete, handleSave } from '@/composables'
import { createMinLengthValidator, createRequiredValidator } from '@/composables'
//引用用户仓库
import useUserStore from '@/store/modules/user'
const userStore = useUserStore()
const headers = { Token: userStore.token }
//给表单起别名
let formRef = ref()

let dialogFormVisible = ref<boolean>(false)

const { pageNo, pageSize, total, list, fetchList, handleSizeChange, getPageAfterDelete } = usePagedList<Records[number]>({
  fetchFn: (page, limit) => reqHasTrademark(page, limit) as Promise<any>,
  defaultPageSize: 3,
})

//定义收集新增品牌数据
let trademarkParams = reactive<TradeMark>({
  tmName: '',
  logoUrl: ''
})

//弹出对话框
const addTrademark = () => {
  dialogFormVisible.value = true

  //先清空数据
  trademarkParams.id = 0
  trademarkParams.tmName = ""
  trademarkParams.logoUrl = ""
  //更新后的组件实例dom
  nextTick(() => {
    formRef.value.clearValidate('tmName')
    formRef.value.clearValidate('logoUrl')
  })
}
const updateTrademark = (row: TradeMark) => {
  nextTick(() => {
    formRef.value.clearValidate('tmName')
    formRef.value.clearValidate('logoUrl')
  })
  dialogFormVisible.value = true
  Object.assign(trademarkParams, row);
}

//对话框底部取消按钮
const cancel = () => {
  dialogFormVisible.value = false
}
const confirm = async () => {
  await formRef.value.validate();

  await handleSave(
    () => reqAddorUpdateTrademark(trademarkParams),
    {
      isUpdate: !!trademarkParams.id,
      successMsgUpdate: '修改品牌成功',
      successMsgAdd: '添加品牌成功',
      errorMsgUpdate: '修改品牌失败',
      errorMsgAdd: '添加品牌失败',
      onSuccess: () => {
        dialogFormVisible.value = false
        fetchList(trademarkParams.id ? pageNo.value : 1);
      },
      onError: () => {
        dialogFormVisible.value = false
        trademarkParams.tmName = ""
        trademarkParams.logoUrl = ""
      },
    },
  )
}

// 上传图片之前的钩子
const beforeAvatarUpload: UploadProps['beforeUpload'] = (rawFile) => {
  //约束文件类型 rawFile当前上面文件的对象 name size type png，jpg,gif 4M
  if (rawFile.type == 'image/png' || rawFile.type == 'image/jpeg' || rawFile.type == 'image/gif') {
    if (rawFile.size / 1024 / 1024 < 4) {
      return true;
    } else {
      ElMessage({
        type: 'error',
        message: '文件小于4m'
      })
    }

  } else {
    ElMessage({
      type: 'error',
      message: '上传的文件格式不对'
    })
    return false;
  }

}
//上传图片成功之后的钩子
const handleAvatarSuccess: UploadProps['onSuccess'] = (response) => {
  trademarkParams.logoUrl = response.data
  formRef.value.clearValidate('logoUrl');

}

const rules = {
  tmName: [
    { required: true, trigger: 'blur', validator: createMinLengthValidator(2, '品牌名称大于等于2位') }
  ],
  logoUrl: [
    { required: true, validator: createRequiredValidator('LOGO图片不能为空') }
  ]
}
//气泡确认框确认按钮的回调
const removeTradeMark = async (id: number) => {
  await handleDelete(
    () => reqDeleteTrademark(id),
    {
      successMsg: '删除品牌成功',
      errorMsg: '删除品牌失败',
      onSuccess: () => {
        fetchList(getPageAfterDelete())
      },
    },
  )
}

</script>
<style lang="scss">
.avatar-uploader .el-upload {
  border: 1px dashed var(--el-border-color);
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: var(--el-transition-duration-fast);
}

.avatar-uploader .el-upload:hover {
  border-color: var(--el-color-primary);
}

.el-icon.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 178px;
  height: 178px;
  text-align: center;
}

.avatar {
  width: 178px;
  height: 178px;
  display: block;
  object-fit: cover;
  /* 保证图片比例不变形，覆盖整个区域 */
}
</style>
