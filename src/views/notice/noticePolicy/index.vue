<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="项目" prop="projectId">
        <el-select v-model="queryParams.projectId" value-key="" placeholder="请选择项目" clearable filterable
          @change="getEquipmentInfoList">
          <el-option v-for="item in projectList" :key="item.id" :label="item.name" :value="item.id">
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
          v-hasPermi="['notice:noticePolicy:add']">新增</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="success" plain icon="el-icon-edit" size="mini" :disabled="single" @click="handleUpdate"
          v-hasPermi="['notice:noticePolicy:edit']">修改</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="danger" plain icon="el-icon-delete" size="mini" :disabled="multiple" @click="handleDelete"
          v-hasPermi="['notice:noticePolicy:remove']">删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="warning" plain icon="el-icon-download" size="mini" @click="handleExport"
          v-hasPermi="['notice:noticePolicy:export']">导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row>

    <el-table v-loading="loading" :data="noticePolicyList" @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="项目" align="center" prop="projectName" />
      <el-table-column label="消息模板" align="center" prop="msgTemplate" />
      <el-table-column label="状态" align="center" prop="status">
        <template slot-scope="scope">
          <dict-tag :options="dict.type.sys_use_disable" :value="scope.row.status" />
        </template>
      </el-table-column>
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button size="mini" type="text" icon="el-icon-edit" @click="handleUpdate(scope.row)"
            v-hasPermi="['notice:noticePolicy:edit']">修改</el-button>
          <el-button size="mini" type="text" icon="el-icon-delete" @click="handleDelete(scope.row)"
            v-hasPermi="['notice:noticePolicy:remove']">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <pagination v-show="total>0" :total="total" :page.sync="queryParams.pageNum" :limit.sync="queryParams.pageSize"
      @pagination="getList" />

    <!-- 添加或修改通知策略对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="项目" prop="projectId">
          <el-select v-model="form.projectId" value-key="" placeholder="请选择项目" clearable filterable @change="">
            <el-option v-for="item in projectList" :key="item.id" :label="item.name" :value="item.id">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="通知方式" prop="noticeWayList">
          <el-select v-model="form.noticeWayList" value-key="" placeholder="请选择通知方式" multiple clearable filterable
            @change="">
            <el-option v-for="item in noticeWayList" :key="item.id" :label="item.name" :value="item.id">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="消息模板" prop="msgTemplate">
          <el-input type="textarea" rows="5" v-model.trim="form.msgTemplate" placeholder="请输入消息模板" />
        </el-form-item>
        <el-form-item label="接收人" prop="noticeReceiverList">
          <el-select v-model="form.noticeReceiverList" value-key="" placeholder="请选择通知接收人" multiple clearable filterable
            @change="">
            <el-option v-for="item in noticeReceiverList" :key="item.id" :label="item.org+'-'+item.name"
              :value="item.id">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-radio-group v-model="form.status">
            <el-radio v-for="dict in dict.type.sys_use_disable" :key="dict.value" :label="dict.value">{{dict.label}}
            </el-radio>
          </el-radio-group>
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
    listNoticePolicy,
    getNoticePolicy,
    delNoticePolicy,
    addNoticePolicy,
    updateNoticePolicy
  } from "@/api/notice/noticePolicy";
  import {
    listProjectInfo
  } from '@/api/project/projectInfo.js';
  import {
    listNoticePolicyWay
  } from '@/api/notice/noticePolicyWay';
  import {
    listNoticePolicyReceiver
  } from '@/api/notice/noticePolicyReceiver';
  import {
    listNoticeWay
  } from '@/api/notice/noticeWay';
  import {
    listNoticeReceiver
  } from '@/api/notice/noticeReceiver';
  export default {
    name: "NoticePolicy",
    dicts: ['sys_use_disable'],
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
        // 通知策略表格数据
        noticePolicyList: [],
        //项目列表
        projectList: [],
        //通知方式列表
        noticeWayList: [],
        //通知接收人列表
        noticeReceiverList: [],
        // 弹出层标题
        title: "",
        // 是否显示弹出层
        open: false,
        // 查询参数
        queryParams: {
          pageNum: 1,
          pageSize: 10,
          projectId: null,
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
          noticeWayList: [{
            required: true,
            message: "通知方式不能为空",
            trigger: "blue"
          }],
          noticeReceiverList: [{
            required: true,
            message: "通知接收人不能为空",
            trigger: "blue"
          }],
          msgTemplate: [{
            required: true,
            message: "消息模板不能为空",
            trigger: "change"
          }],
        }
      };
    },
    created() {
      //获取项目列表
      this.getProjectList();
      //获取通知方式列表
      this.getNoticeWayList();
      //获取通知接收人列表
      this.getNoticeReceiverList();
      //获取列表
      this.getList();
    },
    methods: {
      //获取项目列表
      getProjectList() {
        var query = {};
        listProjectInfo(query).then((response) => {
          this.projectList = response.rows;
        })
      },
      //获取通知方式列表
      getNoticeWayList() {
        var params = {
          pageNum: 1,
          pageSize: 1000,
          status: 1
        }
        listNoticeWay(params).then((response) => {
          this.noticeWayList = response.rows;
        })
      },
      //获取通知接收人列表
      getNoticeReceiverList() {
        var params = {
          pageNum: 1,
          pageSize: 1000
        }
        listNoticeReceiver(params).then((response) => {
          this.noticeReceiverList = response.rows;
        })
      },
      //获取通知策略方式列表
      getNoticePolicyWayList(policyId) {
        var param = {
          pageNum: 1,
          pageSize: 1000,
          noticePolicyId: policyId
        };
        listNoticePolicyWay(param).then((response) => {
          this.form.noticeWayList=[];
          response.rows.forEach(element => {
            this.form.noticeWayList.push(element.noticeWayId);
          });
        })
      },
      //获取通知策略接收人列表
      getNoticePolicyReceiverList(policyId) {
        var param = {
          pageNum: 1,
          pageSize: 1000,
          noticePolicyId: policyId
        };
        listNoticePolicyReceiver(param).then((response) => {
          this.form.noticeReceiverList=[];
          response.rows.forEach(element => {
            this.form.noticeReceiverList.push(element.noticeReceiverId);
          });
        })
      },
      /** 查询通知策略列表 */
      getList() {
        this.loading = true;
        listNoticePolicy(this.queryParams).then(response => {
          this.noticePolicyList = response.rows;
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
          msgTemplate: null,
          status: '1'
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
        this.title = "添加通知策略";
      },
      /** 修改按钮操作 */
      handleUpdate(row) {
        this.reset();
        const id = row.id || this.ids
        getNoticePolicy(id).then(response => {
          this.form = response.data;
          this.open = true;
          this.title = "修改通知策略";
        });
        //获取通知策略方式列表
        this.getNoticePolicyWayList(id);
        //获取通知策略接收人列表
        this.getNoticePolicyReceiverList(id);
      },
      /** 提交按钮 */
      submitForm() {

        this.$refs["form"].validate(valid => {
          if (valid) {
            this.$modal.confirm('是否确认提交？').then(() => {
              var data = JSON.parse(JSON.stringify(this.form));
              data.noticeWayList = [];
              data.noticeReceiverList = [];
              this.form.noticeWayList.forEach(element => {
                data.noticeWayList.push({
                  id: element
                });
              });
              this.form.noticeReceiverList.forEach(element => {
                data.noticeReceiverList.push({
                  id: element
                });
              });
              if (this.form.id != null) {
                updateNoticePolicy(data).then(response => {
                  this.$modal.msgSuccess("修改成功");
                  this.open = false;
                  this.getList();
                });
              } else {
                addNoticePolicy(data).then(response => {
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
          return delNoticePolicy(ids);
        }).then(() => {
          this.getList();
          this.$modal.msgSuccess("删除成功");
        }).catch(() => {});
      },
      /** 导出按钮操作 */
      handleExport() {
        this.$modal.confirm('是否确认导出？').then(() => {
          this.download('notice/noticePolicy/export', {
            ...this.queryParams
          }, `通知策略.xlsx`)
        });
      }
    }
  };

</script>
