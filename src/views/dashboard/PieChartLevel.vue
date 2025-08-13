<template>
  <div :class="className" :style="{height:height,width:width}" />
</template>

<script>
  import * as echarts from 'echarts'
  require('echarts/theme/macarons') // echarts theme
  import resize from './mixins/resize'

  export default {
    mixins: [resize],
    props: {
      className: {
        type: String,
        default: 'chart'
      },
      width: {
        type: String,
        default: '100%'
      },
      height: {
        type: String,
        default: '300px'
      }
    },
    data() {
      return {
        chart: null,
        result: null,
      }
    },
    created() {
    },
    // mounted() {
    //   this.$nextTick(() => {
    //     this.initChart()
    //   })
    // },
    beforeDestroy() {
      if (!this.chart) {
        return
      }
      this.chart.dispose()
      this.chart = null
    },
    methods: {
      initChart() {
        this.chart = echarts.init(this.$el, 'macarons')

        this.chart.setOption({
            title: {
              left:'center',
              text: '事故等级',
              y:'bottom',
              textStyle: {
                //文字颜色
                color: '#2c3e50',
                //字体风格,'normal','italic','oblique'
                fontStyle: 'normal',
                //字体粗细 'normal','bold','bolder','lighter',100 | 200 | 300 | 400...
                fontWeight: 'bold',
                //字体系列
                fontFamily: 'sans-serif',
                //字体大小
                fontSize: 14
              }},
              tooltip: {
                trigger: 'item',
                formatter: '{a} <br/>{b} : {c} ({d}%)'
              },
              legend: {
                left: 'center',
                bottom: '10',
                data: ['Industries', 'Technology', 'Forex', 'Gold', 'Forecasts']
              },
              series: [{
                name: '事故等级统计',
                type: 'pie',
                roseType: 'radius',
                radius: [15, 95],
                center: ['50%', '38%'],
                data:this.result,
                // [
                  // // { value: 320, name: 'Industries' },
                  // // { value: 240, name: 'Technology' },
                  // // { value: 149, name: 'Forex' },
                  // // { value: 100, name: 'Gold' },
                  // // { value: 59, name: 'Forecasts' }

                  // {
                  //   value: 5,
                  //   name: '伤害事故'
                  // },
                  // {
                  //   value: 2,
                  //   name: '火灾事故'
                  // },
                  // {
                  //   value: 3,
                  //   name: '高处坠落'
                  // },
                  // {
                  //   value: 6,
                  //   name: '其他事故'
                  // }
                // ],
                animationEasing: 'cubicInOut',
                animationDuration: 2600
              }]
            })
        }
      }
    }

</script>
