<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="项目" prop="projectId">
        <el-select v-model="queryParams.projectId" value-key="" placeholder="请选择项目" clearable filterable
          @change="getEquipmentInfoList">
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
      <el-form-item label="监控项" prop="monitorItemId">
        <el-select v-model="queryParams.monitorItemId" value-key="" placeholder="请选择监控项" clearable filterable
          @change="">
          <el-option v-for="item in monitorItemList" :key="item.id" :label="item.name" :value="item.id">
          </el-option>
        </el-select>

      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
        <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
        <el-button type="warning" plain icon="el-icon-download" size="mini" @click="handleExport"
          v-hasPermi="['alarm:alarmInfo:export']">导出</el-button>
      </el-form-item>
    </el-form>
    <el-table v-loading="loading" :data="alarmInfoList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="项目" align="center" prop="projectName" />
      <el-table-column label="设备" align="center" prop="equipmentName" />
      <el-table-column label="监控项" align="center" prop="monitorItemName" />
      <el-table-column label="阀值" align="center" prop="limitValue" />
      <el-table-column label="实际值" align="center" prop="actualValue" />
      <el-table-column label="数据标识" align="center" prop="dataFlag" />
      <el-table-column label="报警时间" align="center" prop="createTime" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.createTime, '{y}-{m}-{d} {h}:{i}:{s}') }}</span>
        </template>
      </el-table-column>
      <!-- <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button size="mini" type="text" icon="el-icon-edit" @click="handleUpdate(scope.row)"
            v-hasPermi="['alarm:alarmInfo:edit']">修改</el-button>
          <el-button size="mini" type="text" icon="el-icon-delete" @click="handleDelete(scope.row)"
            v-hasPermi="['alarm:alarmInfo:remove']">删除</el-button>
        </template>
      </el-table-column> -->
    </el-table>

    <pagination v-show="total>0" :total="total" :page.sync="queryParams.pageNum" :limit.sync="queryParams.pageSize"
      @pagination="getList" />
  </div>
</template>

<script>
  import {
    listAlarmInfo
  } from "@/api/alarm/alarmInfo";
  import {
    listProjectInfo
  } from '@/api/project/projectInfo';
  import {
    listEquipmentInfo
  } from '@/api/equipment/equipmentInfo';
  import {
    listMonitorItem
  } from '@/api/alarm/monitorItem';
  var vue=null;
  setInterval(() => {
    vue.refreshByTime();
  }, 10000);
  export default {
    name: "AlarmInfo",
    dicts: ['src_alarm', 'type_alarm'],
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
        // 报警信息表格数据
        alarmInfoList: [],
        //项目信息列表
        projectInfoList: [],
        //设备信息列表
        equipmentInfoList: [],
        //监控项列表
        monitorItemList: [],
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
          alarmItemId: null
        },
        // 表单参数
        form: {},
        // 表单校验
        rules: {}
      };
    },
    created() {
      vue=this;
      //获取项目信息列表
      this.getProjectInfoList();
      //获取监控项列表
      this.getMonitorItemList();
      //获取列表
      this.getList();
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
      //获取监控项列表
      getMonitorItemList() {
        var params = {
          pageNum: 1,
          pageSize: 1000
        };
        listMonitorItem(params).then((response) => {
          this.monitorItemList = response.rows;
        })
      },
      //获取设备信息列表
      getEquipmentInfoList() {
        if (this.queryParams.projectId == null || this.queryParams.projectId == '') {
          this.queryParams.equipmentId = null;
          this.equipmentInfoList = [];
          return;
        }
        var params = {
          pageNum: 1,
          pageSize: 10,
          projectId: this.queryParams.projectId
        }
        listEquipmentInfo(params).then((response) => {
          this.equipmentInfoList = response.rows;
        })
      },
      /** 查询报警信息列表 */
      getList() {
        this.loading = true;
        listAlarmInfo(this.queryParams).then(response => {
          this.alarmInfoList = response.rows;
          this.total = response.total;
          this.loading = false;
        });
      },
      //定时刷新
      refreshByTime()
      {
        listAlarmInfo(this.queryParams).then(response => {
          this.alarmInfoList = response.rows;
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
          monitorItemId: null,
          actualValue: null,
          createTime: null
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
        this.equipmentInfoList = [];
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
        this.$modal.confirm('是否确认导出？').then(() => {
          this.download('alarm/alarmInfo/export', {
            ...this.queryParams
          }, `报警信息.xlsx`)
        });
      }
    }
  };

</script>
