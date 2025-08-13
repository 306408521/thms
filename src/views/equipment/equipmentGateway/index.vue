<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="项目" prop="projectId">
        <el-select v-model="queryParams.projectId" value-key="" placeholder="请选择项目" clearable filterable @change="">
          <el-option v-for="item in projectList" :key="item.id" :label="item.name" :value="item.id">
          </el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="名称" prop="name">
        <el-input v-model.trim="queryParams.name" placeholder="请输入名称" clearable @keyup.enter.native="handleQuery" />
      </el-form-item>
      <el-form-item label="设备编号" prop="sn">
        <el-input v-model.trim="queryParams.sn" placeholder="请输入设备编号" clearable @keyup.enter.native="handleQuery" />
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
          v-hasPermi="['equipment:equipmentGateway:add']">新增</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="success" plain icon="el-icon-edit" size="mini" :disabled="single" @click="handleUpdate"
          v-hasPermi="['equipment:equipmentGateway:edit']">修改</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="danger" plain icon="el-icon-delete" size="mini" :disabled="multiple" @click="handleDelete"
          v-hasPermi="['equipment:equipmentGateway:remove']">删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="warning" plain icon="el-icon-download" size="mini" @click="handleExport"
          v-hasPermi="['equipment:equipmentGateway:export']">导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="equipmentGatewayList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="项目" align="center" prop="projectName" />
      <el-table-column label="名称" align="center" prop="name" />
      <!-- <el-table-column label="设备编号" align="center" prop="sn" /> -->
      <el-table-column label="LORA信道" align="center" prop="channel" />
      <el-table-column label="运行状态" align="center" prop="status">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.status_gateway" :value="scope.row.runStatus" />
        </template>
      </el-table-column>
      <el-table-column label="在线状态" align="center" prop="status">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.status_online" :value="scope.row.status" />
        </template>
      </el-table-column>
      <el-table-column label="刷新时间" align="center" prop="refreshTime" />
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button size="mini" type="text" icon="el-icon-edit" @click="handleConfig(scope.row)">参数下发</el-button>
          <el-button size="mini" type="text" icon="el-icon-edit" @click="handleUpdate(scope.row)"
            v-hasPermi="['equipment:equipmentGateway:edit']">修改</el-button>
          <el-button size="mini" type="text" icon="el-icon-delete" @click="handleDelete(scope.row)"
            v-hasPermi="['equipment:equipmentGateway:remove']">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <pagination v-show="total>0" :total="total" :page.sync="queryParams.pageNum" :limit.sync="queryParams.pageSize"
      @pagination="getList" />

    <!-- 添加或修改设备网关对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="45%" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-row :gutter="20">
          <el-col :span="12" :offset="0">
            <el-form-item label="项目" prop="projectId">
              <el-select v-model="form.projectId" value-key="" placeholder="请选择项目" clearable filterable @change="">
                <el-option v-for="item in projectList" :key="item.id" :label="item.name" :value="item.id">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12" :offset="0">
            <el-form-item label="名称" prop="name">
              <el-input v-model.trim="form.name" placeholder="请输入名称" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12" :offset="0">
            <el-form-item label="设备编号" prop="sn">
              <el-input v-model.trim="form.sn" placeholder="请输入设备编号" />
            </el-form-item>
          </el-col>
          <el-col :span="12" :offset="0">
            <el-form-item label="经纬度">
              <el-input v-model.trim="form.lonlat" placeholder="请输入经纬度（格式:xxx,xxx)" size="normal" clearable @change="">
              </el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12" :offset="0">
            <el-form-item label="发布主题" >
              <el-input v-model.trim="form.publishTopic" placeholder="请输入发布主题" />
            </el-form-item>
          </el-col>
          <el-col :span="12" :offset="0">
            <el-form-item label="订阅主题">
              <el-input v-model.trim="form.subscribeTopic" placeholder="请输入订阅主题" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="24" :offset="0">
            <el-form-item label="地址" prop="address">
              <el-input v-model.trim="form.address" placeholder="请输入地址" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitForm">确 定</el-button>
        <el-button @click="cancel">取 消</el-button>
      </div>
    </el-dialog>
    <el-dialog
      :key="dialogKey"
      title="参数配置"
      :visible.sync="configViewVisible"
      width="40%"
      @close="">
      <configView @close="close"></configView>
    </el-dialog>
    
  </div>
</template>

<script>
  import {
    listProjectInfo
  } from '@/api/project/projectInfo.js';
  import {
    listEquipmentGateway,
    getEquipmentGateway,
    delEquipmentGateway,
    addEquipmentGateway,
    updateEquipmentGateway
  } from "@/api/equipment/equipmentGateway";
  import configView from './config.vue';
  var vue=null;
  setInterval(() => {
    vue.refreshByTime();
  }, 10000);
  export default {
    name: "EquipmentGateway",
    dicts: ['status_online','status_gateway'],
    components:{configView},
    data() {
      return {
        // 遮罩层
        loading: true,
        //窗口key
        dialogKey:'',
        //参数配置窗口可见性
        configViewVisible:false,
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
        // 设备网关表格数据
        equipmentGatewayList: [],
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
          name: null,
          sn: null,
          status: null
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
          name: [{
            required: true,
            message: "名称不能为空",
            trigger: "blur"
          }],
          sn: [{
            required: true,
            message: "编号不能为空",
            trigger: "blur"
          }],
          publishTopic: [{
            required: true,
            message: "发布主题不能为空",
            trigger: "blur"
          }],
          subscribeTopic: [{
            required: true,
            message: "订阅主题不能为空",
            trigger: "blur"
          }],
        }
      };
    },
    created() {
      //获取项目列表
      this.getProjectList();
      //获取列表
      this.getList();
      vue=this;
    },
    methods: {
      //获取项目列表
      getProjectList() {
        var query = {};
        listProjectInfo(query).then((response) => {
          this.projectList = response.rows;
        })
      },
      /** 查询设备网关列表 */
      getList() {
        this.loading = true;
        listEquipmentGateway(this.queryParams).then(response => {
          this.equipmentGatewayList = response.rows;
          this.total = response.total;
          this.loading = false;
        });
      },
      //定时刷新
      refreshByTime()
      {
        listEquipmentGateway(this.queryParams).then(response => {
          this.equipmentGatewayList = response.rows;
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
          name: null,
          sn: null,
          publishTopic: null,
          subscribeTopic: null,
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
        this.title = "添加设备网关";
      },
      /** 修改按钮操作 */
      handleUpdate(row) {
        this.reset();
        const id = row.id || this.ids
        getEquipmentGateway(id).then(response => {
          this.form = response.data;
          this.open = true;
          this.title = "修改设备网关";
        });
      },
      //参数配置
      handleConfig(row)
      {
        this.dialogKey=(new Date()).getTime();
        this.configViewVisible=true;
        sessionStorage.setItem("equipmentGatewayId",row.id);
      },
      /** 提交按钮 */
      submitForm() {
        this.$refs["form"].validate(valid => {
          if (valid) {
            this.$modal.confirm('是否确认提交？').then(() => {
              if (this.form.id != null) {
                updateEquipmentGateway(this.form).then(response => {
                  this.$modal.msgSuccess("修改成功");
                  this.open = false;
                  this.getList();
                });
              } else {
                addEquipmentGateway(this.form).then(response => {
                  this.$modal.msgSuccess("新增成功");
                  this.open = false;
                  this.getList();
                });
              }
            });
          }
        });
      },
      /** 删除按钮操作 */
      handleDelete(row) {
        const ids = row.id || this.ids;
        this.$modal.confirm('是否确认删除该数据项？').then(function () {
          return delEquipmentGateway(ids);
        }).then(() => {
          this.getList();
          this.$modal.msgSuccess("删除成功");
        }).catch(() => {});
      },
      /** 导出按钮操作 */
      handleExport() {
        this.$modal.confirm('是否确认导出？').then(() => {
          this.download('equipment/equipmentGateway/export', {
            ...this.queryParams
          }, `设备网关信息.xlsx`)
        });
      },
      //关闭
      close()
      {
        this.configViewVisible=false;
      }
    }
  };

</script>
