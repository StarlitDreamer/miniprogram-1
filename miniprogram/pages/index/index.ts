type RoleKey = 'flight' | 'data' | 'dispatch'

const roleProfiles: Record<
  RoleKey,
  {
    key: RoleKey
    name: string
    tag: string
    focus: string
    courses: string[]
    tasks: string[]
    outcome: string
  }
> = {
  flight: {
    key: 'flight',
    name: '飞行运维岗',
    tag: '面向巡检、植保、测绘任务',
    focus: '突出飞行操控、设备维护和任务执行能力，适合作为职业院校的一线技能培养方向。',
    courses: ['低空法规', '无人机操控', '动力系统维护', '航线规划'],
    tasks: ['校园物流试飞', '电力巡检模拟', '农田植保演练'],
    outcome: '毕业后可胜任飞手、设备维护员和现场任务执行员。',
  },
  data: {
    key: 'data',
    name: '低空数据岗',
    tag: '面向测绘、监测、数字建模',
    focus: '把低空飞行与数据处理结合起来，让学生具备采集、清洗、分析和表达能力。',
    courses: ['遥感基础', '航拍建模', '数据标注', '成果可视化'],
    tasks: ['校园三维建模', '河道巡查取证', '应急影像拼接'],
    outcome: '毕业后可进入测绘、城市管理和数字农业等岗位。',
  },
  dispatch: {
    key: 'dispatch',
    name: '运营调度岗',
    tag: '面向物流、空域、项目协同',
    focus: '强化项目组织、流程调度和行业服务意识，适合培养复合型技术管理人才。',
    courses: ['低空项目管理', '调度系统认知', '服务沟通', '安全复盘'],
    tasks: ['园区配送排班', '赛事保障调度', '应急任务复盘'],
    outcome: '毕业后能从事低空运营助理、调度专员和项目协调岗位。',
  },
}

const roleTabs = [
  { key: 'flight', title: '飞行运维' },
  { key: 'data', title: '数据服务' },
  { key: 'dispatch', title: '运营调度' },
]

Component({
  data: {
    heroStats: [
      { value: '3', label: '核心岗位方向' },
      { value: '6', label: '课程模块设计' },
      { value: '9', label: '项目实训任务' },
    ],
    valueCards: [
      {
        title: '产业牵引',
        desc: '低空经济覆盖物流、农业、文旅、巡检等场景，为职业教育提供真实项目来源。',
      },
      {
        title: '教学升级',
        desc: '课程从单一理论转向“课堂 + 实训 + 场景任务”，更符合职业教育特点。',
      },
      {
        title: '就业衔接',
        desc: '学生能对接飞手、数据员、调度员等岗位，形成从学习到就业的完整链路。',
      },
    ],
    highlights: [
      '以岗位能力为主线，而不是只讲概念',
      '把校内训练场和企业任务单结合起来',
      '让学生在真实场景中完成作品与答辩',
    ],
    roleTabs,
    activeRoleKey: 'flight' as RoleKey,
    activeRole: roleProfiles.flight,
  },
  methods: {
    switchRole(e: WechatMiniprogram.BaseEvent) {
      const key = e.currentTarget.dataset.key as RoleKey
      if (!key || key === this.data.activeRoleKey) {
        return
      }

      this.setData({
        activeRoleKey: key,
        activeRole: roleProfiles[key],
      })
    },
    openPlanPage() {
      wx.navigateTo({
        url: '/pages/logs/logs',
      })
    },
    showTopicIntro() {
      wx.showModal({
        title: '课程设计说明',
        content:
          '本小程序以“低空经济在职业教育上的应用”为主题，展示选题背景、人才培养方向与实施方案，适合课程作业、课堂展示和答辩演示。',
        showCancel: false,
        confirmText: '知道了',
      })
    },
  },
})
