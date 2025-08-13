<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="80px">
      <el-form-item label="项目" prop="projectId">
        <el-select v-model="queryParams.projectId" value-key="" placeholder="请选择项目" clearable filterable
          @change="projectChanged">
          <el-option v-for="item in projectInfoList" :key="item.id" :label="item.name" :value="item.id">
          </el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="设备" prop="equipmentId">
        <el-select v-model="queryParams.equipmentId" value-key="" placeholder="请选择设备" clearable filterable @change="">
          <el-option v-for="item in equipmentInfoList" :key="item.id" :label="item.name" :value="item.id">
          </el-option>
        </el-select>
      </el-form-item>
      <!-- <el-form-item label="加热器状态" prop="hoterStatusId">
        <el-select v-model="queryParams.hoterStatusId" placeholder="请选择加热器状态" clearable>
          <el-option
            v-for="dict in dict.type.status_run"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="风扇状态" prop="fanStatusId">
        <el-select v-model="queryParams.fanStatusId" placeholder="请选择风扇状态" clearable>
          <el-option
            v-for="dict in dict.type.status_run"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item> -->
      <el-form-item label="数据状态" prop="status">
        <el-select v-model="queryParams.status" placeholder="请选择状态" clearable>
          <el-option v-for="dict in dict.type.status_timeout" :key="dict.value" :label="dict.label"
            :value="dict.value" />
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
        <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>

    <!-- <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
          v-hasPermi="['equipment:equipmentData:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row> -->

    <el-table v-loading="loading" :data="equipmentDataList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="项目" align="center" prop="projectName" width="200" />
      <el-table-column label="设备" align="center" prop="equipmentName" width="200" />
      <el-table-column label="温度(℃)" align="center" prop="tem" />
      <el-table-column label="NTC温度(℃)" align="center" prop="ntc" />
      <el-table-column label="湿度(%RH)" align="center" prop="hum" />
      <el-table-column label="风扇速度" align="center" prop="fanSpeed" />
      <el-table-column label="运行状态" align="center" prop="runStatus">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.status_terminal" :value="scope.row.runStatus" />
        </template>
      </el-table-column>
      <el-table-column label="数据状态" align="center" prop="status">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.status_timeout" :value="scope.row.status" />
        </template>
      </el-table-column>
      <el-table-column label="刷新时间" align="center" prop="refreshTime" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.refreshTime, '{y}-{m}-{d} {h}:{i}:{s}') }}</span>
        </template>
      </el-table-column>

    </el-table>

    <pagination v-show="total>0" :total="total" :page.sync="queryParams.pageNum" :limit.sync="queryParams.pageSize"
      @pagination="getList" />
  </div>
</template>

<script>
  import {
    listEquipmentData
  } from "@/api/equipment/equipmentData";
  import {
    listProjectInfo
  } from '@/api/project/projectInfo';
  import {
    listEquipmentInfo
  } from '@/api/equipment/equipmentInfo';
  var vue=null;
  setInterval(() => {
    vue.refreshByTime();
  }, 10000);
  export default {
    name: "EquipmentData",
    dicts: ['status_run', 'status_timeout', 'status_terminal'],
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
        // 总条数
        total: 0,
        // 设备数据表格数据
        equipmentDataList: [],
        //项目列表
        projectInfoList: [],
        //设备信息列表
        equipmentInfoList: [],
        // 弹出层标题
        title: "",
        // 是否显示弹出层
        open: false,
        // 查询参数
        queryParams: {
          pageNum: 1,
          pageSize: 10,
          projectId: null,
          equipmentId: null,
          tem: null,
          hum: null,
          hoterStatusId: null,
          fanStatusId: null,
          refreshTime: null,
          status: null
        },
        // 表单参数
        form: {},
        // 表单校验
        rules: {}
      };
    },
    created() {
      //获取项目信息列表
      this.getProjectInfoList();
      //获取列表
      this.getList();
      vue=this;
    },
    methods: {
      //获取项目信息列表
      getProjectInfoList() {
        var params = {
          pageNum: 1,
          pageSize: 10
        }
        listProjectInfo(params).then((response) => {
          this.projectInfoList = response.rows;
        })
      },
      //项目改变
      projectChanged(id) {
        if (id == null || id == "") {
          this.queryParams.equipmentId = null;
          this.equipmentInfoList = null;
        } else {
          //获取设备信息列表
          this.getEquipmentInfoList(id);
        }
      },
      //获取设备信息列表
      getEquipmentInfoList(projectId) {
        var params = {
          pageNum: 1,
          pageSize: 100,
          projectId: projectId
        }
        listEquipmentInfo(params).then((response) => {
          this.equipmentInfoList = response.rows;
        })
      },
      /** 查询设备数据列表 */
      getList() {
        this.loading = true;
        listEquipmentData(this.queryParams).then(response => {
          this.equipmentDataList = response.rows;
          this.total = response.total;
          this.loading = false;
        });
      },
      //定时刷新
      refreshByTime()
      {
        listEquipmentData(this.queryParams).then(response => {
          this.equipmentDataList = response.rows;
          this.total = response.total;
        });
      },
      // 取消按钮
      cancel() {
        this.open = false;
        this.reset();
      },
      // 表单重置
      reset() {
        this.form = {
          id: null,
          projectId: null,
          equipmentId: null,
          tem: null,
          hum: null,
          hoterStatusId: null,
          fanStatusId: null,
          refreshTime: null,
          status: null
        };
        this.resetForm("form");
      },
      /** 搜索按钮操作 */
      handleQuery() {
        this.queryParams.pageNum = 1;
        this.getList();
      },
      /** 重置按钮操作 */
      resetQuery() {
        this.resetForm("queryForm");
        this.equipmentInfoList = null;
        this.handleQuery();
      },
      // 多选框选中数据
      handleSelectionChange(selection) {
        this.ids = selection.map(item => item.id)
        this.single = selection.length !== 1
        this.multiple = !selection.length
      },
      /** 导出按钮操作 */
      handleExport() {
        this.download('equipment/equipmentData/export', {
          ...this.queryParams
        }, `设备数据.xlsx`)
      }
    }
  };

</script>
