<template>
    <div class="department-info-card">
        <!-- 标题部分 -->
        <div class="card-header">
            <div class="section-indicator"></div>
            <h2 class="section-title">部门信息</h2>
        </div>
        <div class="header-divider"></div>

        <!-- 内容部分 -->
        <div class="card-content">
            <div class="info-row">
                <span class="info-label">填报部门</span>
                <span class="info-value">{{ departmentInfo.reportingDepartment }}</span>
            </div>
            <div class="info-row">
                <span class="info-label">填报时间</span>
                <span class="info-value">{{ departmentInfo.reportingTime }}</span>
            </div>
            <div class="info-row">
                <span class="info-label">填报人</span>
                <span class="info-value">{{ departmentInfo.reporter }}</span>
            </div>
            <div class="info-row">
                <span class="info-label">联系方式</span>
                <span class="info-value">{{ departmentInfo.contact }}</span>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
interface DepartmentInfo {
    reportingDepartment: string
    reportingTime: string
    reporter: string
    contact: string
}

interface Props {
    departmentInfo?: DepartmentInfo
}

const props = withDefaults(defineProps<Props>(), {
    departmentInfo: () => ({
        reportingDepartment: '信息中心',
        reportingTime: '2025-11-03',
        reporter: '张三三',
        contact: '010-54568789'
    })
})
</script>

<style scoped>
.department-info-card {
    background: #ffffff;
    border-radius: 8px;
    padding: 16px 24px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.card-header {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 16px;
}

.section-indicator {
    width: 4px;
    height: 16px;
    background: #2158d9;
    flex-shrink: 0;
}

.section-title {
    font-family: 'PingFang SC', sans-serif;
    font-weight: 600;
    font-size: 16px;
    line-height: 24px;
    color: rgba(0, 0, 0, 0.8);
    margin: 0;
}

.header-divider {
    height: 1px;
    background: #e6eaf1;
    margin-bottom: 16px;
}

.card-content {
    display: flex;
    /* flex-direction: column; */
    gap: 16px;
}

.info-row {
    display: flex;
    /* align-items: center; */
    justify-content: center;
    flex-direction: column;
    font-family: 'PingFang SC', sans-serif;
    font-size: 14px;
    line-height: 22px;
    flex: 1;
}

.info-label {
    color: rgba(0, 0, 0, 0.6);
    font-weight: 400;
    flex-shrink: 0;
}

.info-value {
    color: rgba(0, 0, 0, 0.8);
    font-weight: 400;
    /* text-align: right; */
    flex: 1;
    /* margin-left: 16px; */
}
</style>