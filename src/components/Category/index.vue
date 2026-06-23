<template>
  <el-card>
    <el-form :inline="true">
      <el-form-item label="一级分类">
        <el-select :disabled="scene == 0 ? false : true" style="width: 120px;" v-model=Categorystore.c1id
          @change="handler">
          <el-option v-for="item in Categorystore.C1Arr" :key="item.id" :label="item.name" :value="item.id"></el-option>

        </el-select>
      </el-form-item>
      <el-form-item label="二级分类">
        <el-select :disabled="scene == 0 ? false : true" style="width: 120px;" v-model=Categorystore.c2id
          @change="handlerc2">
          <el-option v-for="c2 in Categorystore.C2Arr" :key="c2.id" :label="c2.name" :value="c2.id"></el-option>

        </el-select>
      </el-form-item>
      <el-form-item label="三级分类">
        <el-select :disabled="scene == 0 ? false : true" style="width: 120px;" v-model=Categorystore.c3id>
          <el-option v-for="c3 in Categorystore.C3Arr" :key="c3.id" :label="c3.name" :value="c3.id"></el-option>
        </el-select>
      </el-form-item>
    </el-form>
  </el-card>
</template>
<script setup lang="ts">
defineProps(['scene'])
import UserCategoryStore from '@/store/modules/category'
import { onMounted } from 'vue';
// import UserCategoryStore from '@/store/modules/category';
let Categorystore = UserCategoryStore();

// const Categorystore = UserCategoryStore()
//获取一级分类数据









//组件挂载完毕，获取一级分类
onMounted(() => {
  getc1()
})
const getc1 = () => {
  Categorystore.getc1data()

}
//选中一级分类
const handler = () => {
  Categorystore.c2id = "",
    Categorystore.c3id = "",
    Categorystore.C3Arr = [],
    Categorystore.getC2()
}
//选中二级分类
const handlerc2 = () => {
  Categorystore.c3id = "",
    Categorystore.getc3()
}
</script>
<style lang="scss"></style>