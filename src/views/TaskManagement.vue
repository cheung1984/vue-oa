<template>
  <div class="task-management">
    <FilterToolbar @status-change="handleStatusChange" @work-category-change="handleWorkCategoryChange"
      @view-toggle="handleViewToggle" />
  </div>
  <div class="task-management">
    <!-- 顶部操作栏 -->
    <div class="top-bar">
      <div class="expand-all" @click="toggleAll">
        <ExpandIcon />
        <span>全部展开</span>
      </div>
      <div class="table-header">
        <div class="header-cell">拟完成时间</div>
        <div class="header-cell">工作类别</div>
        <div class="header-cell">
          <span>完成状态</span>
          <FilterSortIcon />
        </div>
        <div class="header-cell">操作</div>
      </div>
    </div>

    <!-- 任务列表 -->
    <div class="task-list">
      <div v-for="work in workList1" :key="work.id" class="work-item">
        <!-- 重点工作 -->
        <div class="work-header" @click="toggleWork(work.id)">
          <div class="tag tag-key-work">
            <span>重点工作</span>
            <ChevronDownIcon :rotated="!work.expanded" color="#ff4800" />
          </div>
          <div class="work-title">{{ work.workName }}</div>
        </div>

        <!-- 重点任务列表 -->
        <div v-show="work.expanded" class="work-content">
          <div v-for="task in work.majorWorkRespVOS" :key="task.id" class="task-item">
            <!-- 重点任务 -->
            <div class="task-header" @click="toggleTask(task.id)">
              <div class="tag tag-key-task">
                <span>重点任务</span>
                <ChevronDownIcon :rotated="!task.expanded" color="#e39400" />
              </div>
              <div class="task-title">{{ task.majorWorkName }}</div>
            </div>

            <!-- 任务名称和具体措施 -->
            <div v-show="task.expanded" class="task-content">
              <div v-for="taskName in task.taskRespVOS" :key="taskName.id" class="task-name-item">
                <!-- 任务名称 -->
                <div class="task-name-header">
                  <div class="tag tag-task-name">
                    <span>任务名称</span>
                  </div>
                  <div class="task-name-title">{{ taskName.taskName }}</div>
                </div>

                <!-- 具体措施列表 -->
                <div class="measures-list">
                  <div v-for="measure in taskName.taskMainPlanRespVOS" :key="measure.id" class="measure-item">
                    <div class="measure-header">
                      <div class="tag tag-measure">
                        <span>具体措施</span>
                      </div>
                      <div class="measure-content">
                        <el-tooltip :content="measure.planName" placement="top-start" effect="dark">
                          <div class="measure-text">{{ measure.planName }}</div>
                        </el-tooltip>
                        <div class="measure-data">
                          <div class="data-cell">{{ measure.proposedFinishTime }}</div>
                          <div class="data-cell">主办部门</div>
                          <div class="data-cell">
                            <div class="status-badge" :class="getStatusClass(measure.status)">
                              {{ getStatusText(measure.status) }}
                            </div>
                          </div>
                          <div class="data-cell actions-cell">
                            <!-- <IconButton v-if="measure.actions.includes('history')" icon="history"
                              @click="handleHistory(measure.id)" />
                            <IconButton v-if="measure.actions.includes('edit')" icon="edit"
                              @click="handleEdit(measure.id)" />
                            <IconButton v-if="measure.actions.includes('browse')" icon="browse"
                              @click="handleBrowse(measure.id)" /> -->
                            <IconButton icon="history" @click="handleHistory(measure.id)" />
                            <IconButton icon="edit" @click="handleEdit(measure.id)" />
                            <IconButton icon="browse" @click="handleBrowse(measure.id)" v-if="measure.status === 4" />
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
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import ChevronDownIcon from '../components/icons/ChevronDownIcon.vue'
import FilterSortIcon from '../components/icons/FilterSortIcon.vue'
import IconButton from '../components/IconButton.vue'
import ExpandIcon from '../components/icons/ExpandIcon.vue'
import FilterToolbar from '../components/FilterToolbar.vue'
import router from '../router'

// interface Measure {
//   id: number
//   description: string
//   completionTime: string
//   workCategory: string
//   status: 'delayed' | 'completed' | 'pending' | 'overdue'
//   actions: ('history' | 'edit' | 'browse')[]
// }

// interface TaskName {
//   id: number
//   name: string
//   measures: Measure[]
// }

// interface Task {
//   id: number
//   title: string
//   expanded: boolean
//   taskNames: TaskName[]
// }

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

const workList1 = ref<Work[]>(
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
    },
  ]
)

// 示例数据
// const workList = ref<Work[]>([
//   {
//     id: 1,
//     title: '一、牢记公立医院政治属性，全方位筑牢高质量的医疗品质，有温度的医疗服务，以患者为中心，做人民做',
//     expanded: true,
//     tasks: [
//       {
//         id: 1,
//         title: '重点任务一：抓牢医疗质量"第一生命线"，全面提升医疗内涵质效，巩固"领头羊"地位',
//         expanded: true,
//         taskNames: [
//           {
//             id: 1,
//             name: '医疗综合质控能力再提升',
//             measures: [
//               {
//                 id: 1,
//                 description: '医疗综合质控能力再提升',
//                 completionTime: '2025-10-21',
//                 workCategory: '协办部门',
//                 status: 'delayed',
//                 actions: ['edit', 'browse']
//               },
//               {
//                 id: 2,
//                 description: '医疗综合质控能力再提升',
//                 completionTime: '2025-10-21',
//                 workCategory: '协办部门',
//                 status: 'completed',
//                 actions: ['browse']
//               }
//             ]
//           }
//         ]
//       },
//       {
//         id: 2,
//         title: '重点任务二：抓牢医疗质量"第一生命线"，全面提升医疗内涵质效，巩固"领头羊"地位',
//         expanded: true,
//         taskNames: [
//           {
//             id: 2,
//             name: '医疗综合质控能力再提升',
//             measures: [
//               {
//                 id: 3,
//                 description: '医疗综合质控能力再提升',
//                 completionTime: '2025-10-21',
//                 workCategory: '协办部门',
//                 status: 'delayed',
//                 actions: ['edit', 'browse']
//               },
//               {
//                 id: 4,
//                 description: '医疗综合质控能力再提升',
//                 completionTime: '2025-10-21',
//                 workCategory: '协办部门',
//                 status: 'completed',
//                 actions: ['browse']
//               }
//             ]
//           },
//           {
//             id: 3,
//             name: '医疗综合质控能力再提升',
//             measures: [
//               {
//                 id: 5,
//                 description: '医疗综合质控能力再提升',
//                 completionTime: '2025-10-21',
//                 workCategory: '协办部门',
//                 status: 'delayed',
//                 actions: ['edit', 'browse']
//               },
//               {
//                 id: 6,
//                 description: '医疗综合质控能力再提升',
//                 completionTime: '2025-10-21',
//                 workCategory: '协办部门',
//                 status: 'completed',
//                 actions: ['browse']
//               },
//               {
//                 id: 7,
//                 description: '医疗综合质控能力再提升',
//                 completionTime: '2025-10-21',
//                 workCategory: '协办部门',
//                 status: 'pending',
//                 actions: ['history', 'edit']
//               },
//               {
//                 id: 8,
//                 description: '医疗综合质控能力再提升',
//                 completionTime: '2025-10-21',
//                 workCategory: '协办部门',
//                 status: 'overdue',
//                 actions: ['history', 'edit']
//               }
//             ]
//           }
//         ]
//       }
//     ]
//   }
// ])

const allExpanded = computed(() => {
  return workList1.value.every(work => work.expanded)
})

const toggleAll = () => {
  const shouldExpand = !allExpanded.value
  workList1.value.forEach(work => {
    work.expanded = shouldExpand
    work.majorWorkRespVOS.forEach(task => {
      task.expanded = shouldExpand
    })
  })
}

const toggleWork = (workId: number) => {
  const work = workList1.value.find(w => w.id === workId)
  if (work) {
    work.expanded = !work.expanded
  }
}

const toggleTask = (taskId: number) => {
  workList1.value.forEach(work => {
    const task = work.majorWorkRespVOS.find(t => t.id === taskId)
    if (task) {
      task.expanded = !task.expanded
    }
  })
}

const getStatusClass = (status: number) => {
  const statusMap: Record<number, string> = {
    0: '',
    1: 'status-pending',
    2: 'status-completed',
    3: '',
    4: '',
    5: 'status-delayed',
    6: 'status-overdue'
  }
  return statusMap[status] || ''
}

const getStatusText = (status: number) => {
  const statusMap: Record<number, string> = {
    0: '全部',
    1: '待填写',
    2: '执行中',
    3: '未完成',
    4: '已完成',
    5: '延期中',
    6: '已超时'
  }
  return statusMap[status] || status
}

const handleHistory = (id: number) => {
  console.log('History:', id)
  router.push(`/delay-status-form`)
}

const handleEdit = (id: number) => {
  console.log('Edit:', id)
  router.push(`/task-status-form`)
}

const handleBrowse = (id: number) => {
  console.log('Browse:', id)
  router.push(`/task-completion-form`)
}

const handleStatusChange = (value: string) => {
  console.log('完成状态改变:', value)
}

const handleWorkCategoryChange = (value: string) => {
  console.log('工作类别改变:', value)
}

const handleViewToggle = () => {
  console.log('切换卡片视图')
  router.push(`/work-task-management`)
}
</script>

<style scoped>
.task-management {
  background: white;
  padding: 20px;
  border-radius: 12px;
  margin-top: 16px;
  /* min-height: 100vh; */
}

.top-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
}

.expand-all {
  display: flex;
  align-items: center;
  gap: 4px;
  cursor: pointer;
  font-family: 'PingFang SC', sans-serif;
  font-size: 14px;
  line-height: 22px;
  color: rgba(0, 0, 0, 0.8);
}

.expand-all svg {
  transition: transform 0.3s;
}

.expand-all svg.rotated {
  transform: rotate(180deg);
}

.table-header {
  display: flex;
  gap: 12px;
  align-items: center;
}

.header-cell {
  width: 100px;
  text-align: center;
  font-family: 'PingFang SC', sans-serif;
  font-size: 14px;
  line-height: 22px;
  color: rgba(0, 0, 0, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
}

.task-list {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.work-item {
  position: relative;
}

.work-header {
  display: flex;
  gap: 12px;
  align-items: center;
  padding: 12px 0;
  cursor: pointer;
  position: relative;
}

.work-content {
  position: relative;
  padding-left: 92px;
}

/* 从重点工作标签右侧延伸到重点任务的垂直连接线 */
.work-content::before {
  content: '';
  position: absolute;
  left: 3.4%;
  top: -20px;
  bottom: 0;
  width: 1px;
  background: #e6eaf1;
  z-index: 0;
}

.work-item:not(:last-child) .work-content::after {
  content: '';
  position: absolute;
  left: 46px;
  bottom: -24px;
  height: 24px;
  width: 1px;
  background: #e6eaf1;
  z-index: 0;
}

.tag {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 2px 8px;
  border-radius: 2px 8px;
  font-family: 'PingFang SC', sans-serif;
  font-size: 12px;
  line-height: 20px;
  white-space: nowrap;
  flex-shrink: 0;
  position: relative;
}

/* 所有标签右侧的水平连接线（8px） */
.tag::after {
  content: '';
  position: absolute;
  left: 100%;
  top: 50%;
  width: 8px;
  height: 1px;
  background: #e6eaf1;
  z-index: 0;
  transform: translateY(-50%);
  display: none;
}

.tag-key-work {
  background: linear-gradient(to right, #ffeae4, #fbcabb);
  color: #ff4800;
}

.tag-key-task {
  background: linear-gradient(to right, #fff3da, #ffdea0);
  color: #e39400;
}

.tag-task-name {
  background: linear-gradient(to right, #e1eeff, #c6d8ff);
  color: #2158d9;
}

.tag-measure {
  border: 1px solid #2664f7;
  color: #2158d9;
  background: transparent;
}

.work-title,
.task-title,
.task-name-title {
  font-family: 'PingFang SC', sans-serif;
  font-weight: 600;
  font-size: 16px;
  line-height: 24px;
  color: rgba(0, 0, 0, 0.8);
  border-bottom: 1px solid #e6eaf1;
  padding: 12px 0;
  flex: 1;
}

.task-title {
  font-size: 14px;
  line-height: 22px;
}

.task-item {
  position: relative;
  margin-bottom: 0;
}

.task-header {
  display: flex;
  gap: 12px;
  align-items: center;
  padding: 12px 0;
  cursor: pointer;
  position: relative;
}

/* 重点任务的横向连接线：从竖向连接线位置延伸到标签左侧 */
.task-header::before {
  content: '';
  position: absolute;
  left: -50px;
  top: 50%;
  width: 50px;
  height: 1px;
  background: #e6eaf1;
  z-index: 0;
  transform: translateY(-50%);
}

.task-content {
  position: relative;
  padding-left: 92px;
}

/* 从重点任务标签右侧延伸到任务名称的垂直连接线 */
.task-content::before {
  content: '';
  position: absolute;
  left: 3.5%;
  top: -20px;
  bottom: 0;
  width: 1px;
  background: #e6eaf1;
  z-index: 0;
}

.task-item:not(:last-child)::after {
  content: '';
  position: absolute;
  left: 46px;
  top: calc(100% - 12px);
  bottom: -24px;
  width: 1px;
  background: #e6eaf1;
  z-index: 0;
  display: none;
}


.task-name-header {
  display: flex;
  gap: 8px;
  align-items: center;
  position: relative;
}

/* 任务名称的横向连接线：从竖向连接线位置延伸到标签左侧 */
.task-name-header::before {
  content: '';
  position: absolute;
  left: -50px;
  top: 50%;
  width: 50px;
  height: 1px;
  background: #e6eaf1;
  z-index: 0;
  transform: translateY(-50%);
}

.task-name-title {
  font-size: 14px;
  line-height: 22px;
  padding: 12px 0;
  border-bottom: 1px solid #e6eaf1;
}

.task-name-item {
  position: relative;
}

.measures-list {
  padding-left: 72px;
  position: relative;
}

/* 从任务名称标签右侧延伸到具体措施的垂直连接线 */
.measures-list::before {
  content: '';
  position: absolute;
  left: 3.5%;
  top: -20px;
  bottom: 24px;
  width: 1px;
  background: #e6eaf1;
  z-index: 0;
}

/* 具体措施之间的垂直连接线 */
.measure-item:not(:last-child)::after {
  content: '';
  position: absolute;
  left: 0;
  top: 100%;
  width: 1px;
  height: 24px;
  background: #e6eaf1;
  z-index: 0;
  display: none;
}

.measure-item {
  position: relative;
}

.measure-header {
  display: flex;
  gap: 8px;
  align-items: center;
  position: relative;
}

/* 具体措施的横向连接线：从竖线位置延伸到标签左侧 */
.measure-header::before {
  content: '';
  position: absolute;
  left: -35px;
  top: 50%;
  width: 35px;
  height: 1px;
  background: #e6eaf1;
  z-index: 0;
  transform: translateY(-50%);
}

.measure-content {
  display: flex;
  flex: 1;
  gap: 24px;
  align-items: center;
  border-bottom: 1px solid #e6eaf1;
  padding: 12px 0;
}

.measure-text {
  flex: 1;
  font-family: 'PingFang SC', sans-serif;
  font-size: 14px;
  line-height: 22px;
  color: rgba(0, 0, 0, 0.8);
  white-space: pre-wrap;
}

.measure-data {
  display: flex;
  gap: 12px;
  align-items: center;
  flex-shrink: 0;
}

.data-cell {
  width: 100px;
  text-align: center;
  font-family: 'PingFang SC', sans-serif;
  font-size: 14px;
  line-height: 22px;
  color: rgba(0, 0, 0, 0.8);
}

.actions-cell {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 16px;
  width: 100px;
}

.status-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 2px 8px;
  border-radius: 2px 4px 4px 2px;
  font-family: 'PingFang SC', sans-serif;
  font-size: 12px;
  line-height: 20px;
  width: 64px;
  border: 0.5px solid;
}

.status-delayed {
  color: #f12516;
  border-color: #ff8d87;
}

.status-completed {
  color: #2ba471;
  border-color: #91e7c9;
}

.status-pending {
  color: #2158d9;
  border-color: #4d85ed;
}

.status-overdue {
  color: #ff8800;
  border-color: #ff9500;
}
</style>
