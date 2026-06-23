<template>
  <div class="boxrank">
    <div class="title">
      <p>热门景区排行榜</p>
      <img src="../../images/dataScreen-title.png" alt="">
    </div>
    <div class="charts" ref="charts">

    </div>
  </div>
</template>
<script setup lang="ts">

import { ref, onMounted } from 'vue'
import * as echarts from 'echarts'
let charts = ref()
onMounted(() => {
  let mycharts = echarts.init(charts.value)
  mycharts.setOption({
    title: {
      text: '景区排行',
      left: '50%',
      textStyle: {
        color: 'pink',
        fontSize: '20px'
      },
      subtext: '各大景区',
      subtextStyle: {
        color: 'skyblue',
        fontSize: '15px'
      },
    },
    xAxis: {
      type: 'category',
    },
    yAxis: {},
    grid: {
      left: 20,
      bottom: 20,
      right: 20,
      rop: 0
    },
    series: [
      {
        type: 'bar',
        data: [10, 20, 30, 40, 50, 60, 70],
        label: {
          show: true,
          position: "top",
          color: 'pink',
        },
        showBackground: true,
        // backgroundStyle: {
        //   color: '#ccc'
        // },
        itemStyle: {
          borderRadius: [10, 10, 0, 0]
        }
      }
    ]

  })
})


</script>
<style lang="scss" scoped>
.boxrank {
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
    // background-color: rosybrown;
  }
}
</style>