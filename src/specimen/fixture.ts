/**
 * Fixed specimen content. Every style renders exactly this, so differences you see
 * come from the design language, not from the content. Bilingual on purpose: CJK
 * typography is a first-class concern.
 */

export type Lang = 'en' | 'zh'
export type Status = 'on-track' | 'at-risk' | 'off-track' | 'done'

export interface Person { name: string; initials: string; hue: number }
export interface Project {
  id: string
  key: string
  name: string
  description: string
  status: Status
  progress: number
  owner: Person
  members: Person[]
  due: string
  tasks: { done: number; total: number }
  tags: string[]
  updated: string
  starred?: boolean
  archived?: boolean
}

export type FieldType = 'text' | 'textarea' | 'select' | 'segmented' | 'date' | 'members' | 'toggle'
export interface FieldDef {
  id: string
  label: string
  type: FieldType
  placeholder?: string
  help?: string
  required?: boolean
  options?: { value: string; label: string }[]
  /** conversational forms use this as the question */
  ask?: string
}
export interface FieldGroup { id: string; title: string; description: string; fields: FieldDef[] }

const people = {
  en: [
    { name: 'Maya Chen', initials: 'MC', hue: 20 },
    { name: 'Leo Park', initials: 'LP', hue: 200 },
    { name: 'Ana Ruiz', initials: 'AR', hue: 320 },
    { name: 'Sam Okafor', initials: 'SO', hue: 140 },
    { name: 'Ivy Novak', initials: 'IN', hue: 260 },
  ],
  zh: [
    { name: '陈曼', initials: '曼', hue: 20 },
    { name: '朴立', initials: '立', hue: 200 },
    { name: '阮安', initials: '安', hue: 320 },
    { name: '欧山', initials: '山', hue: 140 },
    { name: '诺依', initials: '依', hue: 260 },
  ],
}

function projects(lang: Lang): Project[] {
  const p = people[lang]
  const t = lang === 'en'
  const rows: [string, string, string, Status, number, number, string, number, number, string[], string][] = [
    ['KST', t ? 'Kestrel 3.0 launch' : 'Kestrel 3.0 发布', t ? 'Coordinate the public launch: site, docs, changelog and press kit.' : '统筹公开发布：官网、文档、更新日志与媒体包。', 'on-track', 72, 0, t ? 'Mar 14' : '3月14日', 36, 50, [t ? 'Launch' : '发布', 'Q1'], t ? '2h ago' : '2 小时前'],
    ['MOB', t ? 'Mobile offline mode' : '移动端离线模式', t ? 'Let field teams keep working without a connection and sync later.' : '让外勤团队断网也能继续工作，联网后自动同步。', 'at-risk', 41, 1, t ? 'Apr 02' : '4月2日', 19, 46, [t ? 'Mobile' : '移动端'], t ? '5h ago' : '5 小时前'],
    ['BIL', t ? 'Usage-based billing' : '按量计费', t ? 'Move enterprise plans to metered pricing with soft limits.' : '企业套餐改为按量计费，并支持软上限。', 'off-track', 18, 2, t ? 'Feb 28' : '2月28日', 7, 38, [t ? 'Revenue' : '营收'], t ? 'yesterday' : '昨天'],
    ['DSN', t ? 'Design system refresh' : '设计系统焕新', t ? 'Unify tokens across web and native, retire legacy components.' : '统一 Web 与原生的设计 token，淘汰旧组件。', 'on-track', 86, 3, t ? 'Mar 01' : '3月1日', 43, 50, [t ? 'Design' : '设计'], t ? '1d ago' : '1 天前'],
    ['ONB', t ? 'Onboarding v2' : '新手引导 v2', t ? 'Cut time-to-first-project in half with templates and a guided tour.' : '用模板和引导流程把创建首个项目的时间减半。', 'done', 100, 4, t ? 'Jan 20' : '1月20日', 28, 28, [t ? 'Growth' : '增长'], t ? '3d ago' : '3 天前'],
    ['API', t ? 'Public API & webhooks' : '开放 API 与 Webhooks', t ? 'Ship v1 of the REST API with webhooks for task events.' : '上线 REST API v1，并提供任务事件 Webhooks。', 'on-track', 55, 1, t ? 'Apr 18' : '4月18日', 22, 40, [t ? 'Platform' : '平台'], t ? '4d ago' : '4 天前'],
    ['SEC', t ? 'SOC 2 Type II' : 'SOC 2 Type II 认证', t ? 'Close remaining controls and complete the audit window.' : '补齐剩余控制项，完成审计观察期。', 'at-risk', 63, 2, t ? 'May 30' : '5月30日', 31, 49, [t ? 'Compliance' : '合规'], t ? '1w ago' : '1 周前'],
  ]
  return rows.map(([key, name, description, status, progress, ownerIdx, due, done, total, tags, updated], i) => ({
    id: key.toLowerCase(),
    key,
    name,
    description,
    status,
    progress,
    owner: p[ownerIdx],
    members: [p[ownerIdx], p[(ownerIdx + 1) % 5], p[(ownerIdx + 3) % 5]],
    due,
    tasks: { done, total },
    tags,
    updated,
    starred: i === 0 || i === 3,
  }))
}

const en = {
  lang: 'en' as Lang,
  brand: { name: 'Kestrel', descriptor: 'Project planning for focused teams' },
  status: { 'on-track': 'On track', 'at-risk': 'At risk', 'off-track': 'Off track', done: 'Done' } as Record<Status, string>,
  landing: {
    nav: { links: ['Product', 'Pricing', 'Customers', 'Docs'], signIn: 'Sign in', cta: 'Start free' },
    hero: {
      eyebrow: 'New — Autoplan 2.0',
      title: 'Plan less. Ship more.',
      subtitle: 'Kestrel turns scattered tasks into a plan your whole team can trust — and keeps it honest as work changes.',
      primary: 'Start free',
      secondary: 'Watch the 2-min tour',
      note: 'Free for teams up to 10. No card required.',
    },
    logos: ['Northwind', 'Lumen', 'Arcadia', 'Fathom', 'Quill', 'Halcyon'],
    stats: [
      { value: '12,400+', label: 'teams planning with Kestrel' },
      { value: '38%', label: 'fewer missed deadlines' },
      { value: '4.9/5', label: 'average review score' },
    ],
    features: {
      eyebrow: 'Why Kestrel',
      title: 'Everything a plan needs. Nothing it doesn’t.',
      items: [
        { icon: 'sparkle', title: 'Autoplan', body: 'Drop in tasks and constraints; get a realistic schedule in seconds.' },
        { icon: 'target', title: 'Live risk radar', body: 'See which projects are drifting before anyone has to ask.' },
        { icon: 'users', title: 'Workload balance', body: 'Spot overloaded teammates and rebalance with one drag.' },
        { icon: 'lightning', title: 'Instant updates', body: 'Status reports that write themselves from real activity.' },
        { icon: 'plugs', title: '40+ integrations', body: 'GitHub, Figma, Slack and the rest of your stack, two-way.' },
        { icon: 'shield', title: 'Enterprise-grade', body: 'SSO, audit logs and SOC 2 Type II out of the box.' },
      ],
    },
    testimonial: {
      quote: 'We stopped running status meetings. Kestrel tells us what’s at risk before it becomes a fire.',
      name: 'Priya Natarajan',
      role: 'VP Engineering, Lumen',
    },
    pricing: {
      title: 'Simple pricing that scales with you',
      tiers: [
        { name: 'Starter', price: '$0', period: 'forever', blurb: 'For small teams getting organized.', features: ['Up to 10 members', 'Unlimited projects', 'Basic Autoplan'], cta: 'Start free' },
        { name: 'Team', price: '$12', period: 'per seat / mo', blurb: 'For teams that ship every week.', features: ['Everything in Starter', 'Risk radar', 'Workload balance', 'Integrations'], cta: 'Try Team free', featured: true },
        { name: 'Enterprise', price: 'Custom', period: '', blurb: 'For organizations with scale and compliance needs.', features: ['SSO & SCIM', 'Audit logs', 'Dedicated success manager'], cta: 'Talk to sales' },
      ],
    },
    ctaBand: { title: 'Your next plan is two minutes away.', body: 'Import from spreadsheets, Jira or Linear in one click.', cta: 'Start free' },
    footer: {
      columns: [
        { title: 'Product', links: ['Autoplan', 'Risk radar', 'Integrations', 'Changelog'] },
        { title: 'Company', links: ['About', 'Careers', 'Blog', 'Press'] },
        { title: 'Resources', links: ['Docs', 'API', 'Status', 'Security'] },
      ],
      legal: '© 2026 Kestrel Labs, Inc.',
    },
  },
  app: {
    workspace: 'Lumen Studio',
    user: people.en[0],
    nav: [
      { id: 'home', label: 'Overview', icon: 'house' },
      { id: 'projects', label: 'Projects', icon: 'folders' },
      { id: 'inbox', label: 'Inbox', icon: 'tray', badge: 3 },
      { id: 'calendar', label: 'Calendar', icon: 'calendar' },
      { id: 'reports', label: 'Reports', icon: 'chart' },
      { id: 'settings', label: 'Settings', icon: 'gear' },
    ],
    greeting: 'Good morning, Maya',
    summary: '3 projects need your attention this week.',
    metrics: [
      { label: 'Active projects', value: '12', delta: '+2', trend: 'up' },
      { label: 'Tasks completed', value: '184', delta: '+12%', trend: 'up' },
      { label: 'At risk', value: '3', delta: '+1', trend: 'down' },
      { label: 'Avg. cycle time', value: '4.2d', delta: '−0.6d', trend: 'up' },
    ],
    activity: [
      { who: 0, what: 'completed', target: 'Press kit final review', when: '12m' },
      { who: 1, what: 'flagged a risk on', target: 'Mobile offline mode', when: '1h' },
      { who: 3, what: 'commented on', target: 'Token naming RFC', when: '3h' },
      { who: 2, what: 'moved due date of', target: 'Usage-based billing', when: '5h' },
    ],
  },
  ui: {
    newProject: 'New project',
    search: 'Search or jump to…',
    filters: { all: 'All', active: 'Active', archived: 'Archived' },
    refresh: 'Refresh',
    owner: 'Owner',
    due: 'Due',
    progress: 'Progress',
    tasks: 'tasks',
    members: 'Members',
    updated: 'Updated',
    open: 'Open',
    delete: 'Delete',
    deleteConfirmTitle: 'Delete this project?',
    deleteConfirmBody: 'Tasks and history will be removed for everyone. This can’t be undone.',
    confirm: 'Delete',
    reallyDelete: 'Click again to delete',
    cancel: 'Cancel',
    deleted: 'Project deleted',
    undo: 'Undo',
    close: 'Close',
    back: 'Back',
    next: 'Continue',
    submit: 'Create project',
    created: 'Project created',
    createdBody: 'Your team has been notified.',
    step: 'Step',
    of: 'of',
    required: 'This field is required',
    activity: 'Recent activity',
    overview: 'Overview',
    emptyTitle: 'No archived projects',
    emptyBody: 'Projects you archive will show up here, so the active list stays focused.',
    emptySteps: ['Open any finished project', 'Choose “Archive” from the menu', 'Find it here anytime'],
    loading: 'Loading projects…',
    selectHint: 'Select a project to see its details',
    command: 'Type a command or search…',
    commands: ['Create project', 'Go to Inbox', 'Invite teammate', 'Toggle dark mode'],
    comingSoon: 'This screen is not part of the specimen.',
    saved: 'Changes saved',
    savedBody: 'Everyone on the project sees the new plan.',
    warning: 'Two projects are over capacity',
    error: 'Sync failed — retrying in 10s',
  },
  form: [
    {
      id: 'basics',
      title: 'Basics',
      description: 'Name it so your team recognizes it at a glance.',
      fields: [
        { id: 'name', label: 'Project name', type: 'text', placeholder: 'e.g. Website relaunch', required: true, ask: 'What should we call this project?' },
        { id: 'key', label: 'Key', type: 'text', placeholder: 'WEB', help: '2–4 letters, used in task IDs like WEB-42.', required: true, ask: 'Pick a short key for task IDs.' },
        { id: 'description', label: 'Description', type: 'textarea', placeholder: 'What does done look like?', ask: 'In a sentence, what does “done” look like?' },
      ],
    },
    {
      id: 'setup',
      title: 'Setup',
      description: 'Choose how the plan is structured.',
      fields: [
        { id: 'template', label: 'Template', type: 'segmented', required: true, options: [{ value: 'kanban', label: 'Kanban' }, { value: 'timeline', label: 'Timeline' }, { value: 'sprints', label: 'Sprints' }], ask: 'How do you like to plan?' },
        { id: 'visibility', label: 'Visibility', type: 'select', options: [{ value: 'team', label: 'Team' }, { value: 'org', label: 'Whole organization' }, { value: 'private', label: 'Private' }], ask: 'Who should be able to see it?' },
        { id: 'due', label: 'Target date', type: 'date', ask: 'When are you aiming to ship?' },
      ],
    },
    {
      id: 'team',
      title: 'Team',
      description: 'Invite the people doing the work.',
      fields: [
        { id: 'members', label: 'Members', type: 'members', ask: 'Who’s on the team?' },
        { id: 'notify', label: 'Notify members by email', type: 'toggle', ask: 'Should we email them now?' },
      ],
    },
  ] as FieldGroup[],
}

export type Copy = typeof en & { projects: Project[]; people: Person[] }

const zh: typeof en = {
  lang: 'zh',
  brand: { name: 'Kestrel', descriptor: '为专注的团队做项目规划' },
  status: { 'on-track': '正常', 'at-risk': '有风险', 'off-track': '已延误', done: '已完成' },
  landing: {
    nav: { links: ['产品', '价格', '客户', '文档'], signIn: '登录', cta: '免费开始' },
    hero: {
      eyebrow: '新功能 — 自动排期 2.0',
      title: '少做计划，多交付。',
      subtitle: 'Kestrel 把零散的任务变成全队都信得过的计划，并在工作变化时让计划始终真实。',
      primary: '免费开始',
      secondary: '观看 2 分钟介绍',
      note: '10 人以内团队永久免费，无需绑卡。',
    },
    logos: ['Northwind', 'Lumen', 'Arcadia', 'Fathom', 'Quill', 'Halcyon'],
    stats: [
      { value: '12,400+', label: '个团队在用 Kestrel 做规划' },
      { value: '38%', label: '延期交付减少' },
      { value: '4.9/5', label: '平均用户评分' },
    ],
    features: {
      eyebrow: '为什么选 Kestrel',
      title: '计划需要的都有，不需要的一概没有。',
      items: [
        { icon: 'sparkle', title: '自动排期', body: '丢进任务和约束，几秒钟生成一份现实可行的排期。' },
        { icon: 'target', title: '实时风险雷达', body: '在有人开口问之前，就看出哪些项目在偏离轨道。' },
        { icon: 'users', title: '工作量平衡', body: '一眼看出谁超负荷，拖一下就能重新分配。' },
        { icon: 'lightning', title: '即时进展', body: '状态周报根据真实动态自动生成。' },
        { icon: 'plugs', title: '40+ 集成', body: 'GitHub、Figma、Slack 等工具双向同步。' },
        { icon: 'shield', title: '企业级安全', body: '开箱即用的 SSO、审计日志与 SOC 2 Type II。' },
      ],
    },
    testimonial: {
      quote: '我们不再开状态会了。Kestrel 会在问题变成火情之前告诉我们哪里有风险。',
      name: 'Priya Natarajan',
      role: 'Lumen 工程副总裁',
    },
    pricing: {
      title: '简单透明，随团队成长',
      tiers: [
        { name: '入门版', price: '¥0', period: '永久', blurb: '适合刚开始整理工作的小团队。', features: ['最多 10 名成员', '不限项目数', '基础自动排期'], cta: '免费开始' },
        { name: '团队版', price: '¥79', period: '每席位 / 月', blurb: '适合每周都在交付的团队。', features: ['包含入门版全部功能', '风险雷达', '工作量平衡', '第三方集成'], cta: '免费试用团队版', featured: true },
        { name: '企业版', price: '定制', period: '', blurb: '适合有规模与合规需求的组织。', features: ['SSO 与 SCIM', '审计日志', '专属客户成功经理'], cta: '联系销售' },
      ],
    },
    ctaBand: { title: '下一份计划，只需两分钟。', body: '一键从表格、Jira 或 Linear 导入。', cta: '免费开始' },
    footer: {
      columns: [
        { title: '产品', links: ['自动排期', '风险雷达', '集成', '更新日志'] },
        { title: '公司', links: ['关于我们', '加入我们', '博客', '媒体'] },
        { title: '资源', links: ['文档', 'API', '服务状态', '安全'] },
      ],
      legal: '© 2026 Kestrel Labs, Inc.',
    },
  },
  app: {
    workspace: 'Lumen 工作室',
    user: people.zh[0],
    nav: [
      { id: 'home', label: '概览', icon: 'house' },
      { id: 'projects', label: '项目', icon: 'folders' },
      { id: 'inbox', label: '收件箱', icon: 'tray', badge: 3 },
      { id: 'calendar', label: '日历', icon: 'calendar' },
      { id: 'reports', label: '报表', icon: 'chart' },
      { id: 'settings', label: '设置', icon: 'gear' },
    ],
    greeting: '早上好，陈曼',
    summary: '本周有 3 个项目需要你关注。',
    metrics: [
      { label: '进行中的项目', value: '12', delta: '+2', trend: 'up' },
      { label: '已完成任务', value: '184', delta: '+12%', trend: 'up' },
      { label: '有风险', value: '3', delta: '+1', trend: 'down' },
      { label: '平均周期', value: '4.2天', delta: '−0.6天', trend: 'up' },
    ],
    activity: [
      { who: 0, what: '完成了', target: '媒体包终审', when: '12分钟' },
      { who: 1, what: '标记了风险', target: '移动端离线模式', when: '1小时' },
      { who: 3, what: '评论了', target: 'Token 命名 RFC', when: '3小时' },
      { who: 2, what: '调整了截止日期', target: '按量计费', when: '5小时' },
    ],
  },
  ui: {
    newProject: '新建项目',
    search: '搜索或跳转…',
    filters: { all: '全部', active: '进行中', archived: '已归档' },
    refresh: '刷新',
    owner: '负责人',
    due: '截止',
    progress: '进度',
    tasks: '个任务',
    members: '成员',
    updated: '更新于',
    open: '打开',
    delete: '删除',
    deleteConfirmTitle: '确定删除这个项目？',
    deleteConfirmBody: '所有人的任务和历史记录都会被移除，且无法恢复。',
    confirm: '删除',
    reallyDelete: '再点一次确认删除',
    cancel: '取消',
    deleted: '项目已删除',
    undo: '撤销',
    close: '关闭',
    back: '返回',
    next: '继续',
    submit: '创建项目',
    created: '项目已创建',
    createdBody: '已通知你的团队。',
    step: '第',
    of: '步，共',
    required: '此项必填',
    activity: '最近动态',
    overview: '概览',
    emptyTitle: '暂无归档项目',
    emptyBody: '归档的项目会出现在这里，让进行中的列表保持清爽。',
    emptySteps: ['打开任意已完成的项目', '在菜单中选择“归档”', '随时在这里找到它'],
    loading: '正在加载项目…',
    selectHint: '选择一个项目查看详情',
    command: '输入命令或搜索…',
    commands: ['创建项目', '前往收件箱', '邀请成员', '切换深色模式'],
    comingSoon: '这个页面不在标本范围内。',
    saved: '修改已保存',
    savedBody: '项目里的所有人都能看到新计划。',
    warning: '有两个项目超出产能',
    error: '同步失败 — 10 秒后重试',
  },
  form: [
    {
      id: 'basics',
      title: '基本信息',
      description: '起个让团队一眼认出的名字。',
      fields: [
        { id: 'name', label: '项目名称', type: 'text', placeholder: '例如：官网改版', required: true, ask: '这个项目叫什么？' },
        { id: 'key', label: '项目代号', type: 'text', placeholder: 'WEB', help: '2–4 个字母，用于任务编号，如 WEB-42。', required: true, ask: '给任务编号起个短代号。' },
        { id: 'description', label: '描述', type: 'textarea', placeholder: '怎样才算完成？', ask: '一句话说说，怎样才算“完成”？' },
      ],
    },
    {
      id: 'setup',
      title: '规划方式',
      description: '选择计划的组织形式。',
      fields: [
        { id: 'template', label: '模板', type: 'segmented', required: true, options: [{ value: 'kanban', label: '看板' }, { value: 'timeline', label: '时间线' }, { value: 'sprints', label: '迭代' }], ask: '你习惯怎样做计划？' },
        { id: 'visibility', label: '可见范围', type: 'select', options: [{ value: 'team', label: '团队' }, { value: 'org', label: '整个组织' }, { value: 'private', label: '仅自己' }], ask: '谁可以看到它？' },
        { id: 'due', label: '目标日期', type: 'date', ask: '计划什么时候交付？' },
      ],
    },
    {
      id: 'team',
      title: '团队',
      description: '邀请真正干活的人。',
      fields: [
        { id: 'members', label: '成员', type: 'members', ask: '团队里有谁？' },
        { id: 'notify', label: '通过邮件通知成员', type: 'toggle', ask: '现在就发邮件通知他们吗？' },
      ],
    },
  ],
}

export function getCopy(lang: Lang): Copy {
  const base = lang === 'zh' ? zh : en
  return { ...base, projects: projects(lang), people: people[lang] }
}
