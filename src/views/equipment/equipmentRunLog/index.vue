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
      <el-form-item label="动作类型" prop="actionTypeId">
        <el-select v-model="queryParams.actionTypeId" placeholder="请选择动作类型" clearable>
          <el-option v-for="dict in dict.type.type_action" :key="dict.value" :label="dict.label" :value="dict.value" />
        </el-select>
      </el-form-item>
      <el-form-item label="日期" prop="dateList">
        <el-date-picker v-model="queryParams.dateList" value-format="yyyy-MM-dd" type="daterange" range-separator="至"
          start-placeholder="开始日期" end-placeholder="结束日期">
        </el-date-picker>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
        <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>

    <!-- <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button
          type="primary"
          plain
          icon="el-icon-plus"
          size="mini"
          @click="handleAdd"
          v-hasPermi="['equipment:equipmentRunLog:add']"
        >新增</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="success"
          plain
          icon="el-icon-edit"
          size="mini"
          :disabled="single"
          @click="handleUpdate"
          v-hasPermi="['equipment:equipmentRunLog:edit']"
        >修改</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="danger"
          plain
          icon="el-icon-delete"
          size="mini"
          :disabled="multiple"
          @click="handleDelete"
          v-hasPermi="['equipment:equipmentRunLog:remove']"
        >删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
          v-hasPermi="['equipment:equipmentRunLog:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row> -->

    <el-table v-loading="loading" :data="equipmentRunLogList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="项目" align="center" prop="projectName" />
      <el-table-column label="设备" align="center" prop="equipmentName" />
      <el-table-column label="动作类型" align="center" prop="actionTypeId">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.type_action" :value="scope.row.actionTypeId" />
        </template>
      </el-table-column>
      <el-table-column label="温度(℃)" align="center" prop="tem" />
      <el-table-column label="湿度(%RH)" align="center" prop="hum" />
      <el-table-column label="加热阀值" align="center">
        <el-table-column label="加热上限" align="center" prop="heatUp" />
        <el-table-column label="加热下限" align="center" prop="heatDown" />
      </el-table-column>
      <el-table-column label="通风阀值" align="center">
        <el-table-column label="通风上限" align="center" prop="airUp" />
        <el-table-column label="通风下限" align="center" prop="airDown" />
      </el-table-column>
      <el-table-column label="除湿阀值" align="center">
        <el-table-column label="湿度上限" align="center" prop="humUp" />
        <el-table-column label="湿度下限" align="center" prop="humDown" />
      </el-table-column>
      <el-table-column label="开始时间" align="center" prop="beginTime" width="180" />
      <el-table-column label="结束时间" align="center" prop="endTime" width="180" />
      <el-table-column label="运行时长(分)" align="center" prop="runTime" />
    </el-table>

    <pagination v-show="total>0" :total="total" :page.sync="queryParams.pageNum" :limit.sync="queryParams.pageSize"
      @pagination="getList" />

    <!-- 添加或修改运行记录对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="项目ID" prop="projectId">
          <el-input v-model="form.projectId" placeholder="请输入项目ID" />
        </el-form-item>
        <el-form-item label="设备ID" prop="equipmentId">
          <el-input v-model="form.equipmentId" placeholder="请输入设备ID" />
        </el-form-item>
        <el-form-item label="动作类型ID" prop="actionTypeId">
          <el-select v-model="form.actionTypeId" placeholder="请选择动作类型ID">
            <el-option v-for="dict in dict.type.type_action" :key="dict.value" :label="dict.label" :value="dict.value">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="阀值" prop="limitValue">
          <el-input v-model="form.limitValue" placeholder="请输入阀值" />
        </el-form-item>
        <el-form-item label="实际值" prop="actualValue">
          <el-input v-model="form.actualValue" placeholder="请输入实际值" />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitForm">确 定</el-button>
        <el-button @click="cancel">取 消</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
  import {
    listEquipmentRunLog,
    getEquipmentRunLog,
    delEquipmentRunLog,
    addEquipmentRunLog,
    updateEquipmentRunLog
  } from "@/api/equipment/equipmentRunLog";
  import {
    listProjectInfo
  } from '@/api/project/projectInfo';
  import {
    listEquipmentInfo
  } from '@/api/equipment/equipmentInfo';
  var vue = null;
  setInterval(() => {
    vue.refreshByTime();
  }, 10000);
  export default {
    name: "EquipmentRunLog",
    dicts: ['type_action'],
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
        // 运行记录表格数据
        equipmentRunLogList: [],
        //项目信息列表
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
          actionTypeId: null,
          dateList: []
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
      vue = this;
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
      /** 查询运行记录列表 */
      getList() {
        this.loading = true;
        if (this.queryParams.dateList.length == 0) {
          this.queryParams.beginDate=null;
          this.queryParams.endDate=null;
        }
        else
        {
          this.queryParams.beginDate=this.queryParams.dateList[0]+" 00:00:00";
          this.queryParams.endDate=this.queryParams.dateList[1]+" 23:59:59";
        }
        listEquipmentRunLog(this.queryParams).then(response => {
          this.equipmentRunLogList = response.rows;
          this.total = response.total;
          this.loading = false;
        });
      },
      //定时刷新
      refreshByTime() {
        listEquipmentRunLog(this.queryParams).then(response => {
          this.equipmentRunLogList = response.rows;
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
          actionTypeId: null,
          limitValue: null,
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
      /** 新增按钮操作 */
      handleAdd() {
        this.reset();
        this.open = true;
        this.title = "添加运行记录";
      },
      /** 修改按钮操作 */
      handleUpdate(row) {
        this.reset();
        const id = row.id || this.ids
        getEquipmentRunLog(id).then(response => {
          this.form = response.data;
          this.open = true;
          this.title = "修改运行记录";
        });
      },
      /** 提交按钮 */
      submitForm() {
        this.$refs["form"].validate(valid => {
          if (valid) {
            if (this.form.id != null) {
              updateEquipmentRunLog(this.form).then(response => {
                this.$modal.msgSuccess("修改成功");
                this.open = false;
                this.getList();
              });
            } else {
              addEquipmentRunLog(this.form).then(response => {
                this.$modal.msgSuccess("新增成功");
                this.open = false;
                this.getList();
              });
            }
          }
        });
      },
      /** 删除按钮操作 */
      handleDelete(row) {
        const ids = row.id || this.ids;
        this.$modal.confirm('是否确认删除运行记录编号为"' + ids + '"的数据项？').then(function () {
          return delEquipmentRunLog(ids);
        }).then(() => {
          this.getList();
          this.$modal.msgSuccess("删除成功");
        }).catch(() => {});
      },
      /** 导出按钮操作 */
      handleExport() {
        this.download('equipment/equipmentRunLog/export', {
          ...this.queryParams
        }, `equipmentRunLog_${new Date().getTime()}.xlsx`)
      }
    }
  };

</script>
