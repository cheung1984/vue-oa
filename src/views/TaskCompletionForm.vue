<template>
    <div class="task-completion-form">
        <div class="form-container">
            <!-- 标题 -->
            <div class="form-header">
                <h1 class="form-title">年度重点工作任务完成情况表</h1>
            </div>

            <!-- 重点工作卡片 -->
            <div class="info-card">
                <div class="card-header">
                    <div class="card-indicator"></div>
                    <p class="card-title">重点工作</p>
                </div>
                <div class="card-body">
                    <div class="info-item">
                        <p class="info-label">重点工作</p>
                        <p class="info-value">
                            一、牢记公立医院政治属性，全方位筑牢高质量的医疗品质，有温度的医疗服务，以患者为中心，做人民满意的公立医院
                        </p>
                    </div>
                    <div class="info-item">
                        <p class="info-label">重点任务</p>
                        <p class="info-value">
                            重点任务一：抓牢医疗质量"第一生命线"，全面提升医疗内涵质效，巩固"领头羊"地位
                        </p>
                    </div>
                    <div class="info-item">
                        <p class="info-label">任务名称</p>
                        <p class="info-value">医疗综合质控能力再提升</p>
                    </div>
                </div>
            </div>

            <!-- 完成情况填报卡片 -->
            <div class="form-card">
                <div class="card-header">
                    <div class="card-indicator"></div>
                    <p class="card-title">完成情况填报</p>
                </div>

                <!-- 具体措施计划1 -->
                <div class="measure-plan">
                    <div class="measure-plan-header">
                        <p class="measure-plan-title">具体措施计划1</p>
                    </div>
                    <div v-show="measurePlanExpanded[1]" class="measure-plan-body">
                        <!-- 主办部门信息 -->
                        <div class="measure-form-section">
                            <div class="form-row">
                                <div class="form-field">
                                    <p class="field-label">主办部门</p>
                                    <p class="field-value">信息中心</p>
                                </div>
                                <div class="form-field">
                                    <p class="field-label">计划总体完成时间</p>
                                    <p class="field-value">2025-10-21（申请过延期）</p>
                                </div>
                                <div class="form-field">
                                    <p class="field-label">是否申请本年度院级大事记</p>
                                    <p class="field-value">是</p>
                                </div>
                                <div class="form-field">
                                    <p class="field-label">是否列为本年度部门大事记</p>
                                    <p class="field-value">否</p>
                                </div>
                            </div>
                            <div class="form-field-full">
                                <p class="field-label">具体措施名称</p>
                                <p class="field-value">
                                    一、改变工作作风，加强服务临床能力 二、发挥组织优势，培养一支能抓会干的党务干部队伍 三、发挥党工群团工作合力，多措并举发挥创造力，营造"阜外家"文化
                                </p>
                            </div>
                            <div class="form-field-full">
                                <p class="field-label">完成情况及亮点工作</p>
                                <p class="field-value">
                                    一、改变工作作风，加强服务临床能力 二、发挥组织优势，培养一支能抓会干的党务干部队伍
                                    三、发挥党工群团工作合力，多措并举发挥创造力，营造"阜外家"文化一、改变工作作风，加强服务临床能力 二、发挥组织优势，培养一支能抓会干的党务干部队伍
                                    三、发挥党工群团工作合力，多措并举发挥创造力，营造"阜外家"文化一、改变工作作风，加强服务临床能力 二、发挥组织优势，培养一支能抓会干的党务干部队伍
                                    三、发挥党工群团工作合力，多措并举发挥创造力，营造"阜外家"文化一、改变工作作风，加强服务临床能力 二、发挥组织优势，培养一支能抓会干的党务干部队伍
                                    三、发挥党工群团工作合力，多措并举发挥创造力，营造"阜外家"文化
                                </p>
                            </div>
                        </div>

                        <!-- 协办部门信息 -->
                        <div class="coop-departments-section" v-if="measurePlanExpanded[1]">
                            <div class="coop-departments-header">
                                <p class="coop-departments-title">该项具体措施共涉及2个协办部门</p>
                            </div>

                            <div v-show="coopDepartmentsExpanded[1]" class="coop-departments-content">
                                <!-- 协办部门1 -->
                                <div class="coop-department-card">
                                    <div class="form-row">
                                        <div class="form-field">
                                            <p class="field-label">协办部门</p>
                                            <p class="field-value">信息中心</p>
                                        </div>
                                        <div class="form-field">
                                            <p class="field-label">协办工作完成时间</p>
                                            <p class="field-value">2025-10-21</p>
                                        </div>
                                        <div class="form-field">
                                            <p class="field-label">是否列为本年度部门大事记</p>
                                            <p class="field-value">是</p>
                                        </div>
                                    </div>
                                    <div class="form-field-full">
                                        <p class="field-label">完成情况及亮点工作</p>
                                        <p class="field-value">
                                            一、改变工作作风，加强服务临床能力 二、发挥组织优势，培养一支能抓会干的党务干部队伍 三、发挥党工群团工作合力，多措并举发挥创造力，营造"阜外家"文化
                                        </p>
                                    </div>
                                </div>

                                <!-- 协办部门2 -->
                                <div class="coop-department-card">
                                    <div class="form-row">
                                        <div class="form-field">
                                            <p class="field-label">协办部门</p>
                                            <p class="field-value">信息中心</p>
                                        </div>
                                        <div class="form-field">
                                            <p class="field-label">协办工作完成时间</p>
                                            <p class="field-value">2025-10-21</p>
                                        </div>
                                        <div class="form-field">
                                            <p class="field-label">是否列为本年度部门大事记</p>
                                            <p class="field-value">是</p>
                                        </div>
                                    </div>
                                    <div class="form-field-full">
                                        <p class="field-label">完成情况及亮点工作</p>
                                        <p class="field-value">
                                            一、改变工作作风，加强服务临床能力 二、发挥组织优势，培养一支能抓会干的党务干部队伍 三、发挥党工群团工作合力，多措并举发挥创造力，营造"阜外家"文化
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- 协办部门展开/收起按钮 -->
                        <!-- <div class="toggle-button-wrapper">
                            <button class="toggle-button" @click="toggleCoopDepartments(1)">
                                {{ coopDepartmentsExpanded[1] ? '点击收起' : '点击展开' }}
                            </button>
                        </div> -->
                    </div>

                    <!-- 展开/收起按钮 -->
                    <!-- <div class="toggle-button-wrapper">
                        <button class="toggle-button" @click="toggleMeasurePlan(1)">
                            {{ measurePlanExpanded[1] ? '点击收起' : '点击展开' }}
                        </button>
                    </div> -->
                    <div class="toggle-button-wrapper">
                        <button class="toggle-button" @click="toggleCoopDepartments(1)">
                            {{ coopDepartmentsExpanded[1] ? '点击收起' : '点击展开' }}
                        </button>
                    </div>
                </div>

            </div>

            <!-- 底部按钮 -->
            <div class="form-footer">
                <button class="btn btn-cancel">关闭</button>
                <button class="btn btn-primary">导出</button>
                <button class="btn btn-primary">打印</button>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

// 具体措施计划展开状态
const measurePlanExpanded = ref<Record<number, boolean>>({
    1: true,
    2: true
})

// 协办部门展开状态
const coopDepartmentsExpanded = ref<Record<number, boolean>>({
    1: true
})

// 切换具体措施计划展开/收起
const toggleMeasurePlan = (planId: number) => {
    measurePlanExpanded.value[planId] = !measurePlanExpanded.value[planId]
}

// 切换协办部门展开/收起
const toggleCoopDepartments = (planId: number) => {
    coopDepartmentsExpanded.value[planId] = !coopDepartmentsExpanded.value[planId]
}
</script>

<style scoped>
.task-completion-form {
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
    padding-bottom: 20px;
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
    display: flex;
    flex-direction: column;
    gap: 16px;
    padding-bottom: 16px;
}

.form-card {
    display: flex;
    flex-direction: column;
    gap: 16px;
    padding-bottom: 16px;
}

/* 卡片头部 */
.card-header {
    border-bottom: 1px solid #e6eaf1;
    display: flex;
    gap: 12px;
    align-items: center;
    padding: 12px;
    border-radius: 12px 12px 0 0;
}

.card-indicator {
    background: #0071e1;
    width: 4px;
    height: 16px;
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
    padding: 0 20px;
}

.info-item {
    display: flex;
    flex-direction: column;
    gap: 4px;
    font-family: 'PingFang SC', sans-serif;
    font-weight: 400;
    font-size: 14px;
    line-height: 22px;
    width: 100%;
}

.info-label {
    color: rgba(0, 0, 0, 0.6);
    margin: 0;
}

.info-value {
    color: rgba(0, 0, 0, 0.8);
    margin: 0;
}

/* 具体措施计划 */
.measure-plan {
    border: 1px solid #d9dee7;
    border-radius: 8px;
    display: flex;
    flex-direction: column;
    /* width: 100%; */
    margin: 0 20px 16px;
    overflow: hidden;
}

.measure-plan:last-child {
    margin-bottom: 0;
}

.measure-plan-header {
    background: #eaeef6;
    height: 48px;
    display: flex;
    align-items: center;
    justify-content: flex-start;
    padding: 10px 16px;
    border-radius: 8px 8px 0 0;
}

.measure-plan-title {
    font-family: 'PingFang SC', sans-serif;
    font-weight: 600;
    font-size: 14px;
    line-height: 22px;
    color: rgba(0, 0, 0, 0.8);
    margin: 0;
}

.measure-plan-body {
    display: flex;
    flex-direction: column;
    gap: 16px;
    padding: 16px;
    overflow: hidden;
    transition: max-height 0.3s ease-out, opacity 0.3s ease-out, padding 0.3s ease-out;
    /* border-bottom: 1px solid #e6eaf1; */
}

/* 展开/收起按钮 */
.toggle-button-wrapper {
    display: flex;
    justify-content: center;
    align-items: center;
    background: white;
    padding-top: 16px;
}

.toggle-button {
    background: transparent;
    border: none;
    color: #000000;
    font-family: 'PingFang SC', sans-serif;
    font-weight: 400;
    font-size: 14px;
    line-height: 22px;
    cursor: pointer;
    padding: 0px 16px;
    border-radius: 4px;
    transition: all 0.2s ease;
    user-select: none;
    border-radius: 8px 8px 0 0;
    background: #D9DEE7;
    box-shadow: 0 -2px 4px 0 rgba(55, 99, 170, 0.06);
}

.toggle-button:hover {
    background: #f0f4f8;
    color: #1a4db8;
}

.toggle-button:active {
    background: #e6eaf1;
    transform: scale(0.98);
}

/* 表单区域 */
.measure-form-section {
    display: flex;
    flex-direction: column;
    gap: 16px;
    font-family: 'PingFang SC', sans-serif;
    font-weight: 400;
    font-size: 14px;
    line-height: 22px;
    width: 100%;
}

.form-row {
    display: flex;
    gap: 12px;
    width: 100%;
}

.form-field {
    flex: 1 0 0;
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 0;
}

.form-field-full {
    display: flex;
    flex-direction: column;
    gap: 4px;
    width: 100%;
}

.field-label {
    color: rgba(0, 0, 0, 0.6);
    margin: 0;
    white-space: pre-wrap;
}

.field-value {
    color: rgba(0, 0, 0, 0.8);
    margin: 0;
    white-space: pre-wrap;
}

/* 协办部门区域 */
.coop-departments-section {
    display: flex;
    flex-direction: column;
    gap: 16px;
}

.coop-departments-content {
    display: flex;
    flex-direction: column;
    gap: 16px;
    overflow: hidden;
    transition: max-height 0.3s ease-out, opacity 0.3s ease-out;
}

.coop-departments-header {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    padding: 8px 0;
}

/* 协办部门标题 */
.coop-departments-title {
    font-family: 'PingFang SC', sans-serif;
    font-weight: 600;
    font-size: 14px;
    line-height: 22px;
    color: black;
    margin: 0;
}

/* 协办部门卡片 */
.coop-department-card {
    background: #f4f7fb;
    border-radius: 8px;
    display: flex;
    flex-direction: column;
    gap: 16px;
    padding: 16px;
    font-family: 'PingFang SC', sans-serif;
    font-weight: 400;
    font-size: 14px;
    line-height: 22px;
    width: 100%;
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

/* 响应式 */
@media (max-width: 1440px) {
    .form-container {
        width: 100%;
    }
}
</style>