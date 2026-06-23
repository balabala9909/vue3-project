<template>
  <div class="boxline">
    <div class="title">
      <p>未来7天游客数量趋势</p>
      <img src="../../images/dataScreen-title.png" alt="">
    </div>
    <div class="charts" ref="line">

    </div>
  </div>
</template>
<script setup lang="ts">

import * as echarts from 'echarts';
import { ref, onMounted } from 'vue'
let line = ref()
onMounted(() => {
  let mycharts = echarts.init(line.value)
  mycharts.setOption({
    title: {
      text: '游客访问量趋势',

    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      splitLine: {
        show: false
      }, axisTick: {
        show: true
      }



    },
    yAxis: {
      splitLine: {
        show: false
      },
      axisLine: {
        show: true
      },
      axisTick: {
        show: true
      }
    },
    grid: {
      left: 40,
      bottom: 20,
      right: 0,
      top: 0

    },
    series: [
      {
        type: 'line',
        data: [27, 11, 99, 52, 66, 55, 23],
        smooth: true,
        areaStyle: {
          color: {
            type: 'linear',
            x: 0, y: 0, x2: 0, y2: 1,
            colorStops: [{
              offset: 0, color: 'pink'
            }, {
              offset: 1, color: 'skyblue'
            }],
            global: false
          }
        },
      }
    ]
  })
})
</script>
<style lang="scss" scoped>
.boxline {
  background: url(../../images/dataScreen-main-cb.png) no-repeat;
  background-size: cover;
  width: 100%;
  height: 100%;
  margin: 0px 20px;


  .title {
    margin-left: 10px;

    p {
      color: white;
      font-size: 20px;

    }

    img {
      margin-top: 10px;
    }

  }

  .charts {
    height: calc(100% - 40px);

  }
}
</style>