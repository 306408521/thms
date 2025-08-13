<template>
  <div>
    <el-form  :rules="rules" ref="form" :model="form" label-width="120px">
      <el-row :gutter="20">
        <el-col :span="12" :offset="0">
          <el-form-item label="加热停止值" prop="heat_up">
            <el-input v-model.trim="form.heat_up" placeholder="请输入"  >
              <template slot="append"> °c</template>
              </el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12" :offset="0">
          <el-form-item label="加热启动值" prop="heat_low">
            <el-input v-model.trim="form.heat_low" placeholder="请输入" >
              <template slot="append"> °c</template>
            </el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="12" :offset="0">
          <el-form-item label="通风散热启动值" prop="fan_up">
            <el-input v-model.trim="form.fan_up" placeholder="请输入" >
              <template slot="append"> °c</template>
            </el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12" :offset="0">
          <el-form-item label="通风散热停止值" prop="fan_low">
            <el-input v-model.trim="form.fan_low" placeholder="请输入" >
              <template slot="append"> °c</template>
            </el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="12" :offset="0">
          <el-form-item label="冷凝启动值" prop="dry_up">
            <el-input v-model.trim="form.dry_up" placeholder="请输入" >
              <template slot="append"> %RH</template>
            </el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12" :offset="0">
          <el-form-item label="冷凝停止值" prop="dry_low">
            <el-input v-model.trim="form.dry_low" placeholder="请输入" >
              <template slot="append"> %RH</template>
            </el-input>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <el-row :gutter="20" style="text-align: right;">
      <el-button type="primary" @click="submit" style="margin-top: 1rem;">下发</el-button>
      <el-button @click="close">关闭</el-button>
    </el-row>
  </div>
</template>

<script>
  import {
    getEquipmentGateway,
    submitConfig
  } from "@/api/equipment/equipmentGateway"
  export default {

    data() {
      return {
        equipmentGatewayId: sessionStorage.getItem("equipmentGatewayId"),
        form: {
           heat_up:10,
           heat_low:5,
           fan_up:30,
           fan_low:25,
           dry_up:75,
           dry_low:50
        },
        rules: {
          heat_up: [{
            required: true,
            message: "加热上限不能为空",
            trigger: "blur"
          }],
          heat_low: [{
            required: true,
            message: "加热下限不能为空",
            trigger: "blur"
          }],
          fan_up: [{
            required: true,
            message: "通风上限不能为空",
            trigger: "blur"
          }],
          fan_low: [{
            required: true,
            message: "通风下限不能为空",
            trigger: "blur"
          }],
          dry_up: [{
            required: true,
            message: "除湿上限不能为空",
            trigger: "blur"
          }],
          dry_low: [{
            required: true,
            message: "除湿下限不能为空",
            trigger: "blur"
          }]
        },
      }
    },
    created() {
      //获取设备网关
      this.getEquipmentGateway();
    },
    methods: {
      //获取设备网关
      getEquipmentGateway() {
        getEquipmentGateway(this.equipmentGatewayId).then((response) => {
          this.form.sn=response.data.sn;
        })
      },
      //提交
      submit() {
        this.$refs["form"].validate(valid => {
          if (valid) {
            this.$modal.confirm('是否确认下发？').then(() => {
                 submitConfig(this.form).then((response)=>{
                    this.$modal.msgSuccess(response.msg);
                 });
            });
          }
        })
      },
      //关闭
      close() {
        this.$emit("close");
      }
    },
  }

</script>

<style lang="scss" scoped></style>
