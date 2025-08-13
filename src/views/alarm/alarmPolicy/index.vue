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
      <el-form-item label="状态" prop="status">
        <el-select v-model="queryParams.status" placeholder="请选择状态" clearable>
          <el-option v-for="dict in dict.type.sys_use_disable" :key="dict.value" :label="dict.label"
            :value="dict.value" />
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
        <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>

    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button type="primary" plain icon="el-icon-plus" size="mini" @click="handleAdd"
          v-hasPermi="['alarm:alarmPolicy:add']">新增</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="success" plain icon="el-icon-edit" size="mini" :disabled="single" @click="handleUpdate"
          v-hasPermi="['alarm:alarmPolicy:edit']">修改</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="danger" plain icon="el-icon-delete" size="mini" :disabled="multiple" @click="handleDelete"
          v-hasPermi="['alarm:alarmPolicy:remove']">删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="warning" plain icon="el-icon-download" size="mini" @click="handleExport"
          v-hasPermi="['alarm:alarmPolicy:export']">导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>
    <el-table v-loading="loading" :data="alarmPolicyList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="项目" align="center" prop="projectName" />
      <el-table-column label="设备" align="center" prop="equipmentName" />
      <el-table-column label="状态" align="center" prop="status">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.sys_use_disable" :value="scope.row.status" />
        </template>
      </el-table-column>
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button size="mini" type="text" icon="el-icon-edit" @click="handleUpdate(scope.row)"
            v-hasPermi="['alarm:alarmPolicy:edit']">修改</el-button>
          <el-button size="mini" type="text" icon="el-icon-delete" @click="handleDelete(scope.row)"
            v-hasPermi="['alarm:alarmPolicy:remove']">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <pagination v-show="total>0" :total="total" :page.sync="queryParams.pageNum" :limit.sync="queryParams.pageSize"
      @pagination="getList" />

    <!-- 添加或修改报警策略对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="40%" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-row :gutter="20">
          <el-col :span="12" :offset="0">
            <el-form-item label="项目" prop="projectId">
              <el-select v-model="form.projectId" value-key="" placeholder="请选择项目" clearable filterable
                @change="getEquipmentInfoList1">
                <el-option v-for="item in projectInfoList" :key="item.id" :label="item.name" :value="item.id">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12" :offset="0">
            <el-form-item label="设备" prop="equipmentId">
              <el-select v-model="form.equipmentId" value-key="" placeholder="请选择设备" clearable filterable @change="">
                <el-option v-for="item in equipmentInfoList" :key="item.id" :label="item.name" :value="item.id">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="24" :offset="0">
            <el-card class="box-card">
              <div slot="header" class="clearfix">
                <span>监控项配置</span>
                <el-button style="float: right; padding: 3px 0" type="text" @click="addAlarmPlicyItem">新增</el-button>
              </div>
              <el-table v-loading="loading" :data="form.alarmPolicyItemList" @selection-change="handleSelectionChange">
                <el-table-column label="监控项" align="center" prop="projectId">
                  <template slot-scope="scope">
                    <el-select v-model="scope.row.monitorItemId" value-key="" placeholder="请选择监控项" clearable filterable
                      @change="monitorItemChanged(scope.row)">
                      <el-option v-for="item in monitorItemList" :key="item.id" :label="item.name" :value="item.id">
                      </el-option>
                    </el-select>
                  </template>
                </el-table-column>
                <el-table-column label="比较类型" align="center" prop="equipmentId">
                  <template slot-scope="scope">
                    <dict-tag :key="key" :options="dict.type.type_compare" :value="scope.row.compareTypeId" />
                  </template>
                </el-table-column>
                <el-table-column label="阀值" align="center" prop="equipmentId">
                  <template slot-scope="scope">
                    <el-input v-model.trim="scope.row.limitValue" placeholder="请输入阀值" size="normal" clearable
                      @change="">
                    </el-input>
                  </template>
                </el-table-column>
                <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
                  <template slot-scope="scope">
                    <el-button size="mini" type="text" icon="el-icon-delete" @click="deleteAlarmPolicyItem(scope.row)"
                      v-hasPermi="['alarm:alarmPolicy:remove']">删除</el-button>
                  </template>
                </el-table-column>
              </el-table>
            </el-card>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="24" :offset="0">
            <el-form-item label="状态" prop="status">
              <el-radio-group v-model="form.status">
                <el-radio v-for="dict in dict.type.sys_use_disable" :key="dict.value" :label="dict.value">{{dict.label}}
                </el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
        </el-row>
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
    listAlarmPolicy,
    getAlarmPolicy,
    delAlarmPolicy,
    addAlarmPolicy,
    updateAlarmPolicy
  } from "@/api/alarm/alarmPolicy";
  import {
    listProjectInfo
  } from '@/api/project/projectInfo';
  import {
    listEquipmentInfo
  } from '@/api/equipment/equipmentInfo';
  import {
    listMonitorItem,
    getMonitorItem
  } from '@/api/alarm/monitorItem';
  export default {
    name: "AlarmPolicy",
    dicts: ['sys_use_disable', 'type_compare'],
    data() {
      return {
        key: '',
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
        // 报警策略表格数据
        alarmPolicyList: [],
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
          status: null
        },
        // 表单参数
        form: {
          alarmPolicyItemList: []
        },
        // 表单校验
        rules: {
          projectId: [{
            required: true,
            message: "项目不能为空",
            trigger: "blur"
          }],
          equipmentId: [{
            required: true,
            message: "设备不能为空",
            trigger: "blur"
          }],
        }
      };
    },
    created() {
      //获取项目信息列表
      this.getProjectInfoList();
      //获取监控项目列表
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
      //获取设备信息列表
      getEquipmentInfoList() {
        if (this.queryParams.projectId == null || this.queryParams.projectId == '') {
          this.form.equipmentId = null;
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
      //获取监控项列表
      getMonitorItemList() {
        var params = {
          pageNum: 1,
          pageSize: 1000
        }
        listMonitorItem(params).then((response) => {
          this.monitorItemList = response.rows;
        })
      },
      //获取设备信息列表
      getEquipmentInfoList1(projectId) {
        if (this.form.projectId == null || this.form.projectId == '') {
          this.form.equipmentId = null;
          this.equipmentInfoList = [];
          return;
        }
        var params = {
          pageNum: 1,
          pageSize: 10,
          projectId: projectId
        }
        listEquipmentInfo(params).then((response) => {
          this.equipmentInfoList = response.rows;
        })
      },
      /** 查询报警策略列表 */
      getList() {
        this.loading = true;
        listAlarmPolicy(this.queryParams).then(response => {
          this.alarmPolicyList = response.rows;
          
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
          projectId: null,
          equipmentId: null,
          status: '1',
          alarmPolicyItemList: []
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
        this.title = "添加报警策略";
      },
      /** 修改按钮操作 */
      handleUpdate(row) {
        this.reset();
        const id = row.id || this.ids
        getAlarmPolicy(id).then(response => {
          this.form = response.data;
          this.open = true;
          this.title = "修改报警策略";
          //获取设备列表
          this.getEquipmentInfoList1(this.form.projectId);
          //获取报警策略项列表
          this.form.alarmPolicyItemList.forEach(element => {
            //获取监控项
            getMonitorItem(element.monitorItemId).then((response) => {
              var compareTypeId = response.data.compareTypeId;
              element.compareTypeId = compareTypeId;
              this.key = (new Date()).getTime();
            })
          });
        });
      },
      /** 提交按钮 */
      submitForm() {
        //验证报警策略项
        if (this.valideAlarmPolicyItem() == false) {
          return;
        }
        this.$refs["form"].validate(valid => {
          if (valid) {
            this.$modal.confirm('是否确认提交？').then(() => {
              if (this.form.id != null) {
                updateAlarmPolicy(this.form).then(response => {
                  this.$modal.msgSuccess("修改成功");
                  this.open = false;
                  this.getList();
                });
              } else {
                addAlarmPolicy(this.form).then(response => {
                  this.$modal.msgSuccess("新增成功");
                  this.open = false;
                  this.getList();
                });
              }
            })
          }
        });
      },
      /** 删除按钮操作 */
      handleDelete(row) {
        const ids = row.id || this.ids;
        this.$modal.confirm('是否确认删除该数据项？').then(function () {
          return delAlarmPolicy(ids);
        }).then(() => {
          this.getList();
          this.$modal.msgSuccess("删除成功");
        }).catch(() => {});
      },
      /** 导出按钮操作 */
      handleExport() {
        this.$modal.confirm('是否确认导出？').then(() => {
          this.download('alarm/alarmPolicy/export', {
            ...this.queryParams
          }, `报警策略.xlsx`)
        });
      },
      //新增报警策略项
      addAlarmPlicyItem() {
        var alarmPolicyItem = {};
        this.form.alarmPolicyItemList.push(alarmPolicyItem);
      },
      //监控项改变
      monitorItemChanged(row) {
        var monitorItemId = row.monitorItemId;
        if (monitorItemId == undefined || monitorItemId == '') {
          row.compareTypeId = undefined;
          this.key = (new Date()).getTime();
          return;
        }
        //获取监控项
        getMonitorItem(monitorItemId).then((response) => {
          var compareTypeId = response.data.compareTypeId;
          row.compareTypeId = compareTypeId;
          this.key = (new Date()).getTime();
        })
      },
      //删除报警策略项
      deleteAlarmPolicyItem(row) {
        var index = this.form.alarmPolicyItemList.indexOf(row);
        this.form.alarmPolicyItemList.splice(index, 1);
      },
      //验证报警策略项
      valideAlarmPolicyItem() {
        if (this.form.alarmPolicyItemList.length == 0) {
          this.$message.warning('报警策略项不能为空');
          return false;
        }
        for (var i = 0; i < this.form.alarmPolicyItemList.length; i++) {
          var alarmPolicyItem = this.form.alarmPolicyItemList[i];
          if (alarmPolicyItem.monitorItemId == null) {
            this.$message.warning("第" + (i + 1) + '行监控项不能为空');
            return false;
          }
          if (alarmPolicyItem.limitValue == undefined || alarmPolicyItem.limitValue == '') {
            this.$message.warning("第" + (i + 1) + '行阀值不能为空');
            return false;
          }
          var pattern = /^(-?[1-9]\d*(\.\d+)?|0(\.\d+)?|0)$/;
          if (pattern.test(alarmPolicyItem.limitValue) == false) {
            this.$message.warning("第" + (i + 1) + '行阀值必须为数字');
            return false;
          }
        }

        return true;
      }
    }
  };

</script>
