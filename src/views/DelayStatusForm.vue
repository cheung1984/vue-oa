<template>
    <div class="delay-status-form">
        <div class="form-container">
            <!-- 标题 -->
            <div class="form-header">
                <h1 class="form-title">年度重点工作任务完成情况表</h1>
            </div>

            <!-- 部门信息卡片 -->
            <DepartmentInfoCard :department-info="{
                reportingDepartment: '信息中心',
                reportingTime: '2025-11-03',
                reporter: '张三三',
                contact: '010-54568789'
            }" />
            <!-- 重点工作卡片 -->
            <KeyTaskInfo />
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
                            <p class="info-label">原计划完成时间</p>
                            <p class="info-value">2025-10-21</p>
                        </div>
                    </div>
                    <div class="info-field-full">
                        <p class="info-label">具体措施名称</p>
                        <p class="info-value">一、改变工作作风，加强服务临床能力 二、发挥组织优势，培养一支能抓会干的党务干部队伍
                            三、发挥党工群团工作合力，多措并举发挥创造力，营造"阜外家"文化</p>
                    </div>
                    <div class="form-section">
                        <div class="form-field-group">
                            <label class="field-label">
                                <span class="required">*</span>延期后计划完成时间（时间设定不得超过当年度12月31日）
                            </label>
                            <div class="date-input-wrapper">
                                <el-date-picker v-model="formData.delayDate" type="date" placeholder="请选择日期"
                                    :disabled-date="disabledDate" format="YYYY-MM-DD" value-format="YYYY-MM-DD" />
                            </div>
                        </div>
                        <div class="form-field-group">
                            <label class="field-label">
                                <span class="required">*</span>延期理由
                            </label>
                            <input type="text" class="form-input" v-model="formData.delayReason" placeholder="请输入"
                                minlength="200" maxlength="5000" />
                        </div>
                        <div class="form-field-group">
                            <label class="field-label">
                                <span class="required">*</span>延期后工作计划
                            </label>
                            <textarea class="form-input" v-model="formData.delayPlan" placeholder="请输入"></textarea>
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
import DepartmentInfoCard from '../components/DepartmentInfoCard.vue'
import KeyTaskInfo from '../components/KeyTaskInfo.vue'

const formData = ref({
    delayDate: '',
    delayReason: '',
    delayPlan: '',
})

const currentYear = new Date().getFullYear()

const disabledDate = (time: Date) => {
    return time.getFullYear() !== currentYear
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
.delay-status-form {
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

.date-input-wrapper {
    position: relative;
    display: flex;
    align-items: center;
    width: 200px;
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
    border-radius: 12px;
    width: 1400px;
    max-width: 100%;
    margin: 0 auto;
    box-shadow: 0px 4px 4px 0px rgba(55, 99, 170, 0.06);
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
</style>