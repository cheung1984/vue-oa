<template>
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
</template>

<script lang="ts">

</script>

<style scoped>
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
</style>