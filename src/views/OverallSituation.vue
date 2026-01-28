<template>
    <div class="overall-situation-container">
        <VerticalMenu :items="menuItems" default-active="department" @change="handleMenuChange" />

        <div class="overall-situation" v-if="activeMenu === 'department'">
            <!-- 顶部导航栏 -->
            <div class="top-navbar">
                <div class="nav-tabs">
                    <div v-for="tab in tabs" :key="tab.id" class="nav-tab" :class="{ active: activeTab === tab.id }"
                        @click="switchTab(tab.id)">
                        {{ tab.label }}
                    </div>
                </div>
                <button class="export-btn" @click="handleExport">导出</button>
            </div>

            <!-- 摘要统计区域 -->
            <div class="summary-section">
                <div class="section-header">
                    <div class="section-indicator"></div>
                    <h2 class="section-title">总体情况</h2>
                </div>
                <div class="summary-content">
                    <div class="summary-item">
                        <span class="summary-label">分管部门:</span>
                        <span class="summary-value">5</span>
                    </div>
                    <div class="summary-item">
                        <span class="summary-label">主办重点任务:</span>
                        <span class="summary-value">28</span>
                    </div>
                </div>

                <!-- 数据表格 -->
                <div class="table-section">
                    <el-table :data="tableData" :span-method="objectSpanMethod" border 
                        :header-cell-style="{ background: '#f4f7fb', color: 'rgba(0, 0, 0, 0.8)', fontWeight: 600 }"
                        :cell-style="{ padding: '12px 16px', fontSize: '14px', lineHeight: '22px' }">
                        <el-table-column prop="keyWork" label="重点工作" width="300" />
                        <el-table-column prop="keyTask" label="重点任务" width="200" />
                        <el-table-column prop="taskName" label="任务名称" width="200" />
                        <el-table-column prop="department" label="主办部门" width="200" />
                        <el-table-column prop="department" label="填报计划" width="200" />
                        <el-table-column prop="department" label="完成情况" width="200" />
                        <el-table-column prop="department" label="协办部门" width="200" />
                        <el-table-column prop="department" label="填报计划" width="200" />
                        <el-table-column prop="department" label="完成情况" width="200" />
                    </el-table>
                </div>
            </div>


        </div>
    </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import VerticalMenu from '../components/VerticalMenu.vue'

interface Tab {
    id: string
    label: string
}

interface TableRow {
    keyWork: string
    keyTask: string
    taskName: string
    department: string
    id: number
}

const activeTab = ref('overall')

const activeMenu = ref('department')

const menuItems = [
    { id: 'department', label: '部门工作' },
    { id: 'mid-year', label: '年中打分' },
    { id: 'year-end', label: '年底打分' }
]

const handleMenuChange = (id) => {
    console.log('选中项:', id)
    activeMenu.value = id
}

const tabs: Tab[] = [
    { id: 'overall', label: '总体情况' },
    { id: 'office', label: '综合办公室' },
    { id: 'hr', label: '人力资源处' },
    { id: 'audit', label: '审计处' },
    { id: 'info', label: '信息中心' },
    { id: 'health', label: '干部保健室' }
]

// 表格数据 - 总共9行
const tableData = ref<TableRow[]>([
    // 前3行：重点工作列为空，重点任务合并
    {
        keyWork: '',
        keyTask: '内容内容内容内容内容内容',
        taskName: '发放部门审批',
        department: '发放部门审批',
        id: 1
    },
    {
        keyWork: '',
        keyTask: '',
        taskName: '发放部门审批',
        department: '发放部门审批',
        id: 2
    },
    {
        keyWork: '',
        keyTask: '',
        taskName: '发放部门审批',
        department: '发放部门审批',
        id: 3
    },
    // 第4-6行：重点工作合并（6行），重点任务合并（3行）
    {
        keyWork: '一、牢记公立医院政治属性，全方位筑牢高质量的医疗品质，有温度的医疗服务，以患者为中心，做人民满意的公立医院',
        keyTask: '内容内容内容内容内容内容',
        taskName: '发放部门审批',
        department: '发放部门审批',
        id: 4
    },
    {
        keyWork: '',
        keyTask: '',
        taskName: '发放部门审批',
        department: '发放部门审批',
        id: 5
    },
    {
        keyWork: '',
        keyTask: '',
        taskName: '发放部门审批',
        department: '发放部门审批',
        id: 6
    },
    // 第7-9行：重点工作继续合并，重点任务合并（3行）
    {
        keyWork: '',
        keyTask: '内容内容内容内容内容内容',
        taskName: '发放部门审批',
        department: '发放部门审批',
        id: 7
    },
    {
        keyWork: '',
        keyTask: '',
        taskName: '发放部门审批',
        department: '发放部门审批',
        id: 8
    },
    {
        keyWork: '',
        keyTask: '',
        taskName: '发放部门审批',
        department: '发放部门审批',
        id: 9
    }
])

// 合并单元格方法
const objectSpanMethod = ({ rowIndex, columnIndex }: any) => {
    // 重点工作列（第0列）
    if (columnIndex === 0) {
        // 第4行开始，合并6行（rowIndex 3-8）
        if (rowIndex === 3) {
            return {
                rowspan: 6,
                colspan: 1
            }
        }
        // 其他行不显示
        if (rowIndex > 3 && rowIndex < 9) {
            return {
                rowspan: 0,
                colspan: 0
            }
        }
    }

    // 重点任务列（第1列）
    if (columnIndex === 1) {
        // 第1行，合并3行（rowIndex 0-2）
        if (rowIndex === 0) {
            return {
                rowspan: 3,
                colspan: 1
            }
        }
        // 第2-3行不显示
        if (rowIndex === 1 || rowIndex === 2) {
            return {
                rowspan: 0,
                colspan: 0
            }
        }
        // 第4行，合并3行（rowIndex 3-5）
        if (rowIndex === 3) {
            return {
                rowspan: 3,
                colspan: 1
            }
        }
        // 第5-6行不显示
        if (rowIndex === 4 || rowIndex === 5) {
            return {
                rowspan: 0,
                colspan: 0
            }
        }
        // 第7行，合并3行（rowIndex 6-8）
        if (rowIndex === 6) {
            return {
                rowspan: 3,
                colspan: 1
            }
        }
        // 第8-9行不显示
        if (rowIndex === 7 || rowIndex === 8) {
            return {
                rowspan: 0,
                colspan: 0
            }
        }
    }
}

const switchTab = (tabId: string) => {
    activeTab.value = tabId
    // 这里可以添加切换标签时的数据加载逻辑
}

const handleExport = () => {
    console.log('导出')
    // 添加导出逻辑
}
</script>

<style scoped>
.overall-situation-container {
    display: flex;
    align-items: flex-start;
    width: 100%;
}

.overall-situation {
    width: 80%;
    flex: 1;
    min-height: 100vh;
    background: #f5f7fa;
    display: flex;
    flex-direction: column;
}

/* 顶部导航栏 */
.top-navbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    /* background: #ffffff; */
    padding: 0 16px;
    /* height: 56px; */
}

.nav-tabs {
    display: flex;
    align-items: center;
    gap: 8;
    flex: 1;
}

.nav-tab {
    padding: 5px 16px;
    display: flex;
    align-items: center;
    font-family: 'PingFang SC', sans-serif;
    font-weight: 400;
    font-size: 14px;
    line-height: 22px;
    color: rgba(0, 0, 0, 0.6);
    cursor: pointer;
    transition: all 0.2s;
    border-bottom: 2px solid transparent;
    background: #DEE4F0;
    border-radius: 2px 8px;
    margin-right: 8px;
}

.nav-tab:hover {
    color: rgba(0, 0, 0, 0.6);
    background: #DEE4F0;
}

.nav-tab.active {
    color: #ffffff;
    background: #2158d9;
    border-bottom-color: #2158d9;
    font-weight: 600;
}

.export-btn {
    height: 32px;
    padding: 6px 16px;
    border: none;
    border-radius: 4px;
    background: #2158d9;
    color: white;
    font-family: 'PingFang SC', sans-serif;
    font-weight: 500;
    font-size: 14px;
    line-height: 22px;
    cursor: pointer;
    transition: all 0.2s;
}

.export-btn:hover {
    background: #1a4db8;
    transform: translateY(-1px);
}

.export-btn:active {
    transform: translateY(0);
}

/* 摘要统计区域 */
.summary-section {
    background: white;
    padding: 16px 24px;
    margin: 16px;
    border-radius: 12px;
}

.section-header {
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

.summary-content {
    display: flex;
    flex-wrap: wrap;
    gap: 24px;
    align-items: center;
}

.summary-item {
    display: flex;
    align-items: center;
    gap: 8px;
    font-family: 'PingFang SC', sans-serif;
    font-weight: 400;
    font-size: 14px;
    line-height: 22px;
}

.summary-label {
    color: rgba(0, 0, 0, 0.6);
}

.summary-value {
    color: rgba(0, 0, 0, 0.8);
    font-weight: 500;
}

.summary-percent {
    color: rgba(0, 0, 0, 0.6);
    font-size: 12px;
}

/* 表格区域 */
.table-section {
    flex: 1;
    margin: 16px 0 0;
    background: white;
    border-radius: 8px;
    overflow: hidden;
    padding: 0;
}

/* Element Plus 表格样式覆盖 */
:deep(.el-table) {
    font-family: 'PingFang SC', sans-serif;
    border-radius: 8px;
    overflow: hidden;
}

:deep(.el-table th.el-table__cell) {
    background: #f4f7fb !important;
    color: rgba(0, 0, 0, 0.8);
    font-weight: 600;
    font-size: 14px;
    line-height: 22px;
    height: 48px;
    text-align: center;
    border-bottom: 1px solid #e6eaf1;
    border-right: 0;
}

:deep(.el-table td.el-table__cell) {
    color: rgba(0, 0, 0, 0.8);
    font-weight: 400;
    font-size: 14px;
    line-height: 22px;
    border-bottom: 1px solid #e6eaf1;
    vertical-align: top;
}

:deep(.el-table tbody tr:hover > td) {
    background: #fafbfc !important;
}

:deep(.el-table--border) {
    border: 1px solid #e6eaf1;
}

:deep(.el-table--border::after) {
    background-color: #e6eaf1;
}

:deep(.el-table--border::before) {
    background-color: #e6eaf1;
}

.edit-link {
    color: #2158d9;
    text-decoration: none;
    cursor: pointer;
    transition: color 0.2s;
}

.edit-link:hover {
    color: #1a4db8;
    text-decoration: underline;
}

.edit-link:active {
    color: #153d9e;
}

/* 响应式 */
@media (max-width: 768px) {
    .top-navbar {
        flex-direction: column;
        height: auto;
        padding: 12px;
    }

    .nav-tabs {
        flex-wrap: wrap;
        width: 100%;
    }

    .nav-tab {
        flex: 1;
        min-width: 100px;
        justify-content: center;
    }

    .export-btn {
        width: 100%;
        margin-top: 12px;
    }

    .summary-content {
        flex-direction: column;
        align-items: flex-start;
    }

    .table-container {
        overflow-x: scroll;
    }
}
</style>
