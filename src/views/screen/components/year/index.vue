<template>
  <div class="boxyear">
    <div class="title">
      <p>年度游客量对比</p>
      <img src="../../images/dataScreen-title.png" alt="">
    </div>
    <div class="charts" ref="charts"></div>
  </div>
</template>
<script setup lang="ts">
import * as echarts from 'echarts'
import { ref, onMounted } from 'vue'
let charts = ref()
onMounted(() => {
  let mycharts = echarts.init(charts.value)
  mycharts.setOption({
    title: {
      text: '散点图'
    },
    xAxios: {
      type: 'category',
      show: false,
    },
    yAxios: { show: false, },
    grid: {
      top: 0,
      left: 30,
      bottom: 20,
      right: 0
    },
    seties: {
      type: 'scatter',
      data: [33, 23, 12, 43, 43, 30],
      symbol: 'pin',
      symbolSize: 16,
      label: {
        show: true
      }
    }
  })
})
</script>
<style lang="scss" scoped>
.boxyear {
  width: 100%;
  height: 100%;
  background: url(../../images/dataScreen-main-cb.png) no-repeat;
  background-size: 100% 100%;
  margin: 20px 0px;

  .title {
    // display: flex;
    margin-left: 20px;

    p {
      color: white;
      font-size: 20px;
      margin-bottom: 10px;
    }
  }

  .charts {
    height: calc(100% - 30px);
  }
}
</style>