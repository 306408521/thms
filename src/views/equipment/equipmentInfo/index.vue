<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="80px">
      <el-form-item label="项目" prop="projectId">
        <el-select v-model="queryParams.projectId" value-key="" placeholder="请选择项目" clearable filterable
          @change="projectChanged">
          <el-option v-for="item in projectList" :key="item.id" :label="item.name" :value="item.id">
          </el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="网关" prop="gateWayId" >
        <el-select v-model="queryParams.gatewayId" value-key="" placeholder="请选择网关" clearable @change="">
          <el-option v-for="item in gatewayList" :key="item.id" :label="item.name" :value="item.id">
          </el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="名称" prop="name">
        <el-input v-model="queryParams.name" placeholder="请输入名称" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="状态" prop="status">
        <el-select v-model="queryParams.status" placeholder="请选择状态" clearable>
          <el-option v-for="dict in dict.type.status_online" :key="dict.value" :label="dict.label"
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
          v-hasPermi="['equipment:equipmentInfo:add']">新增</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="success" plain icon="el-icon-edit" size="mini" :disabled="single" @click="handleUpdate"
          v-hasPermi="['equipment:equipmentInfo:edit']">修改</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="danger" plain icon="el-icon-delete" size="mini" :disabled="multiple" @click="handleDelete"
          v-hasPermi="['equipment:equipmentInfo:remove']">删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="warning" plain icon="el-icon-download" size="mini" @click="handleExport"
          v-hasPermi="['equipment:equipmentInfo:export']">导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="equipmentInfoList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="项目" align="center" prop="projectName" width="200" fixed="left" />
      <el-table-column label="网关" align="center" prop="gatewayName" fixed="left" width="200"/>
      <el-table-column label="设备名称" align="center" prop="name" fixed="left" width="200" />
      <!-- <el-table-column label="设备编号" align="center" prop="sn" width="160" /> -->
      <el-table-column label="设备地址" align="center" prop="channel" />
      <el-table-column label="加热停止值(°c)" align="center" prop="heatUp" width="120" />
      <el-table-column label="加热启动值(°c)" align="center" prop="heatDown" width="120" />
      <el-table-column label="通风散热启动值(°c)" align="center" prop="airUp" width="140"  />
      <el-table-column label="通风散热停止值(°c)" align="center" prop="airDown" width="140" />
      <el-table-column label="冷凝启动值(%RH)" align="center" prop="humUp" width="140"  />
      <el-table-column label="冷凝停止值(%RH)" align="center" prop="humDown" width="140"  />
      <el-table-column label="信号强度" align="center" prop="rssi" >
        <template slot-scope="scope">
          <span style="color:red" v-if="scope.row.rssi==0">无信号</span>
          <span style="color:red" v-if="scope.row.rssi<40">极差</span>
          <span style="color:orange" v-if="scope.row.rssi>=40 && scope.row.rssi<50">较差</span>
          <span style="color: blue;" v-if="scope.row.rssi>=50 && scope.row.rssi<60">良好</span>
          <span style="color: #13ce66;" v-if="scope.row.rssi>=60">优秀</span>
        </template>
      </el-table-column>
      <!-- <el-table-column label="地址" align="center" prop="address" /> -->
      <el-table-column label="运行状态" align="center" prop="runStatus">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.status_terminal" :value="scope.row.runStatus" />
        </template>
      </el-table-column>
      <el-table-column label="在线状态" align="center" prop="status" fixed="right">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.status_online" :value="scope.row.status" />
        </template>
      </el-table-column>
      <el-table-column label="刷新时间" align="center" prop="refreshTime" width="150" fixed="right">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.refreshTime, '{y}-{m}-{d} {h}:{i}:{s}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="操作" align="center" width="130" fixed="right">
        <template slot-scope="scope">
          <el-button size="mini" type="text" icon="el-icon-edit" @click="handleUpdate(scope.row)"
            v-hasPermi="['equipment:equipmentInfo:edit']">修改</el-button>
          <el-button size="mini" type="text" icon="el-icon-delete" @click="handleDelete(scope.row)"
            v-hasPermi="['equipment:equipmentInfo:remove']">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    <pagination v-show="total>0" :total="total" :page.sync="queryParams.pageNum" :limit.sync="queryParams.pageSize"
      @pagination="getList" />

    <!-- 添加或修改设备信息对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="35%" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="100px">
        <el-form-item label="项目" prop="projectId">
          <el-select v-model="form.projectId" value-key="" placeholder="请选择项目" clearable filterable
            @change="projectChanged">
            <el-option v-for="item in projectList" :key="item.id" :label="item.name" :value="item.id">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="网关" prop="gatewayId">
          <el-select v-model="form.gatewayId" value-key="" placeholder="请选择网关" clearable @change="">
            <el-option v-for="item in gatewayList" :key="item.id" :label="item.name" :value="item.id">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="设备名称" prop="name">
          <el-input v-model="form.name" placeholder="请输入设备名称" />
        </el-form-item>
        <el-form-item label="设备编号" prop="sn">
          <el-input v-model="form.sn" placeholder="请输入设备编号" />
        </el-form-item>
        <el-form-item label="地址" >
          <el-input v-model="form.address" placeholder="请输入地址" />
        </el-form-item>
        <el-form-item label="经纬度">
          <el-input v-model.trim="form.lonLat" placeholder="请输入经纬度（格式:xxx,xxx)" size="normal" clearable @change="">
          </el-input>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitForm">提 交</el-button>
        <el-button @click="cancel">取 消</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
  import {
    listEquipmentGateway
  } from '@/api/equipment/equipmentGateway';
  import {
    listProjectInfo
  } from '@/api/project/projectInfo.js';
  import {
    listEquipmentInfo,
    getEquipmentInfo,
    delEquipmentInfo,
    addEquipmentInfo,
    updateEquipmentInfo
  } from "@/api/equipment/equipmentInfo";
  var vue = null;
  setInterval(() => {
    vue.refreshByTime();
  }, 10000);
  export default {
    name: "EquipmentInfo",
    dicts: ['status_online', 'status_terminal', 'type_io'],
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
        //网关列表
        gatewayList: [],
        // 设备信息表格数据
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
          gatewayId: null,
          name: null,
          sn: null,
          address: null,
          publishTopic: null,
          subscribeTopic: null,
          status: null,
          refreshTime: null
        },
        // 表单参数
        form: {},
        // 表单校验
        rules: {
          projectId: [{
            required: true,
            message: "项目不能为空",
            trigger: "blur"
          }],
          gatewayId: [{
            required: true,
            message: "网关不能为空",
            trigger: "blur"
          }],
          name: [{
            required: true,
            message: "名称不能为空",
            trigger: "blur"
          }],
          sn: [{
            required: true,
            message: "设备编号不能为空",
            trigger: "blur"
          }],
          address: [{
            required: true,
            message: "地址不能为空",
            trigger: "blur"
          }]
        }
      };
    },
    created() {
      //获取项目列表
      this.getProjectList();
      //获取列表
      this.getList();
      vue = this;
    },
    methods: {
      //获取项目列表
      getProjectList() {
        var query = {};
        listProjectInfo(query).then((response) => {
          this.projectList = response.rows;
        })
      },
      //项目改变
      projectChanged(id) {
        if (id == null || id == '') {
          this.form.gatewayId = null;
          this.queryParams.gatewayId = null;
          this.gatewayList = null;
        } else {
          //获取网关列表
          this.getGatewayList(id)
        }
      },
      //获取网关列表
      getGatewayList(projectId) {
        var params = {
          pageNum: 1,
          pageSize: 1000,
          projectId: projectId
          //status:1
        }
        listEquipmentGateway(params).then((response) => {
          this.gatewayList = response.rows;
        })
      },
      /** 查询设备信息列表 */
      getList() {
        this.loading = true;
        listEquipmentInfo(this.queryParams).then(response => {
          this.equipmentInfoList = response.rows;
          this.total = response.total;
          this.loading = false;
        });
      },
      //定时刷新
      refreshByTime() {
        listEquipmentInfo(this.queryParams).then(response => {
          this.equipmentInfoList = response.rows;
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
          gatewayId: null,
          name: null,
          sn: null,
          address: null,
          publishTopic: null,
          subscribeTopic: null,
          inputCount: 8,
          outputCount: 8,
          status: null,
          refreshTime: null,
          equipmentIOList: null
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
        this.gatewayList = null;
        this.queryParams.gatewayId = null;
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
        this.title = "添加设备信息";
      },
      /** 修改按钮操作 */
      handleUpdate(row) {
        this.reset();
        const id = row.id || this.ids
        getEquipmentInfo(id).then(response => {
          this.form = response.data;
          this.open = true;
          this.title = "修改设备信息";
          //获取网关列表
          this.getGatewayList(this.form.projectId);
        });
      },
      /** 提交按钮 */
      submitForm() {
        this.$refs["form"].validate(valid => {
          if (valid) {
            this.$confirm('是否确定提交?', '提示', {
              confirmButtonText: '确定',
              cancelButtonText: '取消',
              type: 'warning'
            }).then(() => {
              if (this.form.id != null) {
                updateEquipmentInfo(this.form).then(response => {
                  this.$modal.msgSuccess("修改成功");
                  this.open = false;
                  this.getList();
                });
              } else {
                addEquipmentInfo(this.form).then(response => {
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
        this.$modal.confirm('是否确认删除数据项？').then(function () {
          return delEquipmentInfo(ids);
        }).then(() => {
          this.getList();
          this.$modal.msgSuccess("删除成功");
        }).catch(() => {});
      },
      /** 导出按钮操作 */
      handleExport() {
        this.download('equipment/equipmentInfo/export', {
          ...this.queryParams
        }, `equipmentInfo_${new Date().getTime()}.xlsx`)
      }
    }
  };

</script>
