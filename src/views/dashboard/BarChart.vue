<template>
  <div :class="className" :style="{height:height,width:width}" />
</template>

<script>
  import * as echarts from 'echarts'
  require('echarts/theme/macarons') // echarts theme
  import resize from './mixins/resize'

  const animationDuration = 6000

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
        time: null,
        list: null,
      }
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
    created() {
      this.getAccidentMonthCount();
    },
    methods: {
      /** 查询事故统计 */
      getAccidentMonthCount() {
          accidentMonthCount().then(response => {
            // alert(JSON.stringify(response))
            // this.time=response.data.time;
            var timeLen = response.data.time.length;
            var timeList = [];
            for(let j = 0; j < timeLen; j++) {
              timeList.push(
              response.data.time[j]+"月",
              )
            }
            this.time=timeList;

            var len = response.data.list.length;
            var seriesList = [];
            for(let i = 0; i < len; i++) {
              seriesList.push({
                name: response.data.list[i].name,
                type: 'bar',
                stack: 'vistors',
                barWidth: '60%',
                data: response.data.list[i].data,
                animationDuration
              })
            }
            this.list=seriesList;
            this.initChart();
          }
        );
      },
      initChart() {
        this.chart = echarts.init(this.$el, 'macarons')

        this.chart.setOption({
          title: {
            left: 'center',
            text: '事故月统计',
            y: 'bottom',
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
            }
          },
          tooltip: {
            trigger: 'axis',
            axisPointer: { // 坐标轴指示器，坐标轴触发有效
              type: 'shadow' // 默认为直线，可选为：'line' | 'shadow'
            }
          },
          grid: {
            top: 10,
            left: '2%',
            right: '2%',
            bottom: 50,
            containLabel: true
          },
          xAxis: [{
            type: 'category',
            data: this.time,
            // data: ['1月', '2月', '3月', '4月'],
            axisTick: {
              alignWithLabel: true
            }
          }],
          yAxis: [{
            type: 'value',
            axisTick: {
              show: false
            }
          }],
          series: this.list
          // series: [{
          //   name: '伤害事故',
          //   type: 'bar',
          //   stack: 'vistors',
          //   barWidth: '60%',
          //   data: [3, 4, 6, 2],
          //   // animationDuration
          // }, {
          //   name: '火灾事故',
          //   type: 'bar',
          //   stack: 'vistors',
          //   barWidth: '60%',
          //   data: [1, 5, 3, 1],
          //   // animationDuration
          // }, {
          //   name: '其他事故',
          //   type: 'bar',
          //   stack: 'vistors',
          //   barWidth: '60%',
          //   data: [4, 0, 3, 2],
          //   // animationDuration
          // }]
        })
      }
    }
  }

</script>
