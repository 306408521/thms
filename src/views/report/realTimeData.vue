<template>
    <div class="app-container">
      <el-container :direction="vertical">
        <el-header height="">
          <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch"
            label-width="68px">
            <el-form-item label="项目" prop="projectId">
              <el-select v-model="queryParams.projectId" value-key="" placeholder="请选择项目" clearable filterable
                @change="projectChanged">
                <el-option v-for="item in projectList" :key="item.id" :label="item.name" :value="item.id">
                </el-option>
              </el-select>
            </el-form-item>
            <el-form-item>
              <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
              <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
            </el-form-item>
          </el-form>
        </el-header>
        <el-container :direction="horizontal">
          <iframe :src="chartURL" frameborder="0" style="width: 100vw;height: 80vh;">
          </iframe>
        </el-container>
      </el-container>
  
    </div>
  </template>
  
  <script>
  import {url_report_realTimeData} from '@/settings';
  import {listProjectInfo} from '@/api/project/projectInfo';
    export default {
      name: "WorkStationOutput",
      components: {},
      data() {
        return {
          // 遮罩层
          loading: true,
          // 选中数组
          ids: [],
          // 非单个禁用
          single: true,
          // 非多个禁用
          multiple: true,
          // 显示搜索条件
          showSearch: true,
          //项目列表
          projectList: [],
          // 弹出层标题
          title: "",
          // 是否显示弹出层
          open: false,
          // 查询参数
          queryParams: {
            pageNum: 1,
            pageSize: 10,
            projectId: null,
          },
          // 表单参数
          form: {},
          // 表单校验
          rules: {},
          //图表URL
          chartURL: url_report_realTimeData
        };
      },
      created() {
        //获取项目列表
        this.getProjectList();
      },
      methods: {
        //获取项目列表
         getProjectList() {
          var params = {
            pageNum: 1,
            pageSize: 1000
          };
          listProjectInfo(params).then((response) => {
            this.projectList = response.rows;
          })
        },
        /** 搜索按钮操作 */
        handleQuery() {
          this.chartURL=url_report_realTimeData+"?projectId="+this.queryParams.projectId;
        },
        /** 重置按钮操作 */
        resetQuery() {
          this.resetForm("queryForm");
          this.handleQuery();
        },
        // 多选框选中数据
        handleSelectionChange(selection) {
          this.ids = selection.map(item => item.id)
          this.single = selection.length !== 1
          this.multiple = !selection.length
        },
        //关闭
        close() {
          this.detailViewVisible = false;
        }
      }
    };
  
  </script>
  