const modules = [
  {
    name: '认知启蒙',
    summary: '帮助学生理解低空经济的产业链、法规边界与安全底线。',
    items: ['低空经济概论', '职业素养与法规', '典型应用场景分析'],
  },
  {
    name: '技能训练',
    summary: '围绕飞行、维护、数据采集等基础技能开展分组训练。',
    items: ['无人机操控实训', '设备维护与排障', '航线规划与执行'],
  },
  {
    name: '场景实战',
    summary: '把课堂知识转成真实任务，以项目成果驱动学习。',
    items: ['智慧农业项目', '园区物流配送', '巡检与测绘任务'],
  },
  {
    name: '岗位衔接',
    summary: '通过企业实习、项目答辩和作品集完善就业竞争力。',
    items: ['企业导师辅导', '岗位模拟面试', '结课路演答辩'],
  },
]

const outlineText =
  '低空经济在职业教育上的应用：以岗位能力为导向，构建“认知启蒙—技能训练—场景实战—岗位衔接”四阶段培养体系，服务飞行运维、低空数据和运营调度等职业方向。'

Component({
  data: {
    summaryStats: [
      { value: '4', label: '培养阶段' },
      { value: '6', label: '课程模块' },
      { value: '3', label: '典型岗位出口' },
    ],
    semesters: [
      {
        stage: '阶段一',
        title: '职业认知与法规基础',
        desc: '建立行业理解、安全意识与规范操作习惯。',
        progress: 25,
      },
      {
        stage: '阶段二',
        title: '飞行与维护核心训练',
        desc: '完成操控、维护、数据采集等基础实训。',
        progress: 50,
      },
      {
        stage: '阶段三',
        title: '项目化场景实践',
        desc: '以物流、农业、巡检任务开展综合训练。',
        progress: 75,
      },
      {
        stage: '阶段四',
        title: '企业协同与成果答辩',
        desc: '将课程成果转成作品集、答辩稿与岗位竞争力。',
        progress: 100,
      },
    ],
    modules,
    activeModuleIndex: 0,
    activeModule: modules[0],
    cases: [
      {
        title: '智慧农业植保项目',
        desc: '学生根据地块信息完成任务规划、航线设置与作业复盘。',
      },
      {
        title: '校园低空配送演练',
        desc: '模拟校园物流配送，训练调度协同、时效管理与安全处理。',
      },
      {
        title: '河道巡检与影像建模',
        desc: '结合拍摄、建模、分析汇报，培养数据服务能力。',
      },
    ],
    assessments: ['技能操作', '项目成果', '团队协作', '安全规范', '企业评价', '课堂答辩'],
    outcomes: [
      '学生能完成一套低空任务从规划到复盘的完整流程。',
      '教师可将课程设计直接延展为校级项目或技能竞赛作品。',
      '学校可据此建设“低空经济 + 职业教育”特色专业方向。',
    ],
  },
  methods: {
    switchModule(e: WechatMiniprogram.BaseEvent) {
      const index = Number(e.currentTarget.dataset.index)
      if (Number.isNaN(index) || index === this.data.activeModuleIndex) {
        return
      }

      this.setData({
        activeModuleIndex: index,
        activeModule: modules[index],
      })
    },
    copyOutline() {
      wx.setClipboardData({
        data: outlineText,
      })
    },
    goBackHome() {
      wx.reLaunch({
        url: '/pages/index/index',
      })
    },
  },
})
