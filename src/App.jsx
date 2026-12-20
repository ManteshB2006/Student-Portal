import { useEffect, useMemo, useState } from 'react'
import {
  Activity, ArrowDown, ArrowRight, ArrowUp, Bell, BookOpen, Bug,
  CalendarDays, Check, CheckCircle2, ChevronDown, ChevronLeft, ChevronRight,
  CircleHelp, ClipboardList, Clock3, Code2, Download, Ellipsis, ExternalLink,
  FileBarChart2, Filter, GraduationCap, KanbanSquare, LayoutDashboard,
  ListChecks, LockKeyhole, LogOut, Menu, Moon, Plus, Presentation,
  Search, ShieldCheck, Sparkles, Sun, Target, Trash2, TrendingUp,
  User, UserPlus, Users, X, Pencil, Eye, EyeOff, CircleDot,
} from 'lucide-react'
import {
  CartesianGrid, Cell, Legend, Line, LineChart, Pie, PieChart,
  ResponsiveContainer, Tooltip, XAxis, YAxis,
} from 'recharts'

const STAGES = ['To Do', 'In Progress', 'Testing', 'Done']
const COLORS = ['#dce4ef', '#247a9a', '#f1a64a', '#27a582']
const MEMBERS = [
  { name: 'Maya Chen', role: 'Product Owner', initials: 'MC', color: 'violet' },
  { name: 'Jordan Lee', role: 'Frontend Developer', initials: 'JL', color: 'blue' },
  { name: 'Priya Patel', role: 'Full-stack Developer', initials: 'PP', color: 'teal' },
  { name: 'Alex Rivera', role: 'QA Engineer', initials: 'AR', color: 'orange' },
]

const INITIAL = {
  stories: [
    { id: 'US-01', title: 'As a student, I want to log in securely.', priority: 'High', points: 5, owner: 'Jordan Lee', status: 'Ready' },
    { id: 'US-02', title: 'As a student, I want to view my attendance.', priority: 'High', points: 3, owner: 'Priya Patel', status: 'Ready' },
    { id: 'US-03', title: 'As a student, I want to check my marks.', priority: 'High', points: 3, owner: 'Jordan Lee', status: 'Ready' },
    { id: 'US-04', title: 'As a student, I want to update my profile.', priority: 'Medium', points: 2, owner: 'Priya Patel', status: 'Ready' },
    { id: 'US-05', title: 'As a student, I want to receive notifications.', priority: 'Low', points: 2, owner: 'Alex Rivera', status: 'Backlog' },
  ],
  tasks: [
    { id: 'T-101', title: 'Design the login page', description: 'Create a clear, accessible sign-in screen for students.', status: 'To Do', priority: 'High', assignee: 'Priya Patel', story: 'US-01' },
    { id: 'T-102', title: 'Implement login functionality', description: 'Validate student credentials and handle a successful sign-in.', status: 'In Progress', priority: 'High', assignee: 'Jordan Lee', story: 'US-01' },
    { id: 'T-103', title: 'Test login and track defects', description: 'Check valid and invalid credentials across common browsers.', status: 'In Progress', priority: 'High', assignee: 'Alex Rivera', story: 'US-01' },
    { id: 'T-104', title: 'Build student dashboard cards', description: 'Summarize attendance, recent marks, and course progress.', status: 'In Progress', priority: 'Medium', assignee: 'Priya Patel', story: 'US-02' },
    { id: 'T-105', title: 'Set up course catalogue', description: 'List current courses and faculty contacts.', status: 'Done', priority: 'Medium', assignee: 'Jordan Lee', story: 'US-02' },
    { id: 'T-106', title: 'Add attendance summary', description: 'Show attended and missed classes for the current term.', status: 'Done', priority: 'High', assignee: 'Priya Patel', story: 'US-02' },
    { id: 'T-107', title: 'Create marks overview', description: 'Present examination marks with clear subject labels.', status: 'Done', priority: 'High', assignee: 'Jordan Lee', story: 'US-03' },
    { id: 'T-108', title: 'Add profile details form', description: 'Let students update their contact details.', status: 'Done', priority: 'Low', assignee: 'Priya Patel', story: 'US-04' },
    { id: 'T-109', title: 'Configure notification feed', description: 'Display upcoming exams and portal announcements.', status: 'Done', priority: 'Low', assignee: 'Alex Rivera', story: 'US-05' },
    { id: 'T-110', title: 'Review and complete login feature', description: 'Review the finished login journey and confirm acceptance criteria.', status: 'Done', priority: 'High', assignee: 'Maya Chen', story: 'US-01' },
  ],
  bugs: [
    { id: 'BUG-01', title: 'Incorrect password validation', description: 'The form accepts a password with fewer than eight characters.', severity: 'Major', assignee: 'Jordan Lee', status: 'Open' },
    { id: 'BUG-02', title: 'Login error message is unclear', description: 'Invalid credentials do not explain how to recover access.', severity: 'Minor', assignee: 'Priya Patel', status: 'In Progress' },
  ],
  sprint: { name: 'Sprint 1', goal: 'Deliver a welcoming, reliable student sign-in and dashboard experience.', start: '2026-12-14', end: '2026-12-23', duration: 10, planned: true, developers: ['Jordan Lee', 'Priya Patel', 'Alex Rivera'] },
  portalUser: null,
  notificationsRead: false,
}

function formatSprintDate(value) {
  if (!value) return 'Date not set'
  return new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(`${value}T12:00:00`))
}

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Overview', icon: LayoutDashboard, group: 'Workspace' },
  { id: 'backlog', label: 'Product backlog', icon: ListChecks, group: 'Workspace', badge: '5' },
  { id: 'board', label: 'Sprint board', icon: KanbanSquare, group: 'Workspace' },
  { id: 'bugs', label: 'Bug tracking', icon: Bug, group: 'Workspace', badge: '2' },
  { id: 'reports', label: 'Reports', icon: FileBarChart2, group: 'Workspace' },
  { id: 'team', label: 'Team', icon: Users, group: 'Manage' },
  { id: 'portal', label: 'Student portal', icon: GraduationCap, group: 'Manage' },
]

const WORKFLOW = [
  ['Product Backlog', 'Capture student needs as prioritized user stories.', ListChecks],
  ['Sprint Planning', 'Choose work, set a goal, and agree on a 10-day sprint.', CalendarDays],
  ['Development', 'Build in small steps and keep work visible on the board.', Code2],
  ['Review', 'Show working features and gather useful feedback.', Eye],
  ['Retrospective', 'Reflect as a team and choose one improvement.', Activity],
  ['Next Sprint', 'Carry learning into the next planning cycle.', ArrowRight],
]

function readStoredData() {
  try {
    const stored = localStorage.getItem('student-portal-agile-demo')
    return stored ? { ...INITIAL, ...JSON.parse(stored) } : INITIAL
  } catch {
    return INITIAL
  }
}

function makeId(prefix) {
  const suffix = globalThis.crypto?.randomUUID?.().slice(0, 8) || Math.random().toString(36).slice(2, 10)
  return `${prefix}-${Date.now().toString(36).slice(-5)}-${suffix.toUpperCase()}`
}

function getMetrics(tasks) {
  const completed = tasks.filter(task => task.status === 'Done').length
  const active = tasks.filter(task => task.status === 'In Progress' || task.status === 'Testing').length
  const todo = tasks.filter(task => task.status === 'To Do').length
  return { total: tasks.length, completed, active, todo, percent: tasks.length ? Math.round((completed / tasks.length) * 100) : 0 }
}

function App() {
  const [data, setData] = useState(readStoredData)
  const [page, setPage] = useState('dashboard')
  const [dark, setDark] = useState(() => localStorage.getItem('student-portal-dark') === 'true')
  const [mobileNav, setMobileNav] = useState(false)
  const [modal, setModal] = useState(null)
  const [query, setQuery] = useState('')
  const [priorityFilter, setPriorityFilter] = useState('All priorities')
  const [presentationStep, setPresentationStep] = useState(0)
  const [toast, setToast] = useState('')

  useEffect(() => {
    localStorage.setItem('student-portal-agile-demo', JSON.stringify(data))
  }, [data])
  useEffect(() => {
    localStorage.setItem('student-portal-dark', String(dark))
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  }, [dark])
  useEffect(() => {
    if (!toast) return undefined
    const timer = window.setTimeout(() => setToast(''), 2600)
    return () => window.clearTimeout(timer)
  }, [toast])

  const metrics = useMemo(() => getMetrics(data.tasks), [data.tasks])
  const setPart = (key, value) => setData(current => ({ ...current, [key]: typeof value === 'function' ? value(current[key]) : value }))
  const navigate = target => {
    setPage(target)
    setMobileNav(false)
  }
  const moveTask = (taskId, status) => {
    setPart('tasks', tasks => tasks.map(task => task.id === taskId ? { ...task, status } : task))
  }
  const saveItem = (type, item) => {
    if (type === 'sprint') {
      setPart('sprint', item)
      setModal(null)
      setToast('Sprint plan saved')
      return
    }
    const key = type === 'story' ? 'stories' : type === 'task' ? 'tasks' : 'bugs'
    setPart(key, items => {
      if (item.originalId) {
        const { originalId, ...updatedItem } = item
        return items.map(existing => existing.id === originalId ? updatedItem : existing)
      }
      return [...items, { ...item, id: item.id || makeId(type === 'story' ? 'US' : type === 'task' ? 'T' : 'BUG') }]
    })
    setModal(null)
    setToast(`${type === 'story' ? 'User story' : type === 'task' ? 'Task' : 'Bug'} saved`)
  }
  const deleteItem = (type, itemId) => {
    const key = type === 'story' ? 'stories' : type === 'task' ? 'tasks' : 'bugs'
    setPart(key, items => items.filter(item => item.id !== itemId))
    setToast('Item deleted')
  }
  const resetDemo = () => {
    setData(INITIAL)
    setPresentationStep(0)
    setPage('dashboard')
    setToast('Demo data restored')
  }
  const openPresentation = () => {
    setPresentationStep(0)
    navigate('presentation')
  }

  const presentationActions = [
    () => { setToast('Student Portal Management System is ready to explore'); setPresentationStep(1) },
    () => {
      setPart('stories', stories => [...stories, { id: makeId('US'), title: 'As a student, I want a friendly login walkthrough.', priority: 'Medium', points: 3, owner: 'Maya Chen', status: 'Ready' }])
      setPresentationStep(2)
      setToast('A new user story was added to the backlog')
    },
    () => {
      setPart('sprint', sprint => ({ ...sprint, planned: true }))
      setPresentationStep(3)
      setToast('Sprint 1 is planned for 10 days')
    },
    () => {
      setPart('tasks', tasks => tasks.map(task => task.id === 'T-101' ? { ...task, assignee: 'Jordan Lee' } : task))
      setPresentationStep(4)
      setToast('Login design task assigned to Jordan Lee')
    },
    () => {
      const task = data.tasks.find(item => item.id === 'T-101')
      const stageIndex = STAGES.indexOf(task?.status || 'To Do')
      if (stageIndex < STAGES.length - 1) {
        moveTask('T-101', STAGES[stageIndex + 1])
        setToast(`Login task moved to ${STAGES[stageIndex + 1]}`)
      }
      if (stageIndex >= STAGES.length - 2) setPresentationStep(5)
    },
    () => {
      if (!data.bugs.some(bug => bug.id === 'BUG-DEMO')) {
        setPart('bugs', bugs => [...bugs, { id: 'BUG-DEMO', title: 'Demo: login error copy needs clarification', description: 'Show a helpful recovery hint when a student enters invalid credentials.', severity: 'Minor', assignee: 'Priya Patel', status: 'Open' }])
      }
      setPresentationStep(6)
      setToast('A sample login bug is available in Bug tracking')
    },
    () => {
      setPresentationStep(7)
      setToast('Live charts reflect the latest task statuses')
    },
    () => {
      setPresentationStep(8)
      navigate('portal')
    },
  ]

  return (
    <div className={`app-shell${dark ? ' dark-mode' : ''}`}>
      <Sidebar page={page} navigate={navigate} mobileNav={mobileNav} closeNav={() => setMobileNav(false)} onPresentation={openPresentation} storyCount={data.stories.length} bugCount={data.bugs.length} sprint={data.sprint} metrics={metrics} />
      {mobileNav && <button className="mobile-scrim" aria-label="Close navigation" onClick={() => setMobileNav(false)} />}
      <main className="main-shell">
        <header className="topbar">
          <div className="topbar-left">
            <button className="icon-button mobile-menu" aria-label="Open menu" onClick={() => setMobileNav(true)}><Menu size={19} /></button>
            <div className="breadcrumb"><span>Projects</span><ChevronRight size={14} /><strong>Student Portal</strong>{page !== 'dashboard' && <><ChevronRight size={14} /><strong className="current-crumb">{pageLabel(page)}</strong></>}</div>
          </div>
          <div className="topbar-actions">
            <span className="edu-label"><ShieldCheck size={14} /> Educational simulation</span>
            <button className="icon-button" aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} onClick={() => setDark(value => !value)}>{dark ? <Sun size={18} /> : <Moon size={18} />}</button>
            <button className="icon-button notification-button" aria-label="Notifications" onClick={() => setToast('You’re all caught up!')}><Bell size={18} /><i /></button>
            <button className="user-chip" onClick={() => navigate('team')}><span className="avatar avatar-violet">MC</span><span className="user-chip-name">Maya Chen</span><ChevronDown size={14} /></button>
          </div>
        </header>

        <div className="page-content">
          {page === 'dashboard' && <Dashboard data={data} metrics={metrics} navigate={navigate} openPresentation={openPresentation} setModal={setModal} />}
          {page === 'backlog' && <Backlog stories={data.stories} query={query} setQuery={setQuery} priorityFilter={priorityFilter} setPriorityFilter={setPriorityFilter} setModal={setModal} deleteItem={deleteItem} />}
          {page === 'board' && <Board tasks={data.tasks} stories={data.stories} sprint={data.sprint} moveTask={moveTask} setModal={setModal} deleteItem={deleteItem} />}
          {page === 'bugs' && <BugTracker bugs={data.bugs} sprintName={data.sprint.name} setModal={setModal} deleteItem={deleteItem} setPart={setPart} />}
          {page === 'reports' && <Reports data={data} metrics={metrics} />}
          {page === 'team' && <Team setToast={setToast} />}
          {page === 'portal' && <StudentPortal data={data} setPart={setPart} setToast={setToast} />}
          {page === 'presentation' && <PresentationPage step={presentationStep} setStep={setPresentationStep} actions={presentationActions} data={data} metrics={metrics} navigate={navigate} onExit={() => navigate('dashboard')} />}
        </div>
        <footer className="page-footer"><span>Student Portal Agile Demo</span><span>Educational Tuleap-inspired simulation · Not official Tuleap software</span><button onClick={resetDemo}><Download size={13} /> Reset demo data</button></footer>
      </main>
      {modal && <ItemModal key={`${modal.type}-${modal.item?.id || 'new'}`} type={modal.type} item={modal.item} stories={data.stories} onClose={() => setModal(null)} onSave={item => saveItem(modal.type, item)} />}
      {toast && <div className="toast"><CheckCircle2 size={17} />{toast}</div>}
    </div>
  )
}

function pageLabel(page) {
  return ({ dashboard: 'Overview', backlog: 'Product backlog', board: 'Sprint board', bugs: 'Bug tracking', reports: 'Reports', team: 'Team', portal: 'Student portal', presentation: 'Presentation mode' })[page] || page
}

function Sidebar({ page, navigate, mobileNav, closeNav, onPresentation, storyCount, bugCount, sprint, metrics }) {
  const groups = [...new Set(NAV_ITEMS.map(item => item.group))]
  return (
    <aside className={`sidebar${mobileNav ? ' sidebar-open' : ''}`}>
      <div className="brand-row"><div className="brand-mark"><GraduationCap size={22} /></div><div className="brand-copy"><strong>student<span>hub</span></strong><small>AGILE PROJECT DEMO</small></div><button className="icon-button sidebar-close" aria-label="Close navigation" onClick={closeNav}><X size={18} /></button></div>
      <div className="project-switcher"><div className="project-monogram">SP</div><div><strong>Student Portal</strong><small>Software Engineering</small></div><ChevronDown size={15} /></div>
      <div className="side-nav">
        {groups.map(group => <section key={group} className="nav-group"><p>{group}</p>{NAV_ITEMS.filter(item => item.group === group).map(item => {
          const Icon = item.icon
          return <button key={item.id} className={`nav-link${page === item.id ? ' active' : ''}`} onClick={() => navigate(item.id)}><Icon size={18} strokeWidth={1.8} /><span>{item.label}</span>{item.badge && <span className="nav-badge">{item.id === 'backlog' ? storyCount : bugCount}</span>}</button>
        })}</section>)}
      </div>
      <div className="sidebar-bottom">
        <div className="sprint-mini"><div className="sprint-mini-top"><span><span className="live-dot" /> {sprint.name.toUpperCase()}</span><span>{sprint.duration}-day sprint</span></div><div className="progress-track"><span style={{ width: `${metrics.percent}%` }} /></div><small>{metrics.total - metrics.completed} tasks remaining</small></div>
        <button className={`nav-link presentation-link${page === 'presentation' ? ' active' : ''}`} onClick={onPresentation}><Presentation size={18} /><span>Present the demo</span><ArrowRight size={15} /></button>
        <div className="sidebar-legal"><span className="tuleap-glyph">t</span><span>Inspired by Agile tools<br />For learning purposes only</span></div>
      </div>
    </aside>
  )
}

function PageHeading({ eyebrow, title, description, actions }) {
  return <div className="page-heading"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1>{description && <p>{description}</p>}</div>{actions && <div className="heading-actions">{actions}</div>}</div>
}

function Dashboard({ data, metrics, navigate, openPresentation, setModal }) {
  const [welcomeVisible, setWelcomeVisible] = useState(true)
  const chartData = STAGES.map((status, i) => ({ name: status, value: data.tasks.filter(task => task.status === status).length, color: COLORS[i] }))
  const sprintPercent = metrics.percent
  return <>
    {welcomeVisible && <div className="welcome-strip"><div className="welcome-icon"><Sparkles size={20} /></div><div><strong>Your Agile workspace is ready</strong><span>Explore the backlog, plan your sprint, and follow the student login feature from idea to done.</span></div><button className="welcome-dismiss" aria-label="Dismiss welcome" onClick={() => setWelcomeVisible(false)}><X size={17} /></button></div>}
    <PageHeading eyebrow="PROJECT OVERVIEW · STUDENT PORTAL MANAGEMENT SYSTEM" title="Good evening, Maya" description="Here’s what’s happening with your project today." actions={<><button className="button button-outline" onClick={() => navigate('reports')}><FileBarChart2 size={16} /> View reports</button><button className="button button-primary" onClick={openPresentation}><Presentation size={16} /> Present demo</button></>} />
    <div className="stat-grid">
      <StatCard label="Total tasks" value={metrics.total} caption={`Across ${data.sprint.name}`} icon={ClipboardList} tone="blue" trend={data.sprint.name} />
      <StatCard label="Completed" value={metrics.completed} caption={`${metrics.percent}% completion`} icon={CheckCircle2} tone="green" trend="On track" />
      <StatCard label="In progress" value={metrics.active} caption="Including testing" icon={Activity} tone="orange" trend="Active" />
      <StatCard label="To do" value={metrics.todo} caption="Ready to pick up" icon={Clock3} tone="slate" trend="Next up" />
    </div>
    <div className="dashboard-grid">
      <section className="card sprint-card"><div className="card-heading"><div><div className="eyebrow">CURRENT SPRINT</div><h2>{data.sprint.name} <span className="status-pill status-active">Active</span></h2></div><button className="subtle-link" onClick={() => navigate('board')}>Open board <ArrowRight size={14} /></button></div><p className="sprint-goal"><Target size={16} /> {data.sprint.goal}</p><div className="sprint-dates"><span><CalendarDays size={15} /> {formatSprintDate(data.sprint.start)} — {formatSprintDate(data.sprint.end)}</span><span><Clock3 size={15} /> {data.sprint.duration}-day sprint</span></div><div className="sprint-progress-label"><span>Sprint progress</span><strong>{sprintPercent}%</strong></div><div className="progress-track progress-large"><span style={{ width: `${sprintPercent}%` }} /></div><div className="sprint-bottom"><span>{metrics.completed} of {metrics.total} tasks completed</span><span>{metrics.total - metrics.completed} tasks remaining</span><MemberStack names={['Maya Chen', ...(data.sprint.developers || [])]} /></div></section>
      <section className="card chart-card"><div className="card-heading"><div><div className="eyebrow">WORK BREAKDOWN</div><h2>Task status</h2></div><button className="icon-button compact" aria-label="Open reports" onClick={() => navigate('reports')}><Ellipsis size={19} /></button></div><div className="donut-wrap"><div className="donut-chart"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={chartData} dataKey="value" nameKey="name" innerRadius="69%" outerRadius="92%" paddingAngle={4} stroke="none">{chartData.map((item, index) => <Cell key={item.name} fill={item.color} />)}</Pie><Tooltip formatter={(value, name) => [`${value} tasks`, name]} /></PieChart></ResponsiveContainer><div className="donut-center"><strong>{metrics.total}</strong><span>total tasks</span></div></div><div className="legend-list">{chartData.map(item => <div key={item.name}><span className="legend-label"><i style={{ backgroundColor: item.color }} />{item.name}</span><strong>{item.value}</strong></div>)}</div></div><button className="chart-footer-link" onClick={() => navigate('reports')}>View full report <ArrowRight size={14} /></button></section>
    </div>
    <div className="dashboard-grid secondary-grid">
      <section className="card activity-card"><div className="card-heading"><div><div className="eyebrow">TEAM WORKFLOW</div><h2>Agile lifecycle</h2></div><button className="subtle-link" onClick={openPresentation}>Walk through <ArrowRight size={14} /></button></div><div className="workflow-row">{WORKFLOW.map(([title, copy, Icon], index) => <div className="workflow-step" key={title}><div className={`workflow-icon workflow-${index}`}><Icon size={17} /></div><div><strong>{title}</strong><span>{copy}</span></div>{index < WORKFLOW.length - 1 && <ArrowRight className="workflow-arrow" size={14} />}</div>)}</div></section>
      <section className="card next-card"><div className="card-heading"><div><div className="eyebrow">UP NEXT</div><h2>Ready to make progress?</h2></div><div className="next-card-icon"><ArrowUp size={18} /></div></div><p>Pick up the student login design and keep the sprint moving.</p><div className="next-task"><div className="task-priority-dot" /><div><strong>Design the login page</strong><span>US-01 · {data.tasks.find(task => task.id === 'T-101')?.assignee || 'Unassigned'}</span></div><button className="icon-button compact" aria-label="Open sprint board" onClick={() => navigate('board')}><ArrowRight size={16} /></button></div><button className="button button-primary button-full" onClick={() => setModal({ type: 'task' })}><Plus size={16} /> Create a task</button></section>
    </div>
    <div className="callout-note"><CircleHelp size={17} /><span>This is a <strong>learning simulation</strong> inspired by Agile project tools. It is not the official Tuleap software.</span><button onClick={() => navigate('portal')}>Open student portal <ExternalLink size={14} /></button></div>
  </>
}

function StatCard({ label, value, caption, icon: Icon, tone, trend }) {
  return <div className="stat-card"><div className="stat-top"><span>{label}</span><span className={`stat-icon stat-${tone}`}><Icon size={18} /></span></div><div className="stat-value">{value}</div><div className="stat-caption"><span>{caption}</span><span className={`trend trend-${tone}`}>{trend}</span></div></div>
}

function MemberStack({ names }) {
  return <div className="member-stack">{names.map(name => { const member = MEMBERS.find(person => person.name === name); return <span key={name} className={`avatar avatar-${member?.color || 'blue'}`} title={name}>{member?.initials || name.slice(0, 2)}</span> })}</div>
}

function Backlog({ stories, query, setQuery, priorityFilter, setPriorityFilter, setModal, deleteItem }) {
  const filtered = stories.filter(story => story.title.toLowerCase().includes(query.toLowerCase()) && (priorityFilter === 'All priorities' || story.priority === priorityFilter))
  const order = { High: 0, Medium: 1, Low: 2 }
  const sorted = [...filtered].sort((a, b) => order[a.priority] - order[b.priority])
  return <>
    <PageHeading eyebrow="DISCOVERY · PRIORITIZED WORK" title="Product backlog" description="Turn student needs into small, valuable pieces of work." actions={<button className="button button-primary" onClick={() => setModal({ type: 'story' })}><Plus size={16} /> Add user story</button>} />
    <div className="backlog-summary"><div className="backlog-summary-icon"><ListChecks size={20} /></div><div><strong>{stories.length} user stories</strong><span>Prioritized by value · Sprint-ready work is tagged Ready</span></div><span className="summary-points">{stories.reduce((sum, story) => sum + Number(story.points || 0), 0)} story points</span></div>
    <div className="toolbar"><label className="search-field"><Search size={16} /><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search user stories..." /></label><label className="select-field"><Filter size={15} /><select value={priorityFilter} onChange={event => setPriorityFilter(event.target.value)}><option>All priorities</option><option>High</option><option>Medium</option><option>Low</option></select><ChevronDown size={14} /></label><span className="toolbar-count">Showing {sorted.length} of {stories.length}</span></div>
    <section className="card backlog-card"><div className="table-header"><span>STORY</span><span>PRIORITY</span><span>POINTS</span><span>OWNER</span><span>STATUS</span><span /></div>{sorted.map((story, index) => <div className="story-row" key={story.id}><div className="story-identity"><span className={`story-rank rank-${story.priority.toLowerCase()}`}>{String(index + 1).padStart(2, '0')}</span><div><strong>{story.title}</strong><small>{story.id}</small></div></div><div><PriorityBadge priority={story.priority} /></div><div><span className="points-pill">{story.points} pts</span></div><div className="story-owner"><MemberStack names={[story.owner]} /><span>{story.owner}</span></div><div><span className={`story-status${story.status === 'Ready' ? ' ready' : ''}`}><i />{story.status}</span></div><div className="row-actions"><button className="icon-button compact" title="Edit story" onClick={() => setModal({ type: 'story', item: story })}><Pencil size={15} /></button><button className="icon-button compact danger-hover" title="Delete story" onClick={() => deleteItem('story', story.id)}><Trash2 size={15} /></button></div></div>)}{sorted.length === 0 && <EmptyState title="No user stories match" description="Try another search or priority filter." />}</section>
    <div className="tip-banner"><Sparkles size={16} /><span><strong>Backlog tip</strong> · Keep stories small, user-focused, and ordered by the value they bring to students.</span></div>
  </>
}

function PriorityBadge({ priority }) {
  return <span className={`priority-badge priority-${priority.toLowerCase()}`}><i />{priority}</span>
}

function Board({ tasks, stories, sprint, moveTask, setModal, deleteItem }) {
  const [draggedTask, setDraggedTask] = useState(null)
  return <>
    <PageHeading eyebrow={`${sprint.name.toUpperCase()} · ${sprint.duration}-DAY ITERATION`} title="Sprint board" description="Move work across the board as the team makes progress." actions={<><button className="button button-outline" onClick={() => setModal({ type: 'task' })}><Plus size={16} /> Add task</button><button className="button button-primary" onClick={() => setModal({ type: 'sprint', item: sprint })}><CalendarDays size={16} /> Sprint planning</button></>} />
    <div className="board-summary"><div className="board-summary-left"><div className="sprint-icon"><Target size={20} /></div><div><strong>{sprint.name} <span className="status-pill status-active">Active</span></strong><span>{formatSprintDate(sprint.start)} – {formatSprintDate(sprint.end)} · {sprint.duration} days</span></div></div><div className="board-goal"><span>Sprint goal</span><strong>{sprint.goal}</strong></div><MemberStack names={['Maya Chen', ...(sprint.developers || [])]} /></div>
    <div className="kanban-board">{STAGES.map((stage, index) => {
      const stageTasks = tasks.filter(task => task.status === stage)
      return <section className={`kanban-column column-${index}`} key={stage} onDragOver={event => event.preventDefault()} onDrop={event => { event.preventDefault(); if (draggedTask) moveTask(draggedTask, stage); setDraggedTask(null) }}><div className="column-heading"><div><span className={`column-dot dot-${index}`} /><h2>{stage}</h2><span className="column-count">{stageTasks.length}</span></div><button className="icon-button compact" aria-label={`Add task to ${stage}`} onClick={() => setModal({ type: 'task', item: { status: stage } })}><Plus size={17} /></button></div><div className="column-body">{stageTasks.map(task => <article key={task.id} className="task-card" draggable onDragStart={() => setDraggedTask(task.id)} onDragEnd={() => setDraggedTask(null)}><div className="task-card-top"><span className="task-id">{task.id}</span><div className="task-card-actions"><button className="icon-button compact task-menu" title="Edit task" onClick={() => setModal({ type: 'task', item: task })}><Pencil size={14} /></button><button className="icon-button compact danger-hover" title="Delete task" aria-label={`Delete ${task.title}`} onClick={() => deleteItem('task', task.id)}><Trash2 size={14} /></button></div></div><h3>{task.title}</h3><p>{task.description}</p><div className="task-story"><BookOpen size={13} />{stories.find(story => story.id === task.story)?.id || task.story || 'No story'}</div><div className="task-card-bottom"><PriorityBadge priority={task.priority} /><span className={`avatar avatar-${MEMBERS.find(member => member.name === task.assignee)?.color || 'blue'}`} title={task.assignee || 'Unassigned'}>{MEMBERS.find(member => member.name === task.assignee)?.initials || '?'}</span></div><label className="task-status-select"><span>Move to</span><select value={task.status} onChange={event => moveTask(task.id, event.target.value)} aria-label={`Move ${task.title}`} onClick={event => event.stopPropagation()}>{STAGES.map(item => <option key={item}>{item}</option>)}</select><ChevronDown size={12} /></label></article>)}{stageTasks.length === 0 && <div className="drop-placeholder"><ArrowDown size={17} /><span>Drop tasks here</span></div>}</div></section>
    })}</div><div className="board-hint"><CircleHelp size={15} /> Drag a task card to another column, or use its “Move to” menu.</div>
  </>
}

function Reports({ data, metrics }) {
  const statusData = STAGES.map((name, i) => ({ name, count: data.tasks.filter(task => task.status === name).length, color: COLORS[i] }))
  const duration = Math.min(30, Math.max(1, Math.round(Number(data.sprint.duration) || 10)))
  const sprintStart = Date.parse(`${data.sprint.start}T00:00:00Z`)
  const today = new Date()
  const todayStart = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate())
  const elapsedDays = Math.floor((todayStart - sprintStart) / 86400000)
  const currentDay = Number.isFinite(elapsedDays) ? Math.min(duration, Math.max(0, elapsedDays)) : 0
  const burndown = Array.from({ length: duration + 1 }, (_, day) => ({
    day: `Day ${day}`,
    ideal: Math.round(metrics.total * (1 - day / duration)),
    actual: day <= currentDay ? Math.max(0, metrics.total - Math.round((metrics.completed / Math.max(currentDay, 1)) * day)) : null,
  }))
  const openBugs = data.bugs.filter(bug => bug.status !== 'Closed').length
  return <>
    <PageHeading eyebrow={`INSIGHTS · ${data.sprint.name.toUpperCase()}`} title="Reports & dashboards" description="A live snapshot of sprint health, task flow, and quality." actions={<button className="button button-outline" onClick={() => window.print()}><Download size={16} /> Export report</button>} />
    <div className="report-stat-grid"><StatCard label="Sprint completion" value={`${metrics.percent}%`} caption={`${metrics.completed} of ${metrics.total} tasks`} icon={TrendingUp} tone="green" trend="Live" /><StatCard label="Remaining work" value={metrics.total - metrics.completed} caption="Tasks not yet completed" icon={Clock3} tone="orange" trend={data.sprint.name} /><StatCard label="Open bugs" value={openBugs} caption={`${data.bugs.length} total reported`} icon={Bug} tone="slate" trend={openBugs ? 'Needs attention' : 'All clear'} /></div>
    <div className="reports-grid"><section className="card report-card"><div className="card-heading"><div><div className="eyebrow">SPRINT BURNDOWN</div><h2>Remaining tasks by day</h2></div><span className="report-chip"><span className="live-dot" /> Live data</span></div><div className="chart-area"><ResponsiveContainer width="100%" height="100%"><LineChart data={burndown} margin={{ top: 10, right: 12, left: -18, bottom: 0 }}><CartesianGrid strokeDasharray="3 4" vertical={false} stroke="var(--line)" /><XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: 'var(--muted)' }} /><YAxis allowDecimals={false} tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: 'var(--muted)' }} /><Tooltip contentStyle={{ background: 'var(--surface)', borderColor: 'var(--line)', borderRadius: 9, color: 'var(--text)' }} /><Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} /><Line type="monotone" dataKey="ideal" name="Ideal" stroke="#aab5c5" strokeDasharray="5 5" strokeWidth={2} dot={false} /><Line type="monotone" dataKey="actual" name="Actual" stroke="#247a9a" strokeWidth={3} dot={{ r: 3, fill: '#247a9a' }} connectNulls /></LineChart></ResponsiveContainer></div><div className="chart-caption">Ideal trend compared with actual completed tasks. Moving tasks to Done updates the actual line.</div></section>
      <section className="card report-card"><div className="card-heading"><div><div className="eyebrow">TASK STATUS</div><h2>Work in each stage</h2></div><KanbanSquare size={18} className="muted-icon" /></div><div className="status-report">{statusData.map(item => <div className="status-report-row" key={item.name}><div className="status-report-label"><i style={{ background: item.color }} /><span>{item.name}</span></div><div className="status-bar-track"><span style={{ width: `${metrics.total ? item.count / metrics.total * 100 : 0}%`, background: item.color }} /></div><strong>{item.count}</strong></div>)}</div><div className="report-progress"><div><span>Sprint completion</span><strong>{metrics.percent}%</strong></div><div className="progress-track progress-large"><span style={{ width: `${metrics.percent}%` }} /></div></div></section></div>
    <section className="card bug-report-card"><div className="card-heading"><div><div className="eyebrow">QUALITY · BUG TRACKING</div><h2>Reported defects</h2></div><span className="open-bug-count">{openBugs} open</span></div><div className="bug-report-list">{data.bugs.map(bug => <div className="bug-report-row" key={bug.id}><span className="bug-mini-icon"><Bug size={15} /></span><div className="bug-report-name"><strong>{bug.title}</strong><span>{bug.id} · Assigned to {bug.assignee || 'Unassigned'}</span></div><PriorityBadge priority={bug.severity === 'Critical' || bug.severity === 'Major' ? 'High' : bug.severity === 'Minor' ? 'Medium' : 'Low'} /><span className={`bug-status status-${bug.status.toLowerCase().replace(' ', '-')}`}>{bug.status}</span></div>)}</div></section>
  </>
}

function BugTracker({ bugs, sprintName, setModal, deleteItem, setPart }) {
  const [filter, setFilter] = useState('All')
  const filtered = bugs.filter(bug => filter === 'All' || bug.status === filter)
  return <>
    <PageHeading eyebrow="QUALITY · DEFECT MANAGEMENT" title="Bug tracking" description="Report, assign, and resolve defects found during testing." actions={<button className="button button-primary" onClick={() => setModal({ type: 'bug' })}><Plus size={16} /> Report a bug</button>} />
    <div className="bug-kpis"><div className="bug-kpi"><span className="bug-kpi-dot bug-red" /><div><strong>{bugs.filter(bug => bug.status === 'Open').length}</strong><span>Open</span></div></div><div className="bug-kpi"><span className="bug-kpi-dot bug-amber" /><div><strong>{bugs.filter(bug => bug.status === 'In Progress').length}</strong><span>In progress</span></div></div><div className="bug-kpi"><span className="bug-kpi-dot bug-green" /><div><strong>{bugs.filter(bug => bug.status === 'Closed').length}</strong><span>Closed</span></div></div><div className="bug-kpi"><Bug size={19} /><div><strong>{bugs.length}</strong><span>Total reported</span></div></div></div>
    <div className="toolbar"><span className="toolbar-title">All defects <span className="count-tag">{filtered.length}</span></span><label className="select-field"><Filter size={15} /><select value={filter} onChange={event => setFilter(event.target.value)}><option>All</option><option>Open</option><option>In Progress</option><option>Closed</option></select><ChevronDown size={14} /></label></div>
    <div className="bug-list">{filtered.map(bug => <article className="card bug-card" key={bug.id}><div className="bug-card-icon"><Bug size={18} /></div><div className="bug-card-main"><div className="bug-title-row"><span className="task-id">{bug.id}</span><span className={`bug-status status-${bug.status.toLowerCase().replace(' ', '-')}`}>{bug.status}</span></div><h3>{bug.title}</h3><p>{bug.description}</p><div className="bug-meta"><PriorityBadge priority={bug.severity === 'Critical' || bug.severity === 'Major' ? 'High' : bug.severity === 'Minor' ? 'Medium' : 'Low'} /><span><User size={13} /> {bug.assignee || 'Unassigned'}</span><span><Clock3 size={13} /> {sprintName}</span></div></div><div className="bug-card-actions"><label className="bug-select"><select aria-label={`Update status for ${bug.title}`} value={bug.status} onChange={event => setPart('bugs', items => items.map(item => item.id === bug.id ? { ...item, status: event.target.value } : item))}><option>Open</option><option>In Progress</option><option>Closed</option></select><ChevronDown size={13} /></label><button className="icon-button compact" aria-label="Edit bug" onClick={() => setModal({ type: 'bug', item: bug })}><Pencil size={15} /></button><button className="icon-button compact danger-hover" aria-label="Delete bug" onClick={() => deleteItem('bug', bug.id)}><Trash2 size={15} /></button></div></article>)}{filtered.length === 0 && <EmptyState title="No bugs in this status" description="Try another filter or report a new bug." />}</div>
  </>
}

function Team({ setToast }) {
  return <>
    <PageHeading eyebrow="PEOPLE · COLLABORATION" title="Meet the team" description="A cross-functional team working together on the Student Portal." actions={<button className="button button-outline" onClick={() => setToast('Sample team members are included for this educational demo.')}><UserPlus size={16} /> Invite a teammate</button>} />
    <div className="team-intro card"><div className="team-intro-icon"><Users size={20} /></div><div><strong>Small team, shared ownership</strong><span>Product, engineering, and QA collaborate throughout the sprint. Everyone can help improve the student experience.</span></div><span className="team-count">4 members</span></div>
    <div className="team-grid">{MEMBERS.map((member, index) => <article className="card team-card" key={member.name}><div className={`team-avatar avatar-${member.color}`}>{member.initials}</div><span className={`online-indicator online-${index}`} /><h3>{member.name}</h3><span className="team-role">{member.role}</span><p>{['Keeps student needs and product priorities in focus.', 'Builds accessible experiences from backlog to browser.', 'Connects useful features and dependable data flows.', 'Checks quality and helps the team learn from defects.'][index]}</p><div className="team-card-footer"><span><CircleDot size={13} /> Sprint 1</span><span>{index === 0 ? 'Product' : index === 3 ? 'Quality' : 'Engineering'}</span></div></article>)}</div>
    <div className="team-note"><ShieldCheck size={16} /><span>Team members are fictional sample profiles included for this educational demo.</span></div>
  </>
}

function StudentPortal({ data, setPart, setToast }) {
  const [active, setActive] = useState('home')
  const [register, setRegister] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [loginError, setLoginError] = useState('')
  const [credentials, setCredentials] = useState({ email: '', password: '' })
  const [profileDraft, setProfileDraft] = useState(null)
  const student = data.portalUser
  const notificationsRead = Boolean(data.notificationsRead)
  const sampleStudent = { name: 'Aarav Sharma', email: 'student@demo.edu', studentId: 'STU-2026-0412', program: 'B.Sc. Computer Science', semester: 'Semester 4', year: '2024–2027', phone: '+91 98765 43210', avatar: 'AS' }
  const portalLinks = [['home', 'Overview', LayoutDashboard], ['attendance', 'Attendance', CalendarDays], ['marks', 'Examination marks', FileBarChart2], ['courses', 'My courses', BookOpen], ['notifications', 'Notifications', Bell], ['profile', 'My profile', User]]
  const notifications = [{ title: 'Software Engineering project review', copy: 'Your team review is scheduled for Friday at 10:00 AM.', time: 'Today' }, { title: 'Database Systems quiz results', copy: 'Your Quiz 2 marks are now available in the portal.', time: 'Yesterday' }, { title: 'Semester registration reminder', copy: 'Review your course selection before December 28.', time: 'Dec 17' }]

  const signIn = event => {
    event.preventDefault()
    const account = student || sampleStudent
    if (credentials.email.trim().toLowerCase() !== account.email.toLowerCase() || credentials.password !== (student?.password || 'student123')) {
      setLoginError('Those details do not match our demo account. Check your email and password.')
      return
    }
    if (!student) setPart('portalUser', sampleStudent)
    setLoginError('')
    setToast('Welcome back to your student portal')
  }
  const registerStudent = event => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = String(form.get('name')).trim()
    const email = String(form.get('email')).trim()
    const password = String(form.get('password'))
    if (name.length < 2 || !email.includes('@') || password.length < 6) {
      setLoginError('Enter your name, a valid email address, and a password of at least 6 characters.')
      return
    }
    setPart('portalUser', { ...sampleStudent, name, email, password, avatar: name.split(' ').map(part => part[0]).join('').slice(0, 2).toUpperCase() })
    setRegister(false)
    setLoginError('')
    setToast('Demo student account created')
  }

  if (!student) return <StudentLogin register={register} setRegister={setRegister} showPassword={showPassword} setShowPassword={setShowPassword} loginError={loginError} setLoginError={setLoginError} credentials={credentials} setCredentials={setCredentials} onSignIn={signIn} onRegister={registerStudent} />

  const activeStudent = student || sampleStudent
  const attendance = [{ course: 'Software Engineering', total: 32, present: 28 }, { course: 'Database Systems', total: 28, present: 24 }, { course: 'Computer Networks', total: 30, present: 26 }, { course: 'Web Development', total: 26, present: 23 }]
  const marks = [{ subject: 'Software Engineering', exam: 'Mid-term', score: 88, total: 100 }, { subject: 'Database Systems', exam: 'Quiz 2', score: 92, total: 100 }, { subject: 'Computer Networks', exam: 'Lab assessment', score: 84, total: 100 }, { subject: 'Web Development', exam: 'Project', score: 95, total: 100 }]
  const courses = ['Software Engineering', 'Database Systems', 'Computer Networks', 'Web Development']
  const saveProfile = () => {
    const profile = profileDraft || activeStudent
    const name = profile.name.trim()
    const email = profile.email.trim()
    if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setToast('Enter a name and a valid student email address')
      return
    }
    const avatar = name.split(/\s+/).map(part => part[0]).join('').slice(0, 2).toUpperCase()
    setPart('portalUser', { ...profile, name, email, avatar })
    setToast('Profile updated')
    setProfileDraft(null)
  }

  return (
    <div className="student-portal">
      <div className="portal-top">
        <div className="portal-top-left">
          <div className="portal-mark"><GraduationCap size={21} /></div>
          <div><strong>Student<span>Hub</span></strong><small>STUDENT PORTAL</small></div>
          <span className="portal-demo-tag">DEMO</span>
        </div>
        <div className="portal-top-right">
          <span className="portal-term">Academic year 2026–27</span>
          <button className="icon-button" aria-label="Notifications" onClick={() => setActive('notifications')}><Bell size={18} />{!notificationsRead && <i />}</button>
          <button className="portal-user-chip" onClick={() => setActive('profile')}><span className="avatar avatar-teal">{activeStudent.avatar}</span><span>{activeStudent.name}</span><ChevronDown size={14} /></button>
          <button className="icon-button portal-logout" aria-label="Log out" title="Log out" onClick={() => { setPart('portalUser', null); setActive('home'); setCredentials({ email: '', password: '' }) }}><LogOut size={17} /></button>
        </div>
      </div>
      <div className="portal-body">
        <aside className="portal-sidebar">
          <span className="portal-side-label">YOUR CAMPUS</span>
          {portalLinks.map(([id, label, Icon]) => <button key={id} className={`portal-nav-link${active === id ? ' selected' : ''}`} onClick={() => setActive(id)}><Icon size={17} />{label}{id === 'notifications' && !notificationsRead && <span className="portal-notification-count">{notifications.length}</span>}</button>)}
          <div className="portal-help-card"><div><CircleHelp size={16} /></div><strong>Need help?</strong><span>Reach out to your student support team.</span><button onClick={() => setToast('Student support: support@demo.edu')}>Get support <ArrowRight size={13} /></button></div>
          <div className="portal-sidebar-foot">Student Portal · Learning demo</div>
        </aside>
        <section className="portal-main">
          {active === 'home' && <PortalHome student={activeStudent} attendance={attendance} marks={marks} notifications={notifications} setActive={setActive} />}
          {active === 'attendance' && <PortalAttendance attendance={attendance} />}
          {active === 'marks' && <PortalMarks marks={marks} />}
          {active === 'courses' && <PortalCourses courses={courses} />}
          {active === 'notifications' && <PortalNotifications notifications={notifications} notificationsRead={notificationsRead} onMarkAllRead={() => { setPart('notificationsRead', true); setToast('All notifications marked as read') }} />}
          {active === 'profile' && <PortalProfile student={profileDraft || activeStudent} profileDraft={profileDraft || activeStudent} setProfileDraft={setProfileDraft} onSave={saveProfile} />}
        </section>
      </div>
      <div className="portal-footer"><span>© 2026 StudentHub · Educational demonstration</span><span>Not an official Tuleap product · Sample student data</span></div>
    </div>
  )
}

function StudentLogin({ register, setRegister, showPassword, setShowPassword, loginError, setLoginError, credentials, setCredentials, onSignIn, onRegister }) {
  const submit = register ? onRegister : onSignIn
  return (
    <div className="portal-login-page">
      <div className="portal-login-card">
        <div className="portal-login-brand"><div className="portal-mark"><GraduationCap size={23} /></div><span>Student<span>Hub</span></span></div>
        <div className="portal-login-copy"><div className="eyebrow">YOUR CAMPUS, IN ONE PLACE</div><h1>{register ? 'Create your account' : 'Welcome back'}</h1><p>{register ? 'Set up a local demo student profile.' : 'Sign in to your Student Portal demo.'}</p></div>
        <form className="portal-form" onSubmit={submit}>
          {register && <label>Full name<input name="name" required minLength={2} placeholder="e.g. Aarav Sharma" autoComplete="name" /></label>}
          <label>Student email<input name="email" type="email" required placeholder="you@college.edu" autoComplete="email" value={credentials.email} onChange={event => setCredentials(value => ({ ...value, email: event.target.value }))} /></label>
          <label>Password<div className="password-field"><input name="password" type={showPassword ? 'text' : 'password'} required minLength={register ? 6 : undefined} placeholder={register ? 'At least 6 characters' : 'Enter your password'} autoComplete={register ? 'new-password' : 'current-password'} value={credentials.password} onChange={event => setCredentials(value => ({ ...value, password: event.target.value }))} /><button type="button" aria-label={showPassword ? 'Hide password' : 'Show password'} onClick={() => setShowPassword(value => !value)}>{showPassword ? <EyeOff size={16} /> : <Eye size={16} />}</button></div></label>
          {loginError && <div className="form-error"><CircleHelp size={15} />{loginError}</div>}
          <button className="button button-primary button-full portal-submit" type="submit">{register ? <><UserPlus size={16} /> Create demo account</> : <><LockKeyhole size={16} /> Sign in to portal</>}</button>
        </form>
        {!register && <div className="demo-credentials"><ShieldCheck size={16} /><div><strong>Try the sample account</strong><span>Email: student@demo.edu</span><span>Password: student123</span></div><button type="button" onClick={() => setCredentials({ email: 'student@demo.edu', password: 'student123' })}>Fill in</button></div>}
        <div className="portal-switch">{register ? 'Already have a demo account?' : 'New to the portal?'} <button onClick={() => { setRegister(value => !value); setLoginError('') }}>{register ? 'Sign in' : 'Create an account'}</button></div>
        <div className="portal-simulation-note"><ShieldCheck size={14} /> Educational simulation only · No real student data</div>
      </div>
      <div className="portal-login-art">
        <div className="portal-art-orb orb-one" /><div className="portal-art-orb orb-two" />
        <div className="portal-art-content">
          <div className="portal-art-label"><span className="live-dot" /> STUDENT LIFE, SIMPLIFIED</div>
          <h2>Your progress.<br />Your next chapter.</h2>
          <p>See your learning journey come together, from class attendance to exam results.</p>
          <div className="art-preview">
            <div className="art-preview-head"><span>Semester overview</span><span className="art-chip">On track</span></div>
            <div className="art-preview-stat"><strong>87%</strong><span>attendance</span><div className="progress-track"><span style={{ width: '87%' }} /></div></div>
            <div className="art-preview-bottom"><span><BookOpen size={15} /> 4 active courses</span><span><TrendingUp size={15} /> Good progress</span></div>
          </div>
        </div>
        <span className="portal-art-foot">BUILT FOR LEARNING · POWERED BY YOUR TEAM</span>
      </div>
    </div>
  )
}

function PortalPageHeading({ title, copy, actions }) {
  return <div className="portal-page-heading"><div><div className="eyebrow">STUDENT PORTAL</div><h1>{title}</h1>{copy && <p>{copy}</p>}</div>{actions}</div>
}

function PortalHome({ student, attendance, marks, notifications, setActive }) {
  const avgAttendance = Math.round(attendance.reduce((sum, item) => sum + item.present / item.total, 0) / attendance.length * 100)
  return <><PortalPageHeading title={`Hello, ${student.name.split(' ')[0]} 👋`} copy="Here’s your academic snapshot. Keep up the great work!" actions={<span className="portal-semester-chip">SEMESTER 4 · 2026–27</span>} /><div className="portal-welcome"><div className="portal-welcome-copy"><span><span className="live-dot" /> YOUR LEARNING JOURNEY</span><h2>You’re building<br />something great.</h2><p>One step at a time, your hard work is adding up. Here’s what’s happening this semester.</p><button className="portal-text-link" onClick={() => setActive('courses')}>Explore your courses <ArrowRight size={14} /></button></div><div className="portal-welcome-art"><div className="welcome-ring ring-one" /><div className="welcome-ring ring-two" /><div className="welcome-cap"><GraduationCap size={50} /></div><div className="welcome-float float-attendance"><CalendarDays size={16} /><span><strong>{avgAttendance}%</strong><small>attendance</small></span></div><div className="welcome-float float-courses"><BookOpen size={16} /><span><strong>4</strong><small>active courses</small></span></div></div></div><div className="portal-metric-grid"><PortalMetric icon={CalendarDays} label="Attendance" value={`${avgAttendance}%`} copy="Across all courses" tone="blue" /><PortalMetric icon={TrendingUp} label="Average score" value="89.8%" copy="Across 4 assessments" tone="green" /><PortalMetric icon={BookOpen} label="Active courses" value="4" copy="This semester" tone="violet" /></div><div className="portal-home-grid"><div className="portal-white-card"><div className="portal-card-heading"><div><span className="eyebrow">LATEST RESULTS</span><h2>Examination marks</h2></div><button className="portal-text-link" onClick={() => setActive('marks')}>All results <ArrowRight size={14} /></button></div>{marks.slice(0, 3).map((mark, i) => <div className="portal-result-row" key={mark.subject}><span className={`subject-icon subject-${i}`}><BookOpen size={16} /></span><div><strong>{mark.subject}</strong><span>{mark.exam}</span></div><strong className="result-score">{mark.score}<small> / {mark.total}</small></strong></div>)}</div><div className="portal-white-card"><div className="portal-card-heading"><div><span className="eyebrow">UPDATES</span><h2>Recent notifications</h2></div><button className="portal-text-link" onClick={() => setActive('notifications')}>View all <ArrowRight size={14} /></button></div>{notifications.slice(0, 2).map((item, i) => <div className="portal-notification-row" key={item.title}><span className={`notif-icon notif-${i}`}><Bell size={15} /></span><div><strong>{item.title}</strong><span>{item.copy}</span><small>{item.time}</small></div></div>)}</div></div></>
}

function PortalMetric({ icon: Icon, label, value, copy, tone }) {
  return <div className="portal-metric-card"><span className={`portal-metric-icon metric-${tone}`}><Icon size={19} /></span><span className="portal-metric-label">{label}</span><strong>{value}</strong><small>{copy}</small></div>
}

function PortalAttendance({ attendance }) {
  const average = Math.round(attendance.reduce((sum, item) => sum + item.present / item.total, 0) / attendance.length * 100)
  const totals = attendance.reduce((sum, item) => ({ attended: sum.attended + item.present, all: sum.all + item.total }), { attended: 0, all: 0 })
  return <><PortalPageHeading title="Attendance" copy="Your attendance record across this semester." actions={<span className="portal-semester-chip">SEMESTER 4</span>} /><div className="portal-metric-grid"><PortalMetric icon={CalendarDays} label="Overall attendance" value={`${average}%`} copy="Good standing" tone="blue" /><PortalMetric icon={CheckCircle2} label="Classes attended" value={totals.attended} copy={`Out of ${totals.all} classes`} tone="green" /><PortalMetric icon={Clock3} label="Classes missed" value={totals.all - totals.attended} copy="Across all courses" tone="violet" /></div><div className="portal-white-card portal-data-table"><div className="portal-card-heading"><div><span className="eyebrow">COURSE BREAKDOWN</span><h2>Attendance by course</h2></div><span className="portal-semester-chip">TERM 1</span></div>{attendance.map(item => { const percent = Math.round(item.present / item.total * 100); return <div className="attendance-row" key={item.course}><div className="attendance-course"><span className="subject-icon"><BookOpen size={16} /></span><strong>{item.course}</strong></div><div className="attendance-progress"><div className="progress-track"><span style={{ width: `${percent}%` }} /></div></div><strong>{percent}%</strong><span>{item.present} / {item.total} classes</span><span className={`attendance-status${percent < 80 ? ' needs-attention' : ''}`}>{percent < 80 ? 'Needs attention' : 'On track'}</span></div>})}</div></>
}

function PortalMarks({ marks }) {
  return <><PortalPageHeading title="Examination marks" copy="See your assessment results and celebrate your progress." actions={<span className="portal-semester-chip">SEMESTER 4</span>} /><div className="marks-summary"><div className="marks-summary-icon"><TrendingUp size={20} /></div><div><span>OVERALL AVERAGE</span><strong>89.8%</strong><small>Great work — keep it up!</small></div><div className="marks-celebration"><Sparkles size={22} /></div></div><div className="portal-white-card portal-data-table"><div className="portal-card-heading"><div><span className="eyebrow">ASSESSMENTS</span><h2>Recent results</h2></div></div><div className="marks-table-head"><span>SUBJECT</span><span>ASSESSMENT</span><span>SCORE</span><span>GRADE</span></div>{marks.map(mark => <div className="marks-row" key={mark.subject}><div><strong>{mark.subject}</strong><span>Semester 4</span></div><span>{mark.exam}</span><strong className="result-score">{mark.score}<small> / {mark.total}</small></strong><span className="grade-pill">{mark.score >= 90 ? 'A' : 'A−'}</span></div>)}</div></>
}

function PortalCourses({ courses }) {
  return <><PortalPageHeading title="My courses" copy="Your current learning plan and course details." actions={<span className="portal-semester-chip">4 COURSES · SEMESTER 4</span>} /><div className="portal-course-grid">{courses.map((course, index) => <article className="portal-white-card course-card" key={course}><div className={`course-cover course-cover-${index}`}><span>0{index + 1}</span><BookOpen size={24} /></div><div className="course-card-body"><span className="eyebrow">SEMESTER 4 · 2026–27</span><h2>{course}</h2><p>{['Maya Chen', 'Jordan Lee', 'Priya Patel', 'Alex Rivera'][index]} · Course instructor</p><div className="course-progress-line"><span>Course progress</span><strong>{[72, 64, 58, 81][index]}%</strong></div><div className="progress-track"><span style={{ width: `${[72, 64, 58, 81][index]}%` }} /></div></div></article>)}</div></>
}

function PortalNotifications({ notifications, notificationsRead, onMarkAllRead }) {
  const unread = notificationsRead ? 0 : notifications.length
  return <><PortalPageHeading title="Notifications" copy="Updates and reminders to help you stay on track." actions={<button className="button button-outline" onClick={onMarkAllRead} disabled={unread === 0}>Mark all as read</button>} /><div className="portal-white-card portal-notification-list">{notifications.map((item, index) => <div className="portal-notification-row" key={item.title}><span className={`notif-icon notif-${index % 2}`}><Bell size={16} /></span><div><strong>{item.title}</strong><span>{item.copy}</span><small>{item.time}</small></div>{index < unread && <span className="unread-dot" />}</div>)}</div></>
}

function PortalProfile({ student, profileDraft, setProfileDraft, onSave }) {
  const initials = profileDraft.name.trim().split(/\s+/).map(part => part[0]).join('').slice(0, 2).toUpperCase() || student.avatar
  return <>
    <PortalPageHeading title="My profile" copy="Keep your contact and study details up to date." actions={<button className="button button-primary" onClick={onSave}><Check size={16} /> Save changes</button>} />
    <div className="portal-white-card profile-card">
      <div className="profile-header">
        <span className="profile-avatar">{initials}</span>
        <div><h2>{student.name}</h2><span>{student.studentId} · {student.program}</span></div>
        <span className="profile-active-pill"><i /> Active student</span>
      </div>
      <div className="profile-fields">
        <label>Full name<input value={profileDraft.name} onChange={event => setProfileDraft(current => ({ ...current, name: event.target.value }))} /></label>
        <label>Student email<input type="email" value={profileDraft.email} onChange={event => setProfileDraft(current => ({ ...current, email: event.target.value }))} /></label>
        <label>Student ID<input value={profileDraft.studentId} readOnly /></label>
        <label>Program<input value={profileDraft.program} onChange={event => setProfileDraft(current => ({ ...current, program: event.target.value }))} /></label>
        <label>Phone number<input value={profileDraft.phone} onChange={event => setProfileDraft(current => ({ ...current, phone: event.target.value }))} /></label>
        <label>Academic year<input value={profileDraft.year} readOnly /></label>
      </div>
      <div className="profile-security"><LockKeyhole size={16} /><div><strong>Account security</strong><span>This is a local demonstration account; never enter a real password.</span></div><ShieldCheck size={18} /></div>
    </div>
  </>
}

const PRESENTATION_STEPS = [
  { title: 'Create a project', copy: 'Start with a shared project space for the Student Portal Management System.', icon: LayoutDashboard, action: 'Show project workspace' },
  { title: 'Create a user story', copy: 'Capture what a student needs, then prioritize it in the product backlog.', icon: ListChecks, action: 'Add a sample story' },
  { title: 'Plan a sprint', copy: 'Agree on a 10-day goal and choose the work the team can deliver.', icon: CalendarDays, action: 'Confirm Sprint 1' },
  { title: 'Assign tasks', copy: 'Give each piece of work a clear owner so the team knows who is picking it up.', icon: Users, action: 'Assign login design' },
  { title: 'Move work across the board', copy: 'Follow the login design from To Do through development, testing, and Done.', icon: KanbanSquare, action: 'Move login task forward' },
  { title: 'Report and fix a bug', copy: 'Capture a login defect, assign an owner, and track it through resolution.', icon: Bug, action: 'Create a sample bug' },
  { title: 'Review live reports', copy: 'See task status, sprint progress, and burndown reflect the latest work.', icon: FileBarChart2, action: 'Review updated statistics' },
  { title: 'Open the Student Portal', copy: 'Finish with the working student experience, including sample sign-in and course data.', icon: GraduationCap, action: 'Open Student Portal' },
]

function PresentationPage({ step, setStep, actions, data, metrics, navigate, onExit }) {
  const boundedStep = Math.min(step, PRESENTATION_STEPS.length - 1)
  const item = PRESENTATION_STEPS[boundedStep]
  const Icon = item.icon
  const moveTask = data.tasks.find(task => task.id === 'T-101')
  return <div className="presentation-page"><div className="presentation-topline"><span><span className="presentation-live" /> LIVE WALKTHROUGH</span><button className="presentation-exit" onClick={onExit}><X size={15} /> Exit presentation</button></div><div className="presentation-header"><div className="presentation-logo"><Presentation size={19} /></div><div><div className="eyebrow">STUDENT PORTAL · AGILE PROJECT DEMO</div><h1>From student need to working product.</h1><p>An interactive tour of an Agile team building a Student Portal.</p></div></div><div className="presentation-layout"><aside className="presentation-steps"><div className="steps-heading"><span>THE WALKTHROUGH</span><span>{Math.min(step + 1, 8)} / 8</span></div>{PRESENTATION_STEPS.map((item, index) => { const StepIcon = item.icon; return <button className={`presentation-step${boundedStep === index ? ' current' : ''}${step > index ? ' complete' : ''}`} key={item.title} onClick={() => setStep(index)}><span className="step-number">{step > index ? <Check size={13} /> : String(index + 1).padStart(2, '0')}</span><span className="step-icon"><StepIcon size={16} /></span><span className="step-title">{item.title}</span></button> })}<div className="presentation-side-note"><ShieldCheck size={15} /><span>All changes stay in this browser and can be reset anytime.</span></div></aside><section className="presentation-main"><div className="presentation-hero-card"><span className="presentation-step-tag">STEP {String(boundedStep + 1).padStart(2, '0')} · {item.title.toUpperCase()}</span><div className="presentation-big-icon"><Icon size={25} /></div><h2>{item.title}</h2><p>{item.copy}</p>{boundedStep === 4 && <div className="presentation-task-progress"><div className="task-progress-heading"><span>Login design task</span><strong>{moveTask?.status || 'To Do'}</strong></div><div className="presentation-stage-track">{STAGES.map((stage, index) => <div className={`presentation-stage${STAGES.indexOf(moveTask?.status || 'To Do') >= index ? ' reached' : ''}`} key={stage}><i /><span>{stage}</span></div>)}</div></div>}{boundedStep === 6 && <div className="presentation-report-snapshot"><div><span>Tasks completed</span><strong>{metrics.completed} / {metrics.total}</strong></div><div><span>Sprint progress</span><strong>{metrics.percent}%</strong></div><div><span>Reported bugs</span><strong>{data.bugs.length}</strong></div></div>}<div className="presentation-controls"><button className="button button-outline" onClick={() => boundedStep > 0 && setStep(boundedStep - 1)} disabled={boundedStep === 0}><ChevronLeft size={16} /> Previous</button><button className="button button-primary" onClick={() => actions[boundedStep]()}>{item.action}<ArrowRight size={16} /></button></div></div><div className="presentation-footer"><span><Sparkles size={15} /> A hands-on Agile project management demo</span><button onClick={navigate.bind(null, 'dashboard')}>Back to dashboard</button></div></section></div></div>
}

function SprintModal({ item, onClose, onSave }) {
  const sprint = item || INITIAL.sprint
  const [formError, setFormError] = useState('')
  const onSubmit = event => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const start = String(form.get('start'))
    const end = String(form.get('end'))
    const duration = Number(form.get('duration'))
    if (start > end) {
      setFormError('The end date must be on or after the start date.')
      return
    }
    const dateDuration = (Date.parse(`${end}T00:00:00Z`) - Date.parse(`${start}T00:00:00Z`)) / 86400000 + 1
    if (dateDuration !== duration) {
      setFormError(`These dates span ${dateDuration} days. Update the sprint duration to match.`)
      return
    }
    setFormError('')
    onSave({
      name: String(form.get('name')).trim(),
      goal: String(form.get('goal')).trim(),
      start,
      end,
      duration,
      developers: form.getAll('developers'),
      planned: true,
    })
  }
  return <div className="modal-backdrop" onMouseDown={event => event.target === event.currentTarget && onClose()}><section className="item-modal"><div className="modal-header"><div><div className="eyebrow">SPRINT PLANNING</div><h2>Plan {sprint.name}</h2></div><button className="icon-button" aria-label="Close modal" onClick={onClose}><X size={19} /></button></div><form className="modal-form" onSubmit={onSubmit}><label>Sprint name<input name="name" defaultValue={sprint.name} required maxLength={60} /></label><label>Sprint goal<textarea name="goal" defaultValue={sprint.goal} rows="3" required maxLength={240} /></label><div className="form-two-col"><label>Start date<input name="start" type="date" defaultValue={sprint.start} required /></label><label>End date<input name="end" type="date" defaultValue={sprint.end} required /></label><label>Duration (days)<input name="duration" type="number" min="1" max="30" defaultValue={sprint.duration} required /></label></div>{formError && <div className="form-error"><CircleHelp size={15} />{formError}</div>}<fieldset className="developer-picker"><legend>Assigned developers</legend><div>{MEMBERS.filter(member => member.role.includes('Developer') || member.role === 'QA Engineer').map(member => <label key={member.name}><input type="checkbox" name="developers" value={member.name} defaultChecked={(sprint.developers || []).includes(member.name)} /><span className={`avatar avatar-${member.color}`}>{member.initials}</span>{member.name}</label>)}</div></fieldset><div className="modal-actions"><button type="button" className="button button-outline" onClick={onClose}>Cancel</button><button type="submit" className="button button-primary"><Check size={16} /> Save sprint plan</button></div></form></section></div>
}

function ItemModal({ type, item, stories, onClose, onSave }) {
  if (type === 'sprint') return <SprintModal item={item} onClose={onClose} onSave={onSave} />
  const isEdit = Boolean(item?.id)
  const initialAssignee = item ? (type === 'story' ? item.owner : item.assignee) ?? '' : MEMBERS[1].name
  const title = type === 'story' ? (isEdit ? 'Edit user story' : 'Add user story') : type === 'task' ? (isEdit ? 'Edit task' : 'Create task') : (isEdit ? 'Edit bug report' : 'Report a bug')
  const onSubmit = event => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const values = Object.fromEntries(form.entries())
    if (type === 'story') {
      const story = { id: item?.id, title: values.title.trim(), priority: values.priority, points: Number(values.points), owner: values.owner, status: values.status }
      onSave(item?.id ? { ...story, originalId: item.id } : story)
    } else if (type === 'task') {
      const task = { id: item?.id, title: values.title.trim(), description: values.description.trim(), status: values.status, priority: values.priority, assignee: values.assignee, story: values.story }
      onSave(item?.id ? { ...task, originalId: item.id } : task)
    } else {
      const bug = { id: item?.id, title: values.title.trim(), description: values.description.trim(), severity: values.severity, assignee: values.assignee, status: values.status }
      onSave(item?.id ? { ...bug, originalId: item.id } : bug)
    }
  }
  return <div className="modal-backdrop" onMouseDown={event => event.target === event.currentTarget && onClose()}><section className="item-modal"><div className="modal-header"><div><div className="eyebrow">{type === 'story' ? 'PRODUCT BACKLOG' : type === 'task' ? 'SPRINT 1' : 'QUALITY ASSURANCE'}</div><h2>{title}</h2></div><button className="icon-button" aria-label="Close modal" onClick={onClose}><X size={19} /></button></div><form className="modal-form" onSubmit={onSubmit}><label>{type === 'story' ? 'User story' : type === 'task' ? 'Task title' : 'Bug title'}<input name="title" defaultValue={item?.title || ''} placeholder={type === 'story' ? 'As a student, I want to…' : type === 'task' ? 'What needs to be done?' : 'Summarize the defect'} required maxLength={120} /></label><label>Description{type === 'story' && <span className="optional-label"> optional</span>}<textarea name="description" defaultValue={item?.description || ''} placeholder={type === 'story' ? 'Add context or acceptance notes…' : 'Add enough detail to help the team…'} rows="3" required={type !== 'story'} maxLength={400} /></label><div className="form-two-col">{type === 'story' && <label>Story points<select name="points" defaultValue={item?.points || 3}><option value="1">1 point</option><option value="2">2 points</option><option value="3">3 points</option><option value="5">5 points</option><option value="8">8 points</option></select></label>}<label>{type === 'bug' ? 'Severity' : 'Priority'}<select name={type === 'bug' ? 'severity' : 'priority'} defaultValue={type === 'bug' ? item?.severity || 'Major' : item?.priority || 'Medium'}>{(type === 'bug' ? ['Critical', 'Major', 'Minor', 'Trivial'] : ['High', 'Medium', 'Low']).map(value => <option key={value}>{value}</option>)}</select></label><label>Assigned to<select name={type === 'story' ? 'owner' : 'assignee'} defaultValue={initialAssignee}><option value="">Unassigned</option>{MEMBERS.map(member => <option key={member.name}>{member.name}</option>)}</select></label>{type === 'task' && <label>Workflow stage<select name="status" defaultValue={item?.status || 'To Do'}>{STAGES.map(stage => <option key={stage}>{stage}</option>)}</select></label>}{type === 'task' && <label>Linked user story<select name="story" defaultValue={item?.story || stories[0]?.id || ''}><option value="">No story</option>{stories.map(story => <option key={story.id}>{story.id}</option>)}</select></label>}{type === 'story' && <label>Backlog status<select name="status" defaultValue={item?.status || 'Ready'}><option>Ready</option><option>Backlog</option><option>In Sprint</option></select></label>}{type === 'bug' && <label>Bug status<select name="status" defaultValue={item?.status || 'Open'}><option>Open</option><option>In Progress</option><option>Closed</option></select></label>}</div><div className="modal-actions"><button type="button" className="button button-outline" onClick={onClose}>Cancel</button><button type="submit" className="button button-primary"><Check size={16} /> {isEdit ? 'Save changes' : `Create ${type === 'story' ? 'story' : type}`}</button></div></form></section></div>
}

function EmptyState({ title, description }) {
  return <div className="empty-state"><div><Search size={20} /></div><strong>{title}</strong><span>{description}</span></div>
}

export default App
