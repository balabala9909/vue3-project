<template>
  <div class="boxsex">

    <div class="title">
      <p>男女比例</p>
      <img src="../../images/dataScreen-title.png" alt="">
    </div>

    <div class="sex">
      <div class="man">
        <img src="../../images/man.png" alt="">
      </div>
      <div class="women">
        <img src="../../images//woman.png" alt="">
      </div>
    </div>


    <div class="rate">
      <p>男生：42%</p>
      <p>女生：58%</p>
    </div>
    <div class="charts" ref="charts"></div>

  </div>
</template>
<script setup lang="ts">

import * as echarts from 'echarts'
import { ref, onMounted } from 'vue'
let charts = ref()

// import { ref, onMounted } from 'vue'
// import 'echarts-liquidfill'
// let perple = ref('271199人')
// import * as echarts from 'echarts'
// let charts = ref()
// onMounted(() => {
//   //获取echarts类的实例
//   let mycharts = echarts.init(charts.value)
//   //设置实例的配置项
//   mycharts.setOption({
//     title: {
//       text: '图'
//     },
//     // xy轴

//     // 柱状图
//     series: {
//       type: 'liquidFill',
//       data: [0.6, 0.4, 0.2],
//       radius: '100%',
//       waveAnimation: true,
//       animationDuration: 3,
//       animationDurationUpdate: 0,
//     },
//     //布局组件
//     grid: {
//       top: 0,
//       left: 0,
//       right: 0,
//       bottom: 0
//     }
//   })
// })


onMounted(() => {
  let mycharts = echarts.init(charts.value)
  mycharts.setOption({
    title: {
      text: '男女比例',
      textStyle: {
        color: 'skyblue'
      }
    },
    // xy轴
    xAxis: {
      show: false,
      min: 0,
      max: 100,
    },
    yAxis: {
      show: false,
      type: 'category',
    },
    // 柱状图
    series: [
      {

        type: 'bar',
        data: [42],
        barWidth: 20,
        z: 100,
        borderRadius: 20,
        itemStyle: {
          color: 'skyblue'
          , borderRadius: 20
        }
        // radius: '100%',
        // waveAnimation: true,
        // animationDuration: 3,
        // animationDurationUpdate: 0,
      }, {
        type: 'bar',
        data: [100],
        barWidth: 20,
        barGap: '-100%',
        itemStyle: {
          color: 'pink'
          , borderRadius: 20
        }
      }],
    //布局组件
    grid: {
      top: 0,
      left: 0,
      right: 0,
      bottom: 0
    }
  })
})


</script>
<style lang="scss" scoped>
.boxsex {
  width: 100%;
  height: 100%;
  background: url(../../images/dataScreen-main-cb.png) no-repeat;
  background-size: 100% 100%;
  margin: 20px 0px;


  .title {
    margin-left: 20px;

    p {
      color: white;
      font-size: 20px;

    }

  }

  .sex {
    display: flex;
    justify-content: center;

    .man {
      margin: 20px;
      width: 111px;
      height: 115px;
      // background-size: cover;
      background: url(../../images/man-bg.png) no-repeat;
      display: flex;
      justify-content: center;
      align-items: center;
    }

    .women {
      margin: 20px;
      width: 111px;
      height: 115px;
      // background-size: cover;
      display: flex;
      justify-content: center;
      align-items: center;
      background: url(../../images/woman-bg.png) no-repeat;
    }
  }

  .rate {
    display: flex;
    justify-content: space-between;
    color: white;
  }

  .charts {
    height: 100px;
  }
}
</style>