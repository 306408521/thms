<!--
 * @Descripttion: 
 * @Author: zhujian
 * @Date: 2020-08-29 09:33:06
 * @LastEditors: zhujian
 * @LastEditTime: 2020-09-01 16:20:20
-->
<template>
  <div>
    <el-container class="container">
      <el-main class="main">
        <!-- <iframe :src="chartURL" frameborder="0" style="width: 100%;height: 100vh;">
        </iframe> -->
      </el-main>
    </el-container>
  </div>
</template>
<script>
  import {
    url_report_index
  } from '@/settings';
  export default {
    name: '',
    data() {
      return {
        //图表URL
        chartURL: url_report_index
      }
    },
    mounted() {},
    methods: {

    }
  }

</script>

<style scoped>
  .container {
    height: 91vh;
    margin-top: -2.5vh;
  }

  .main {
    background-image: url("../assets/images/desktop.png");
    background-repeat: no-repeat;
    background-position: center;
    background-size: cover;
    overflow: hidden;
  }

  .chartCol {
    height: 45.5vh;
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: rgba(255, 255, 255, 0.5);
  }

</style>
