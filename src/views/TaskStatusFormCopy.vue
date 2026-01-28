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
          <div class="form-section">
            <div class="form-field-group">
              <label class="field-label">
                <span class="required">*</span>完成情况
              </label>
              <div class="checkbox-group">
                <el-radio-group v-model="formData.status1">
                  <el-radio value="completed">已完成</el-radio>
                  <el-radio value="in-progress">执行中</el-radio>
                  <el-radio value="not-completed">未完成</el-radio>
                </el-radio-group>
                <!-- <label class="checkbox-item">
                  <input type="radio" name="status1" value="completed" v-model="formData.status1" />
                  <span>已完成</span>
                </label>
                <label class="checkbox-item">
                  <input type="radio" name="status1" value="in-progress" v-model="formData.status1" />
                  <span>执行中</span>
                </label>
                <label class="checkbox-item">
                  <input type="radio" name="status1" value="not-completed" v-model="formData.status1" />
                  <span>未完成</span>
                </label> -->
              </div>
            </div>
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
                <el-radio-group v-model="formData.status2">
                  <el-radio value="completed">已完成</el-radio>
                  <el-radio value="in-progress">执行中</el-radio>
                  <el-radio value="not-completed">未完成</el-radio>
                </el-radio-group>
                <!-- <label class="checkbox-item">
                  <input type="radio" name="status2" value="completed" v-model="formData.status2" />
                  <span>已完成</span>
                </label>
                <label class="checkbox-item">
                  <input type="radio" name="status2" value="in-progress" v-model="formData.status2" />
                  <span>执行中</span>
                </label>
                <label class="checkbox-item">
                  <input type="radio" name="status2" value="not-completed" v-model="formData.status2" />
                  <span>未完成</span>
                </label> -->
              </div>
            </div>
            <div class="form-field-group">
              <label class="field-label">
                <span class="required">*</span>是否申请本年度院级大事记
              </label>
              <div class="checkbox-group">
                <el-radio-group v-model="formData.hospitalEvent">
                  <el-radio value="yes">是</el-radio>
                  <el-radio value="no">否</el-radio>
                </el-radio-group>
                <!-- <label class="checkbox-item">
                  <input type="radio" name="hospitalEvent" value="yes" v-model="formData.hospitalEvent" />
                  <span>是</span>
                </label>
                <label class="checkbox-item">
                  <input type="radio" name="hospitalEvent" value="no" v-model="formData.hospitalEvent" />
                  <span>否</span>
                </label> -->
              </div>
            </div>
            <div class="form-field-group">
              <label class="field-label">
                <span class="required">*</span>是否列为本年度部门大事记
              </label>
              <div class="checkbox-group">
                <el-radio-group v-model="formData.deptEvent">
                  <el-radio value="yes">是</el-radio>
                  <el-radio value="no">否</el-radio>
                </el-radio-group>
                <!-- <label class="checkbox-item">
                  <input type="radio" name="deptEvent" value="yes" v-model="formData.deptEvent" />
                  <span>是</span>
                </label> -->
                <!-- <label class="checkbox-item">
                  <input type="radio" name="deptEvent" value="no" v-model="formData.deptEvent" />
                  <span>否</span>
                </label> -->
              </div>
            </div>
          </div>
          <div class="form-field-group">
            <label class="field-label">
              <span class="required">*</span>完成情况及亮点工作
            </label>
            <textarea class="form-input" v-model="formData.highlights" placeholder="请输入"></textarea>
          </div>
        </div>
      </div>

      <!-- 第三个卡片 -->
      <div class="form-card">
        <div class="form-section">
          <div class="form-field-group">
            <label class="field-label">
              <span class="required">*</span>完成情况
            </label>
            <div class="checkbox-group">
              <el-radio-group v-model="formData.status3">
                <el-radio value="completed">已完成</el-radio>
                <el-radio value="in-progress">执行中</el-radio>
                <el-radio value="not-completed">未完成</el-radio>
              </el-radio-group>
              <!-- <label class="checkbox-item">
                <input type="radio" name="status3" value="completed" v-model="formData.status3" />
                <span>已完成</span>
              </label>
              <label class="checkbox-item">
                <input type="radio" name="status3" value="in-progress" v-model="formData.status3" />
                <span>执行中</span>
              </label>
              <label class="checkbox-item">
                <input type="radio" name="status3" value="not-completed" v-model="formData.status3" />
                <span>未完成</span>
              </label> -->
            </div>
          </div>
          <div class="form-field-group">
            <label class="field-label">
              <span class="required">*</span>未完成理由
            </label>
            <input type="text" class="form-input" v-model="formData.reason" placeholder="请输入" />
          </div>
          <div class="form-field-group">
            <label class="field-label">
              <span class="required">*</span>后续工作计划
            </label>
            <textarea class="form-input" v-model="formData.plan" placeholder="请输入"></textarea>
          </div>
          <div class="form-field-group">
            <label class="field-label">
              <span class="required">*</span>协办部门工作是否调整
            </label>
            <div class="checkbox-group">
              <el-radio-group v-model="formData.adjust">
                <el-radio value="no">否</el-radio>
                <el-radio value="yes">是，需要协办部门继续配合工作</el-radio>
              </el-radio-group>
              <!-- <label class="checkbox-item">
                <input type="radio" name="adjust" value="no" v-model="formData.adjust" />
                <span>否</span>
              </label> -->
              <!-- <label class="checkbox-item">
                <input type="radio" name="adjust" value="yes" v-model="formData.adjust" />
                <span>是，需要协办部门继续配合工作</span>
              </label> -->
            </div>
          </div>
        </div>
      </div>

      <!-- 第四个卡片 - 协办部门调整 -->
      <div class="form-card" v-if="formData.adjust === 'yes'">
        <div class="form-section">
          <div class="form-field-group">
            <label class="field-label">
              <span class="required">*</span>完成情况
            </label>
            <div class="checkbox-group">
              <el-radio-group v-model="formData.status4">
                <el-radio value="completed">已完成</el-radio>
                <el-radio value="in-progress">执行中</el-radio>
                <el-radio value="not-completed">未完成</el-radio>
              </el-radio-group>
              <!-- <label class="checkbox-item">
                <input type="radio" name="status4" value="completed" v-model="formData.status4" />
                <span>已完成</span>
              </label>
              <label class="checkbox-item">
                <input type="radio" name="status4" value="in-progress" v-model="formData.status4" />
                <span>执行中</span>
              </label>
              <label class="checkbox-item">
                <input type="radio" name="status4" value="not-completed" v-model="formData.status4" />
                <span>未完成</span>
              </label> -->
            </div>
          </div>
          <div class="form-field-group">
            <label class="field-label">
              <span class="required">*</span>未完成理由
            </label>
            <input type="text" class="form-input" v-model="formData.reason2" placeholder="请输入" />
          </div>
          <div class="form-field-group">
            <label class="field-label">
              <span class="required">*</span>后续工作计划
            </label>
            <textarea class="form-input" v-model="formData.plan2" placeholder="请输入"></textarea>
          </div>
          <div class="form-field-group">
            <label class="field-label">
              <span class="required">*</span>协办部门工作是否调整
            </label>
            <div class="checkbox-group">
              <el-radio-group v-model="formData.adjust2">
                <el-radio value="no">否</el-radio>
                <el-radio value="yes">是，需要协办部门继续配合工作</el-radio>
              </el-radio-group>
              <!-- <label class="checkbox-item">
                <input type="radio" name="adjust2" value="no" v-model="formData.adjust2" />
                <span>否</span>
              </label>
              <label class="checkbox-item">
                <input type="radio" name="adjust2" value="yes" v-model="formData.adjust2" />
                <span>是，需要协办部门继续配合工作</span>
              </label> -->
            </div>
          </div>
          <!-- 协办部门调整详情 -->
          <div class="coop-adjust-section" v-if="formData.adjust2 === 'yes'">
            <div class="coop-adjust-item">
              <div class="form-row">
                <div class="form-field-group">
                  <label class="field-label">
                    <span class="required">*</span>协办部门
                  </label>
                  <p class="field-value">信息中心</p>
                </div>
                <div class="form-field-group">
                  <label class="field-label">
                    <span class="required">*</span>调整后完成时间
                  </label>
                  <div class="date-input-wrapper">
                    <input type="date" class="form-input date-input" v-model="formData.adjustDate1" />
                    <ChevronDownIcon class="date-icon" />
                  </div>
                </div>
              </div>
              <div class="form-field-group">
                <label class="field-label">
                  <span class="required">*</span>调整后工作目标/计划
                </label>
                <textarea class="form-input" v-model="formData.adjustPlan1" placeholder="请输入工作目标"></textarea>
              </div>
            </div>
            <div class="coop-adjust-item">
              <div class="form-row">
                <div class="form-field-group">
                  <label class="field-label">
                    <span class="required">*</span>协办部门
                  </label>
                  <p class="field-value">信息中心</p>
                </div>
                <div class="form-field-group">
                  <label class="field-label">
                    <span class="required">*</span>调整后完成时间
                  </label>
                  <div class="date-input-wrapper">
                    <input type="date" class="form-input date-input" v-model="formData.adjustDate2" />
                    <ChevronDownIcon class="date-icon" />
                  </div>
                </div>
              </div>
              <div class="form-field-group">
                <label class="field-label">
                  <span class="required">*</span>调整后工作目标/计划
                </label>
                <textarea class="form-input" v-model="formData.adjustPlan2" placeholder="请输入工作目标"></textarea>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 第五个卡片 -->
      <div class="form-card">
        <div class="form-section">
          <div class="form-row">
            <div class="form-field-group">
              <label class="field-label">
                <span class="required">*</span>完成情况
              </label>
              <div class="checkbox-group">
                <el-radio-group v-model="formData.status5">
                  <el-radio value="completed">已完成</el-radio>
                  <el-radio value="in-progress">执行中</el-radio>
                  <el-radio value="not-completed">未完成</el-radio>
                </el-radio-group>
                <!-- <label class="checkbox-item">
                  <input type="radio" name="status5" value="completed" v-model="formData.status5" />
                  <span>已完成</span>
                </label> -->
                <!-- <label class="checkbox-item">
                  <input type="radio" name="status5" value="in-progress" v-model="formData.status5" />
                  <span>执行中</span>
                </label> -->
                <!-- <label class="checkbox-item">
                  <input type="radio" name="status5" value="not-completed" v-model="formData.status5" />
                  <span>未完成</span>
                </label> -->
              </div>
            </div>
            <div class="form-field-group">
              <label class="field-label">
                <span class="required">*</span>是否申请本年度院级大事记
              </label>
              <div class="checkbox-group">
                <el-radio-group v-model="formData.hospitalEvent2">
                  <el-radio value="yes">是</el-radio>
                  <el-radio value="no">否</el-radio>
                </el-radio-group>
                <!-- <label class="checkbox-item">
                  <input type="radio" name="hospitalEvent2" value="yes" v-model="formData.hospitalEvent2" />
                  <span>是</span>
                </label> -->
                <!-- <label class="checkbox-item">
                  <input type="radio" name="hospitalEvent2" value="no" v-model="formData.hospitalEvent2" />
                  <span>否</span>
                </label> -->
              </div>
            </div>
            <div class="form-field-group">
              <label class="field-label">
                <span class="required">*</span>是否列为本年度部门大事记
              </label>
              <div class="checkbox-group">
                <el-radio-group v-model="formData.deptEvent2">
                  <el-radio value="yes">是</el-radio>
                  <el-radio value="no">否</el-radio>
                </el-radio-group>
                <!-- <label class="checkbox-item">
                  <input type="radio" name="deptEvent2" value="yes" v-model="formData.deptEvent2" />
                  <span>是</span>
                </label>
                <label class="checkbox-item">
                  <input type="radio" name="deptEvent2" value="no" v-model="formData.deptEvent2" />
                  <span>否</span>
                </label> -->
              </div>
            </div>
          </div>
          <div class="form-field-group">
            <label class="field-label">
              <span class="required">*</span>完成情况及亮点工作
            </label>
            <p class="field-value-text">{{ formData.highlights2 || '内容内容内容内容...' }}</p>
          </div>
        </div>
      </div>

      <!-- 延期情况填报卡片 -->
      <div class="info-card">
        <div class="card-header">
          <div class="card-indicator"></div>
          <p class="card-title">延期情况填报</p>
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
              <p class="info-label">画原计划完成时间</p>
              <p class="info-value">2025-10-21</p>
            </div>
          </div>
          <div class="info-field-full">
            <p class="info-label">具体措施名称</p>
            <p class="info-value">一、改变工作作风，加强服务临床能力 二、发挥组织优势，培养一支能抓会干的党务干部队伍 三、发挥党工群团工作合力，多措并举发挥创造力，营造"阜外家"文化</p>
          </div>
          <div class="form-section">
            <div class="form-field-group">
              <label class="field-label">
                <span class="required">*</span>延期后计划完成时间（时间设定不得超过当年度12月31日）
              </label>
              <div class="date-input-wrapper">
                <input type="date" class="form-input date-input" v-model="formData.delayDate" />
                <ChevronDownIcon class="date-icon" />
              </div>
            </div>
            <div class="form-field-group">
              <label class="field-label">
                <span class="required">*</span>延期理由
              </label>
              <input type="text" class="form-input" v-model="formData.delayReason" placeholder="请输入" />
            </div>
            <div class="form-field-group">
              <label class="field-label">
                <span class="required">*</span>延期后工作计划
              </label>
              <textarea class="form-input" v-model="formData.delayPlan" placeholder="请输入"></textarea>
            </div>
            <div class="form-field-group">
              <label class="field-label">
                <span class="required">*</span>协办部门工作是否调整
              </label>
              <div class="checkbox-group">
                <el-radio-group v-model="formData.delayAdjust">
                  <el-radio value="no">否</el-radio>
                  <el-radio value="yes">是，调整协办部门工作目标及完成时间</el-radio>
                </el-radio-group>
                <!-- <label class="checkbox-item">
                  <input type="radio" name="delayAdjust" value="no" v-model="formData.delayAdjust" />
                  <span>否</span>
                </label> -->
                <!-- <label class="checkbox-item">
                  <input type="radio" name="delayAdjust" value="yes" v-model="formData.delayAdjust" />
                  <span>是，调整协办部门工作目标及完成时间</span>
                </label> -->
              </div>
            </div>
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
import ChevronDownIcon from '../components/icons/ChevronDownIcon.vue'
import DepartmentInfoCard from '../components/DepartmentInfoCard.vue'
import KeyTaskInfo from '../components/KeyTaskInfo.vue'

const formData = ref({
  status1: '',
  status2: 'completed',
  status3: 'not-completed',
  status4: 'not-completed',
  status5: 'completed',
  hospitalEvent: 'yes',
  deptEvent: 'yes',
  hospitalEvent2: 'yes',
  deptEvent2: 'yes',
  highlights: '',
  reason: '',
  plan: '',
  adjust: 'no',
  adjust2: 'yes',
  reason2: '',
  plan2: '',
  adjustDate1: '2025-10-21',
  adjustPlan1: '',
  adjustDate2: '2025-10-21',
  adjustPlan2: '',
  highlights2: '',
  delayDate: '2025-10-21',
  delayReason: '',
  delayPlan: '',
  delayAdjust: 'no'
})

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
