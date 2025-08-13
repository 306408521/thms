<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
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
      <!-- <el-form-item label="时间" prop="refreshTime">
        <el-date-picker clearable
          v-model="queryParams.refreshTime"
          type="date"
          value-format="yyyy-MM-dd"
          placeholder="请选择刷新时间">
        </el-date-picker>
      </el-form-item> -->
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
          v-hasPermi="['equipment:equipmentHistoryData:add']"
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
          v-hasPermi="['equipment:equipmentHistoryData:edit']"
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
          v-hasPermi="['equipment:equipmentHistoryData:remove']"
        >删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
          v-hasPermi="['equipment:equipmentHistoryData:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row> -->

    <el-table v-loading="loading" :data="equipmentHistoryDataList" @selection-change="handleSelectionChange">
        <el-table-column label="项目" align="center" prop="projectName" />
      <el-table-column label="设备" align="center" prop="equipmentName" />
      <el-table-column label="温度(℃)" align="center" prop="tem" />
      <el-table-column label="湿度(%RH)" align="center" prop="hum" />
      <!-- <el-table-column label="加热器状态" align="center" prop="hoterStatusId">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.status_run" :value="scope.row.hoterStatusId"/>
        </template>
      </el-table-column>
      <el-table-column label="风扇状态" align="center" prop="fanStatusId">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.status_run" :value="scope.row.fanStatusId"/>
        </template>
      </el-table-column> -->
      <el-table-column label="采集时间" align="center" prop="refreshTime" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.refreshTime, '{y}-{m}-{d} {h}:{i}:{s}') }}</span>
        </template>
      </el-table-column>
      <!-- <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleUpdate(scope.row)"
            v-hasPermi="['equipment:equipmentHistoryData:edit']"
          >修改</el-button>
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['equipment:equipmentHistoryData:remove']"
          >删除</el-button>
        </template>
      </el-table-column> -->
    </el-table>
    
    <pagination
      v-show="total>0"
      :total="total"
      :page.sync="queryParams.pageNum"
      :limit.sync="queryParams.pageSize"
      @pagination="getList"
    />
  </div>
</template>

<script>
  import {
    listProjectInfo
  } from '@/api/project/projectInfo';
    import {
    listEquipmentInfo
  } from '@/api/equipment/equipmentInfo';
import { listEquipmentHistoryData, getEquipmentHistoryData } from "@/api/equipment/equipmentHistoryData";

export default {
  name: "EquipmentHistoryData",
  dicts: ['status_run'],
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
          //项目列表
        projectInfoList: [],
        //设备信息列表
        equipmentInfoList: [],
      // 历史数据表格数据
      equipmentHistoryDataList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        equipmentId: null,
        tem: null,
        hum: null,
        hoterStatusId: null,
        fanStatusId: null,
        refreshTime: null
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
      }
    };
  },
  created() {
     //获取项目信息列表
      this.getProjectInfoList();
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
    /** 查询历史数据列表 */
    getList() {
      this.loading = true;
      listEquipmentHistoryData(this.queryParams).then(response => {
        this.equipmentHistoryDataList = response.rows;
        this.total = response.total;
        this.loading = false;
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
        equipmentId: null,
        tem: null,
        hum: null,
        hoterStatusId: null,
        fanStatusId: null,
        refreshTime: null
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
      this.single = selection.length!==1
      this.multiple = !selection.length
    },
    /** 新增按钮操作 */
    handleAdd() {
      this.reset();
      this.open = true;
      this.title = "添加历史数据";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids
      getEquipmentHistoryData(id).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改历史数据";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updateEquipmentHistoryData(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addEquipmentHistoryData(this.form).then(response => {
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
      this.$modal.confirm('是否确认删除历史数据编号为"' + ids + '"的数据项？').then(function() {
        return delEquipmentHistoryData(ids);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('equipment/equipmentHistoryData/export', {
        ...this.queryParams
      }, `equipmentHistoryData_${new Date().getTime()}.xlsx`)
    }
  }
};
</script>
