<template>
  <div class="boxmap" ref="map"></div>
</template>
<script setup lang="ts">
import { ref, onMounted } from 'vue'
import * as echarts from 'echarts'
import chinaJSON from './china.json'

let map = ref()

echarts.registerMap('china', chinaJSON as any)
onMounted(() => {
  let mychart = echarts.init(map.value)
  mychart.setOption({
    geo: {
      map: 'china', //中国第图
      roam: true,//鼠标缩放
      //地图位置，
      left: 50,
      top: 100,
      right: 50,
      bottom: 50,
      //文字
      label: {
        show: true,
        color: 'white',
        fontSize: 14
      },
      itemStyle: {
        color: 'pink'
        , opacity: 0.8
      },
      //地图高亮
      emphasis: {
        itemStyle: { color: 'skyblue' }
      }

    },
    grid: {
      left: 0,
      top: 0,
      right: 0,
      bottom: 0
    }
    // 线条
    , series: [
      {
        type: 'lines',
        data: [
          {
            coords: [
              [117.190182, 39.125596],//起点
              [111.670801, 40.818311],//重点
            ],
            lineStyle:
            {
              color: 'red',
              width: 5,

            },


          }
        ],
        effect: {
          show: true,
          symbol: 'arrow',
          color: 'green',
          symbolSize: 20

        }


      }
    ]
  })
})
</script>
<style lang="scss" scoped></style>