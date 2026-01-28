<template>
  <div class="work-task-management">
    <TaskToolbar @status-change="handleStatusChange" @search="handleSearch" @view-toggle="handleViewToggle"
      @urge="handleUrge" @export="handleExport" />
  </div>
  <div class="work-task-management">
    <div class="content-wrapper">
      <!-- 左侧：主办院级重点工作 -->
      <div class="column">
        <div class="column-header">
          <p class="title">主办院级重点工作(18/30)</p>
        </div>
        <div class="column-content">
          <!-- 可折叠的标题栏 -->
          <div class="collapsible-header" :class="{ 'expanded': leftExpanded }" @click="toggleLeft">
            <p class="header-text">
              一、牢记公立医院政治属性，全方位筑牢高质量的医疗品质，有温度的医疗服务，以患者为中心，人做…
            </p>
            <div class="chevron-wrapper">
              <ChevronDownIcon :rotated="leftExpanded" class="chevron-icon" />
            </div>
          </div>

          <!-- 展开的内容 -->
          <div v-show="leftExpanded" class="expanded-content">
            <!-- 重点任务一 -->
            <div class="key-task-card">
              <div class="task-card-header">
                <p class="task-card-title">
                  重点任务一：抓牢医疗质量"第一生命线"，全面提升医疗内涵质效，巩固"领头羊"地位
                </p>
              </div>
              <div class="task-card-body">
                <!-- 第一个任务名称组 -->
                <div class="task-name-group">
                  <div class="task-name-header">
                    <div class="task-name-tag task-name-tag-blue">
                      <p>任务名称</p>
                    </div>
                    <p class="task-name-text">
                      医疗综合质控能力再提升医疗综合质控能力再提升医疗综合质控能力再提升
                    </p>
                  </div>

                  <!-- 具体措施列表 -->
                  <div class="measures-list">
                    <div class="measure-item">
                      <div class="measure-row">
                        <div class="measure-left">
                          <div class="status-tag status-overdue">
                            <p>已超时</p>
                          </div>
                          <p class="measure-text">
                            合理规划储备护理人力，为西院区开业做好准备
                          </p>
                        </div>
                        <div class="measure-actions">
                          <HistoryIcon />
                          <EditIcon />
                        </div>
                      </div>
                    </div>

                    <div class="measure-item">
                      <div class="measure-row">
                        <div class="measure-left">
                          <div class="status-tag status-delayed">
                            <p>延期中</p>
                          </div>
                          <p class="measure-text">
                            合理规划储备护理人力，为西院区开业做好准备
                          </p>
                        </div>
                        <div class="measure-actions">
                          <EditIcon />
                        </div>
                      </div>
                    </div>

                    <div class="measure-item">
                      <div class="measure-row">
                        <div class="measure-left">
                          <div class="status-tag status-in-progress">
                            <p>执行中</p>
                          </div>
                          <p class="measure-text">
                            合理规划储备护理人力，为西院区开业做好准备合理规划储备护理人力，为西院区开业做好准备合理…
                          </p>
                        </div>
                        <div class="measure-actions">
                          <HistoryIcon />
                          <EditIcon />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- 第二个任务名称组 -->
                <div class="task-name-group">
                  <div class="task-name-header">
                    <div class="task-name-tag task-name-tag-blue">
                      <p>任务名称</p>
                    </div>
                    <p class="task-name-text">
                      医疗综合质控能力再提升医疗综合质控能力再提升医疗综合质控能力再提升
                    </p>
                  </div>

                  <!-- 具体措施列表 -->
                  <div class="measures-list">
                    <div class="measure-item">
                      <div class="measure-row">
                        <div class="measure-left">
                          <div class="status-tag status-completed">
                            <p>已完成</p>
                          </div>
                          <p class="measure-text">
                            合理规划储备护理人力，为西院区开业做好准备
                          </p>
                        </div>
                        <div class="measure-actions">
                          <BrowseIcon />
                        </div>
                      </div>
                    </div>

                    <div class="measure-item">
                      <div class="measure-row">
                        <div class="measure-left">
                          <div class="status-tag status-completed">
                            <p>已完成</p>
                          </div>
                          <p class="measure-text">
                            合理规划储备护理人力，为西院区开业做好准备
                          </p>
                        </div>
                        <div class="measure-actions">
                          <BrowseIcon />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- 重点任务二 -->
            <div class="key-task-card">
              <div class="task-card-header">
                <p class="task-card-title">
                  重点任务二：抓牢医疗质量"第一生命线"，全面提升医疗内涵质效，巩固"领头羊"地位
                </p>
              </div>
              <div class="task-card-body">
                <!-- 第一个任务名称组 -->
                <div class="task-name-group">
                  <div class="task-name-header">
                    <div class="task-name-tag task-name-tag-blue">
                      <p>任务名称</p>
                    </div>
                    <p class="task-name-text">
                      医疗综合质控能力再提升医疗综合质控能力再提升医疗综合质控能力再提升
                    </p>
                  </div>

                  <!-- 具体措施列表 -->
                  <div class="measures-list">
                    <div class="measure-item">
                      <div class="measure-row">
                        <div class="measure-left">
                          <div class="status-tag status-overdue">
                            <p>已超时</p>
                          </div>
                          <p class="measure-text">
                            合理规划储备护理人力，为西院区开业做好准备
                          </p>
                        </div>
                        <div class="measure-actions">
                          <HistoryIcon />
                          <EditIcon />
                        </div>
                      </div>
                    </div>

                    <div class="measure-item">
                      <div class="measure-row">
                        <div class="measure-left">
                          <div class="status-tag status-delayed">
                            <p>延期中</p>
                          </div>
                          <p class="measure-text">
                            合理规划储备护理人力，为西院区开业做好准备
                          </p>
                        </div>
                        <div class="measure-actions">
                          <EditIcon />
                        </div>
                      </div>
                    </div>

                    <div class="measure-item">
                      <div class="measure-row">
                        <div class="measure-left">
                          <div class="status-tag status-in-progress">
                            <p>执行中</p>
                          </div>
                          <p class="measure-text">
                            合理规划储备护理人力，为西院区开业做好准备合理规划储备护理人力，为西院区开业做好准备合理…
                          </p>
                        </div>
                        <div class="measure-actions">
                          <HistoryIcon />
                          <EditIcon />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- 第二个任务名称组 -->
                <div class="task-name-group">
                  <div class="task-name-header">
                    <div class="task-name-tag task-name-tag-blue">
                      <p>任务名称</p>
                    </div>
                    <p class="task-name-text">
                      医疗综合质控能力再提升医疗综合质控能力再提升医疗综合质控能力再提升
                    </p>
                  </div>

                  <!-- 具体措施列表 -->
                  <div class="measures-list">
                    <div class="measure-item">
                      <div class="measure-row">
                        <div class="measure-left">
                          <div class="status-tag status-completed">
                            <p>已完成</p>
                          </div>
                          <p class="measure-text">
                            合理规划储备护理人力，为西院区开业做好准备
                          </p>
                        </div>
                        <div class="measure-actions">
                          <BrowseIcon />
                        </div>
                      </div>
                    </div>

                    <div class="measure-item">
                      <div class="measure-row">
                        <div class="measure-left">
                          <div class="status-tag status-completed">
                            <p>已完成</p>
                          </div>
                          <p class="measure-text">
                            合理规划储备护理人力，为西院区开业做好准备
                          </p>
                        </div>
                        <div class="measure-actions">
                          <BrowseIcon />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 右侧：协办院级重点工作 -->
      <div class="column">
        <div class="column-header">
          <p class="title">协办院级重点工作(21/21)</p>
        </div>
        <div class="column-content">
          <!-- 可折叠的标题栏 -->
          <div class="collapsible-header collapsible-header-orange" :class="{ 'expanded': rightExpanded }"
            @click="toggleRight">
            <p class="header-text">
              一、牢记公立医院政治属性，全方位筑牢高质量的医疗品质，有温度的医疗服务，以患者为中心，做人
            </p>
            <div class="chevron-wrapper">
              <ChevronDownIcon :rotated="rightExpanded" class="chevron-icon" />
            </div>
          </div>

          <!-- 展开的内容 -->
          <div v-show="rightExpanded" class="expanded-content">
            <!-- 重点任务一 -->
            <div class="key-task-card">
              <div class="task-card-header">
                <p class="task-card-title">
                  重点任务一：抓牢医疗质量"第一生命线"，全面提升医疗内涵质效，巩固"领头羊"地位
                </p>
              </div>
              <div class="task-card-body">
                <!-- 第一个任务名称组 -->
                <div class="task-name-group">
                  <div class="task-name-header">
                    <div class="task-name-tag task-name-tag-orange">
                      <p>任务名称</p>
                    </div>
                    <p class="task-name-text">
                      医疗综合质控能力再提升医疗综合质控能力再提升医疗综合质控能力再提升
                    </p>
                  </div>

                  <!-- 具体措施列表 -->
                  <div class="measures-list">
                    <div class="measure-item">
                      <div class="measure-row">
                        <div class="measure-left">
                          <div class="status-tag status-overdue">
                            <p>已超时</p>
                          </div>
                          <p class="measure-text">
                            合理规划储备护理人力，为西院区开业做好准备
                          </p>
                        </div>
                        <div class="measure-actions">
                          <HistoryIcon />
                          <EditIcon />
                        </div>
                      </div>
                    </div>

                    <div class="measure-item">
                      <div class="measure-row">
                        <div class="measure-left">
                          <div class="status-tag status-delayed">
                            <p>延期中</p>
                          </div>
                          <p class="measure-text">
                            合理规划储备护理人力，为西院区开业做好准备
                          </p>
                        </div>
                        <div class="measure-actions">
                          <EditIcon />
                        </div>
                      </div>
                    </div>

                    <div class="measure-item">
                      <div class="measure-row">
                        <div class="measure-left">
                          <div class="status-tag status-in-progress">
                            <p>执行中</p>
                          </div>
                          <p class="measure-text">
                            合理规划储备护理人力，为西院区开业做好准备合理规划储备护理人力，为西院区开业做好准备合理…
                          </p>
                        </div>
                        <div class="measure-actions">
                          <HistoryIcon />
                          <EditIcon />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- 第二个任务名称组 -->
                <div class="task-name-group">
                  <div class="task-name-header">
                    <div class="task-name-tag task-name-tag-orange">
                      <p>任务名称</p>
                    </div>
                    <p class="task-name-text">
                      医疗综合质控能力再提升医疗综合质控能力再提升医疗综合质控能力再提升
                    </p>
                  </div>

                  <!-- 具体措施列表 -->
                  <div class="measures-list">
                    <div class="measure-item">
                      <div class="measure-row">
                        <div class="measure-left">
                          <div class="status-tag status-completed">
                            <p>已完成</p>
                          </div>
                          <p class="measure-text">
                            合理规划储备护理人力，为西院区开业做好准备
                          </p>
                        </div>
                        <div class="measure-actions">
                          <BrowseIcon />
                        </div>
                      </div>
                    </div>

                    <div class="measure-item">
                      <div class="measure-row">
                        <div class="measure-left">
                          <div class="status-tag status-completed">
                            <p>已完成</p>
                          </div>
                          <p class="measure-text">
                            合理规划储备护理人力，为西院区开业做好准备
                          </p>
                        </div>
                        <div class="measure-actions">
                          <BrowseIcon />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- 重点任务二 -->
            <div class="key-task-card">
              <div class="task-card-header">
                <p class="task-card-title">
                  重点任务二：抓牢医疗质量"第一生命线"，全面提升医疗内涵质效，巩固"领头羊"地位
                </p>
              </div>
              <div class="task-card-body">
                <!-- 第一个任务名称组 -->
                <div class="task-name-group">
                  <div class="task-name-header">
                    <div class="task-name-tag task-name-tag-orange">
                      <p>任务名称</p>
                    </div>
                    <p class="task-name-text">
                      医疗综合质控能力再提升医疗综合质控能力再提升医疗综合质控能力再提升
                    </p>
                  </div>

                  <!-- 具体措施列表 -->
                  <div class="measures-list">
                    <div class="measure-item">
                      <div class="measure-row">
                        <div class="measure-left">
                          <div class="status-tag status-overdue">
                            <p>已超时</p>
                          </div>
                          <el-tooltip content="合理规划储备护理人力，为西院区开业做好准备" placement="top" effect="dark">
                            <p class="measure-text">
                              合理规划储备护理人力，为西院区开业做好准备11
                            </p>
                          </el-tooltip>
                        </div>
                        <div class="measure-actions">
                          <HistoryIcon />
                          <EditIcon />
                        </div>
                      </div>
                    </div>

                    <div class="measure-item">
                      <div class="measure-row">
                        <div class="measure-left">
                          <div class="status-tag status-delayed">
                            <p>延期中</p>
                          </div>
                          <p class="measure-text">
                            合理规划储备护理人力，为西院区开业做好准备
                          </p>
                        </div>
                        <div class="measure-actions">
                          <EditIcon />
                        </div>
                      </div>
                    </div>

                    <div class="measure-item">
                      <div class="measure-row">
                        <div class="measure-left">
                          <div class="status-tag status-in-progress">
                            <p>执行中</p>
                          </div>
                          <p class="measure-text">
                            合理规划储备护理人力，为西院区开业做好准备合理规划储备护理人力，为西院区开业做好准备合理…
                          </p>
                        </div>
                        <div class="measure-actions">
                          <HistoryIcon />
                          <EditIcon />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- 第二个任务名称组 -->
                <div class="task-name-group">
                  <div class="task-name-header">
                    <div class="task-name-tag task-name-tag-orange">
                      <p>任务名称</p>
                    </div>
                    <p class="task-name-text">
                      医疗综合质控能力再提升医疗综合质控能力再提升医疗综合质控能力再提升
                    </p>
                  </div>

                  <!-- 具体措施列表 -->
                  <div class="measures-list">
                    <div class="measure-item">
                      <div class="measure-row">
                        <div class="measure-left">
                          <div class="status-tag status-completed">
                            <p>已完成</p>
                          </div>
                          <p class="measure-text">
                            合理规划储备护理人力，为西院区开业做好准备
                          </p>
                        </div>
                        <div class="measure-actions">
                          <BrowseIcon />
                        </div>
                      </div>
                    </div>

                    <div class="measure-item">
                      <div class="measure-row">
                        <div class="measure-left">
                          <div class="status-tag status-completed">
                            <p>已完成</p>
                          </div>
                          <p class="measure-text">
                            合理规划储备护理人力，为西院区开业做好准备
                          </p>
                        </div>
                        <div class="measure-actions">
                          <BrowseIcon />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import ChevronDownIcon from '../components/icons/ChevronDownIcon.vue'
import HistoryIcon from '../components/icons/HistoryIcon.vue'
import EditIcon from '../components/icons/EditIcon.vue'
import BrowseIcon from '../components/icons/BrowseIcon.vue'
import TaskToolbar from '../components/TaskToolbar.vue'
import router from '../router'

interface Work {
  id: number
  workName: string
  year: number
  status: number
  sort: number
  createTime: string
  expanded: boolean
  majorWorkRespVOS: MajorWorkRespVO[]
}

interface MajorWorkRespVO {
  id: number
  workId: number
  majorWorkName: string
  status: number
  createTime: string
  expanded: boolean
  taskRespVOS: TaskRespVO[]
}

interface TaskRespVO {
  id: number
  majorWordId: number
  taskName: string
  assistDepts: string
  assisDeptsId: number
  status: number
  sort: number
  createTime: string
  taskMainPlanRespVOS: TaskMainPlanRespVO[]
}

interface TaskMainPlanRespVO {
  id: number
  taskId: number
  deptId: number
  deptName: string
  userId: number
  processInstanceId: string
  phone: string
  fillTime: string
  planName: string
  proposedFinishTime: string
  specificPlan: string
  weitht: string
  needAssist: number
  assisDeptNum: number
  assisDepts: number
  status: number
  unfinishRemark: string
  applyCollegeEvent: string
  applyDeptEvent: string
  expiredFlag: number
  createTime: string
}

const workList = ref<Work[]>(
  [
    {
      id: 1,
      workName: '一、牢记公立医院政治属性，全方位筑牢高质量的医疗品质，有温度的医疗服务，以患者为中心，做人民做',
      year: 2025,
      status: 0,
      sort: 1,
      createTime: '',
      expanded: true,
      majorWorkRespVOS: [
        {
          id: 1,
          workId: 1,
          majorWorkName: '重点任务一：抓牢医疗质量"第一生命线"，全面提升医疗内涵质效，巩固"领头羊"地位',
          status: 0,
          createTime: '',
          expanded: true,
          taskRespVOS: [
            {
              id: 1,
              majorWordId: 1,
              taskName: '医疗综合质控能力再提升',
              assistDepts: '信息中心',
              assisDeptsId: 1,
              status: 0,
              sort: 1,
              createTime: '',
              taskMainPlanRespVOS: [
                {
                  id: 1,
                  taskId: 1,
                  deptId: 1,
                  deptName: '信息中心',
                  userId: 1,
                  processInstanceId: '',
                  phone: '13800138000',
                  fillTime: '2025-10-21',
                  planName: '医疗综合质控能力再提升',
                  proposedFinishTime: '2025-10-21',
                  specificPlan: '医疗综合质控能力再提升',
                  weitht: '',
                  needAssist: 0,
                  assisDeptNum: 0,
                  assisDepts: 1,
                  status: 6,
                  unfinishRemark: '',
                  applyCollegeEvent: '',
                  applyDeptEvent: '',
                  expiredFlag: 0,
                  createTime: '',
                }
              ]
            }
          ]
        }
      ]
    }
  ]
)

// 左侧展开/收起状态
const leftExpanded = ref(true)
// 右侧展开/收起状态
const rightExpanded = ref(true)

const toggleLeft = () => {
  leftExpanded.value = !leftExpanded.value
}

const toggleRight = () => {
  rightExpanded.value = !rightExpanded.value
}

const handleStatusChange = (value: string) => {
  console.log('完成状态改变:', value)
}

const handleSearch = (value: string) => {
  console.log('搜索:', value)
}

const handleViewToggle = () => {
  console.log('切换视图')
  router.push(`/task-management`)
}

const handleUrge = () => {
  console.log('一键催办')
}

const handleExport = () => {
  console.log('导出')
}

</script>

<style scoped>
.work-task-management {
  background: white;
  padding: 20px;
  border-radius: 12px;
  margin-top: 16px;
  /* min-height: 100vh; */
}

.content-wrapper {
  display: flex;
  gap: 20px;
  align-items: flex-start;
  justify-content: center;
  width: 100%;
}

.column {
  flex: 1 0 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
}

.column-header {
  width: 100%;
}

.column-header .title {
  font-family: 'PingFang SC', sans-serif;
  font-weight: 600;
  font-size: 18px;
  line-height: 26px;
  color: rgba(0, 0, 0, 0.8);
  margin: 0;
  white-space: pre-wrap;
}

.column-content {
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
}

/* 可折叠标题栏 */
.collapsible-header {
  background: #dfecff;
  display: flex;
  gap: 12px;
  align-items: center;
  padding: 8px 12px;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.2s;
}

.collapsible-header:hover {
  background: #d0e3ff;
}

.collapsible-header-orange {
  background: #ffecdf;
}

.collapsible-header-orange:hover {
  background: #ffe5d0;
}

.collapsible-header .header-text {
  flex: 1 0 0;
  font-family: 'PingFang SC', sans-serif;
  font-weight: 600;
  font-size: 16px;
  line-height: 24px;
  color: rgba(0, 0, 0, 0.8);
  margin: 0;
  white-space: pre-wrap;
  min-width: 0;
}

.chevron-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.chevron-icon {
  transition: transform 0.3s;
}

/* 展开的内容 */
.expanded-content {
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
}

/* 重点任务卡片 */
.key-task-card {
  border: 1px solid #d9dee7;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding-bottom: 12px;
  width: 100%;
}

.task-card-header {
  background: #f4f7fb;
  padding: 5px 12px;
  border-radius: 8px 8px 0 0;
  width: 100%;
}

.task-card-title {
  flex: 1 0 0;
  font-family: 'PingFang SC', sans-serif;
  font-weight: 600;
  font-size: 14px;
  line-height: 22px;
  color: rgba(0, 0, 0, 0.8);
  margin: 0;
  white-space: pre-wrap;
}

.task-card-body {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 0 12px;
  width: 100%;
}

/* 任务名称组 */
.task-name-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
}

.task-name-header {
  display: flex;
  gap: 8px;
  align-items: center;
  width: 100%;
}

.task-name-tag {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2px 8px;
  border-radius: 2px 8px 8px 2px;
  flex-shrink: 0;
}

.task-name-tag p {
  font-family: 'PingFang SC', sans-serif;
  font-weight: 400;
  font-size: 12px;
  line-height: 20px;
  margin: 0;
}

.task-name-tag-blue {
  background: linear-gradient(to right, #e1eeff, #c6d8ff);
}

.task-name-tag-blue p {
  color: #2158d9;
}

.task-name-tag-orange {
  background: linear-gradient(to right, #ffecdf, #ffe0ca);
}

.task-name-tag-orange p {
  color: #ff6700;
}

.task-name-text {
  font-family: 'PingFang SC', sans-serif;
  font-weight: 600;
  font-size: 14px;
  line-height: 22px;
  color: rgba(0, 0, 0, 0.8);
  margin: 0;
  flex-shrink: 0;
}

/* 具体措施列表 */
.measures-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
  padding-bottom: 12px;
  border-bottom: 1px dashed #d9dee7;
}

.measures-list:last-child {
  border-bottom: none;
}

.measure-item {
  width: 100%;
}

.measure-row {
  display: flex;
  gap: 24px;
  align-items: center;
  width: 100%;
}

.measure-left {
  flex: 1 0 0;
  display: flex;
  gap: 8px;
  align-items: center;
  min-width: 0;
}

.status-tag {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2px 8px;
  border: 0.5px solid;
  border-radius: 2px 4px 4px 2px;
  width: 64px;
  flex-shrink: 0;
}

.status-tag p {
  font-family: 'PingFang SC', sans-serif;
  font-weight: 400;
  font-size: 12px;
  line-height: 20px;
  margin: 0;
}

.status-overdue {
  border-color: #ff9500;
}

.status-overdue p {
  color: #ff8800;
}

.status-delayed {
  border-color: #ff8d87;
}

.status-delayed p {
  color: #f12516;
}

.status-in-progress {
  border-color: #91e7c9;
}

.status-in-progress p {
  color: #2ba471;
}

.status-completed {
  border-color: #c6cad0;
}

.status-completed p {
  color: rgba(0, 0, 0, 0.6);
}

.measure-text {
  font-family: 'PingFang SC', sans-serif;
  font-weight: 400;
  font-size: 14px;
  line-height: 22px;
  color: rgba(0, 0, 0, 0.8);
  margin: 0;
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.measure-actions {
  display: flex;
  gap: 16px;
  align-items: center;
  flex-shrink: 0;
  width: 48px;
  justify-content: flex-end;
}

.measure-actions svg {
  width: 16px;
  height: 16px;
  cursor: pointer;
  flex-shrink: 0;
}
</style>