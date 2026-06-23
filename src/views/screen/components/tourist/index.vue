<template>
  <div class="box">
    <div class="top">
      <p class="title">实时游客统计：</p>
      <p class="bg"></p>
      <p class="right">可预约总量<span>9999</span>人</p>
    </div>
    <div class="number">
      <span class="perple" v-for="(item, index) in perple" :key="index">{{ item }}</span>
    </div>
    <div class="charts" ref="charts">

    </div>
  </div>
</template>
<script setup lang="ts">
import * as echarts from 'echarts'
import { ref, onMounted } from 'vue'
import 'echarts-liquidfill'
let perple = ref('271199人')

let charts = ref()
onMounted(() => {
  //获取echarts类的实例
  let mycharts = echarts.init(charts.value)
  //设置实例的配置项
  mycharts.setOption({
    title: {
      text: '图'
    },
    // xy轴

    // 柱状图
    series: {
      type: 'liquidFill',
      data: [0.6, 0.4, 0.2],
      radius: '100%',
      waveAnimation: true,
      animationDuration: 3,
      animationDurationUpdate: 0,
    },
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
.box {
  background: url('../../images/dataScreen-main-lb.png') no-repeat;
  background-size: 100% 100%;
  margin-top: 10px;

  .top {
    margin-left: 20px;

    .title {
      color: white;
      font-size: 20px;

    }

    .bg {
      width: 68px;
      height: 7px;
      margin-top: 10px;
      background: url('../../images/dataScreen-title.png') no-repeat;
      background-size: 100% 100%;
    }

    .right {
      float: right;
      color: white;
      font-size: 20px;

      span {
        color: skyblue;
      }
    }
  }

  .number {
    margin-top: 30px;
    // display: flex;
    padding: 10px;

    span {
      flex: 1;
      height: 40px;
      text-align: center;
      line-height: 40px;
      background: url('../../images/total.png') no-repeat;
      background-size: 100% 100%;
      color: #29fcff;
    }
  }

  .charts {
    display: flex;
    width: 100%;
    height: 250px;
    // background-color: red;
  }
}
</style>