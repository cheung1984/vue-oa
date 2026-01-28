<template>
  <div class="task-status-form">
    <div class="form-container">
      <!-- 标题 -->
      <div class="form-header">
        <h1 class="form-title">年度重点工作任务完成情况表</h1>
      </div>

      <DepartmentInfoCard :department-info="{
        reportingDepartment: '信息中心',
        reportingTime: '2025-11-03',
        reporter: '张三三',
        contact: '010-54568789'
      }" />
      <!-- 重点工作卡片 -->
      <KeyTaskInfo />

      <!-- 完成情况卡片 -->
      <div class="info-card">
        <div class="card-header">
          <div class="card-indicator"></div>
          <p class="card-title">完成情况填报</p>
        </div>
        <div class="card-body">
          <div class="info-row">
            <div class="info-field">
              <p class="info-label">本部门承担分工</p>
              <p class="info-value">主办部门</p>
            </div>
            <div class="info-field">
              <p class="info-label">主/协办部门</p>
              <p class="info-value">门诊办、信息中心</p>
            </div>
            <div class="info-field">
              <p class="info-label">（拟）完成时间</p>
              <p class="info-value">2025-10-11</p>
            </div>
            <div class="info-field">
              <p class="info-label">是否申请过延期</p>
              <p class="info-value">是</p>
            </div>
          </div>
          <div class="info-field-full">
            <p class="info-label">具体措施名称</p>
            <p class="info-value">具体措施内容主办部门具体措施内容主办部门具体措施内容主办部门具体措施内容</p>
          </div>
          <div class="info-field-full">
            <p class="info-label">主办部门工作目标</p>
            <p class="info-value">主办给该协办部门设置的工作目标，主办给该协办部门设置的工作目标，主办给该协办部门设置的工作目标主办给该协办部门设置的工作目标主办给该协办部门设置的工作目标</p>
          </div>
        </div>
      </div>

      <!-- 第二个卡片 -->
      <div class="form-card">
        <div class="form-section">
          <div class="form-row">
            <div class="form-field-group">
              <label class="field-label">
                <span class="required">*</span>完成情况
              </label>
              <div class="checkbox-group">
                <el-radio-group v-model="formData.status">
                  <el-radio value="completed">已完成</el-radio>
                  <el-radio value="in-progress">执行中</el-radio>
                  <el-radio value="not-completed">未完成</el-radio>
                </el-radio-group>
              </div>
            </div>
            <div class="form-field-group" v-if="formData.status !== 'in-progress'">
              <label class="field-label">
                <span class="required">*</span>是否申请本年度院级大事记
              </label>
              <div class="checkbox-group">
                <el-radio-group v-model="formData.hospitalEvent">
                  <el-radio value="yes">是</el-radio>
                  <el-radio value="no">否</el-radio>
                </el-radio-group>
              </div>
            </div>
            <div class="form-field-group" v-if="formData.status !== 'in-progress'">
              <label class="field-label">
                <span class="required">*</span>是否列为本年度部门大事记
              </label>
              <div class="checkbox-group">
                <el-radio-group v-model="formData.deptEvent">
                  <el-radio value="yes">是</el-radio>
                  <el-radio value="no">否</el-radio>
                </el-radio-group>
              </div>
            </div>
          </div>
          <div class="form-field-group" v-if="formData.status === 'completed'">
            <label class="field-label">
              <span class="required">*</span>全年完成情况及亮点工作
            </label>
            <textarea class="form-input" v-model="formData.highlights" placeholder="请输入"></textarea>
          </div>

          <div class="form-field-group" v-if="formData.status === 'not-completed'">
            <label class="field-label">
              <span class="required">*</span>未完成理由
            </label>
            <input type="text" class="form-input" v-model="formData.reason" placeholder="请输入" />
          </div>
          <div class="form-field-group" v-if="formData.status === 'not-completed'">
            <label class="field-label">
              <span class="required">*</span>后续工作计划
            </label>
            <textarea class="form-input" v-model="formData.plan" placeholder="请输入"></textarea>
          </div>
          <div class="form-field-group" v-if="formData.status === 'not-completed'">
            <label class="field-label">
              <span class="required">*</span>计划完成时间
            </label>
            <el-date-picker v-model="formData.planDate" type="date" placeholder="请选择日期" :disabled-date="disabledDate"
              format="YYYY-MM-DD" value-format="YYYY-MM-DD" />
          </div>

          <div class="form-field-group" v-if="formData.status === 'in-progress'">
            <label class="field-label">
              <span class="required">*</span>半年完成情况及工作亮点
            </label>
            <textarea class="form-input" v-model="formData.highlights" placeholder="请输入"></textarea>
          </div>

        </div>
      </div>

      <!-- 底部按钮 -->
      <div class="form-footer">
        <button class="btn btn-cancel" @click="handleCancel">取消</button>
        <button class="btn btn-primary" @click="handleSave">暂存</button>
        <button class="btn btn-primary" @click="handleSubmit">提交</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import DepartmentInfoCard from '../components/DepartmentInfoCard.vue'
import KeyTaskInfo from '../components/KeyTaskInfo.vue'

const formData = ref({
  status: '',
  hospitalEvent: '',
  deptEvent: '',
  highlights: '',
  reason: '',
  plan: '',
  planDate: '',
})

// 获取当前年份
const currentYear = new Date().getFullYear()

/**
 * 禁用日期函数
 * 规则：当前年份的12月，只能选1-10日
 */
const disabledDate = (time: Date) => {
  const year = time.getFullYear()
  const month = time.getMonth() // 0-11, 11是12月
  const day = time.getDate()

  // 规则1：只能选当前年份
  if (year !== currentYear) {
    return true
  }

  // 规则2：如果是12月，只能选1-10日
  if (month === 11) { // 12月
    return day > 10
  }

  return false
}

const handleCancel = () => {
  // 取消逻辑
}

const handleSave = () => {
  // 暂存逻辑
}

const handleSubmit = () => {
  // 提交逻辑
}
</script>

<style scoped>
.task-status-form {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  min-height: 100vh;
  background: #f5f7fa;
  position: relative;
  width: 100%;
}

.form-container {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding-top: 20px;
  width: 1400px;
  max-width: 100%;
  flex: 1;
}

/* 标题 */
.form-header {
  width: 100%;
}

.form-title {
  font-family: 'PingFang SC', sans-serif;
  font-weight: 600;
  font-size: 32px;
  line-height: 46px;
  color: black;
  text-align: center;
  margin: 0;
  white-space: pre-wrap;
}

/* 卡片通用样式 */
.info-card,
.form-card {
  background: white;
  border-radius: 12px;
  box-shadow: 0px 4px 4px 0px rgba(55, 99, 170, 0.06);
  width: 100%;
}

.info-card {
  padding: 20px;
  padding-bottom: 20px;
}

.form-card {
  padding: 20px;
}

.form-card .form-section {
  margin: 0;
}

/* 卡片头部 */
.card-header {
  display: flex;
  gap: 12px;
  align-items: center;
  padding: 12px;
  border-bottom: 1px solid #e6eaf1;
  margin: -20px -20px 0 -20px;
  padding-left: 20px;
  padding-right: 20px;
  border-radius: 12px 12px 0 0;
}

.card-indicator {
  width: 4px;
  height: 16px;
  background: #0071e1;
  flex-shrink: 0;
}

.card-title {
  font-family: 'PingFang SC', sans-serif;
  font-weight: 600;
  font-size: 16px;
  line-height: 24px;
  color: rgba(0, 0, 0, 0.8);
  margin: 0;
}

/* 卡片内容 */
.card-body {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding-top: 20px;
  font-family: 'PingFang SC', sans-serif;
  font-size: 14px;
  line-height: 22px;
}

.info-row {
  display: flex;
  gap: 12px;
  width: 100%;
  font-family: 'PingFang SC', sans-serif;
  font-size: 14px;
  line-height: 22px;
}

.info-field {
  flex: 1 0 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
  padding: 0 20px;
  align-items: flex-start;
}

.info-field-full {
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;
  padding: 0 20px;
  align-items: flex-start;
}

.info-label {
  color: rgba(0, 0, 0, 0.6);
  margin: 0;
  font-family: 'PingFang SC', sans-serif;
  font-size: 14px;
  line-height: 22px;
  white-space: pre-wrap;
}

.info-value {
  color: rgba(0, 0, 0, 0.8);
  margin: 0;
  font-family: 'PingFang SC', sans-serif;
  font-size: 14px;
  line-height: 22px;
  white-space: pre-wrap;
}

/* 表单区域 */
.form-section {
  background: #ebf3ff;
  border-radius: 8px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.form-row {
  display: flex;
  gap: 16px;
  width: 100%;
}

.form-field-group {
  flex: 1 0 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

.field-label {
  font-family: 'PingFang SC', sans-serif;
  font-size: 14px;
  line-height: 22px;
  color: rgba(0, 0, 0, 0.6);
  margin: 0;
  white-space: pre-wrap;
}

.required {
  color: red;
}

/* 选中后圆圈的背景颜色 */
/deep/ .el-radio__input.is-checked .el-radio__inner {
  background: #2158d9 !important;
  border-color: #2158d9 !important;
}

/* 选中后的字体颜色 */
/deep/ .el-radio__input.is-checked+.el-radio__label {
  color: rgba(0, 0, 0, 0.8) !important;
}

.checkbox-group {
  display: flex;
  gap: 4px;
  align-items: center;
  height: 32px;
}

.checkbox-item {
  display: flex;
  gap: 4px;
  align-items: center;
  cursor: pointer;
  padding-left: 20px;
  border-radius: 8px;
}

.checkbox-item:first-child {
  padding-left: 0;
}

.checkbox-item input[type="radio"] {
  width: 16px;
  height: 16px;
  cursor: pointer;
  margin: 0;
  appearance: none;
  border: 1px solid #d9dee7;
  border-radius: 2px;
  position: relative;
  flex-shrink: 0;
}

.checkbox-item input[type="radio"]:checked {
  background: #2158d9;
  border-color: #2158d9;
}

.checkbox-item input[type="radio"]:checked::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 8px;
  height: 8px;
  background: white;
  border-radius: 1px;
}

.checkbox-item span {
  font-family: 'PingFang SC', sans-serif;
  font-size: 14px;
  line-height: 22px;
  color: rgba(0, 0, 0, 0.8);
}

.form-input {
  background: rgba(255, 255, 255, 0.8);
  border: 1px solid #d9dee7;
  border-radius: 4px;
  padding: 5px 8px;
  font-family: 'PingFang SC', sans-serif;
  font-size: 14px;
  line-height: 22px;
  color: rgba(0, 0, 0, 0.8);
  width: 100%;
  min-height: 32px;
  box-sizing: border-box;
}

.form-input:focus {
  outline: none;
  border-color: #2158d9;
}

.form-input::placeholder {
  color: rgba(0, 0, 0, 0.4);
}

.form-input[type="date"] {
  color: rgba(0, 0, 0, 0.8);
  letter-spacing: 1px;
}

.form-input[type="date"]::-webkit-calendar-picker-indicator {
  opacity: 0;
  position: absolute;
  right: 0;
  width: 100%;
  height: 100%;
  cursor: pointer;
}

textarea.form-input {
  min-height: 80px;
  resize: vertical;
}

.date-input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
  width: 200px;
}

.date-input {
  padding-right: 32px;
  letter-spacing: 1px;
}

.date-icon {
  position: absolute;
  right: 8px;
  width: 16px;
  height: 16px;
  pointer-events: none;
  color: rgba(0, 0, 0, 0.8);
}

.field-value {
  font-family: 'PingFang SC', sans-serif;
  font-size: 14px;
  line-height: 22px;
  color: rgba(0, 0, 0, 0.8);
  margin: 0;
  letter-spacing: 1px;
}

.field-value-text {
  font-family: 'PingFang SC', sans-serif;
  font-size: 14px;
  line-height: 22px;
  color: rgba(0, 0, 0, 0.8);
  margin: 0;
  white-space: pre-wrap;
}

/* 协办部门调整区域 */
.coop-adjust-section {
  background: #f4f7fb;
  border-radius: 8px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.coop-adjust-item {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

/* 底部按钮 */
.form-footer {
  background: white;
  border-top: 1px solid #e6eaf1;
  display: flex;
  gap: 12px;
  height: 64px;
  align-items: flex-end;
  justify-content: center;
  padding: 16px 24px;
  border-radius: 0 0 12px 12px;
  width: 100%;
  box-shadow: 0px 4px 4px 0px rgba(55, 99, 170, 0.06);
  margin-top: auto;
}

.btn {
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 16px;
  border-radius: 4px;
  border: none;
  cursor: pointer;
  font-family: 'PingFang SC', sans-serif;
  font-size: 14px;
  line-height: 22px;
  transition: opacity 0.2s;
}

.btn:hover {
  opacity: 0.9;
}

.btn-cancel {
  background: #f0f4f8;
  color: rgba(0, 0, 0, 0.8);
  font-weight: 400;
}

.btn-primary {
  background: #2158d9;
  color: rgba(255, 255, 255, 0.9);
  font-weight: 500;
}

/* 响应式 */
@media (max-width: 1440px) {
  .form-container {
    width: 100%;
  }
}
</style>
