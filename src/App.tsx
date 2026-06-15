import { useMemo, useState } from 'react'
import {
  Archive,
  Check,
  CheckCircle2,
  ChevronDown,
  CircleAlert,
  CircleMinus,
  ClipboardList,
  ExternalLink,
  FilePlus2,
  Gauge,
  LayoutDashboard,
  Link2,
  LoaderCircle,
  Menu,
  PanelLeftClose,
  PencilLine,
  Plus,
  RefreshCw,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Trash2,
  Users,
  Wrench,
} from 'lucide-react'

type EvidenceState = 'supported' | 'conflicting' | 'not-found'

type Field = {
  label: string
  value: string
  sources: number[]
  state: EvidenceState
  multiline?: boolean
}

const initialFields: Field[] = [
  { label: 'Gender', value: 'Female', sources: [1, 2, 3], state: 'supported' },
  { label: 'DOB', value: 'October 9, 1979', sources: [1, 2], state: 'supported' },
  { label: 'Race', value: 'White', sources: [1, 3], state: 'supported' },
  { label: 'Convictions', value: 'First-degree murder, attempted murder', sources: [1, 2, 3], state: 'supported' },
  { label: 'Accomplices', value: 'No confirmed accomplices', sources: [1, 2], state: 'supported' },
  { label: 'Date of crime', value: '2008–2013', sources: [1, 2, 3], state: 'supported' },
  { label: 'Location', value: 'Milwaukee County, Wisconsin', sources: [1, 2, 3], state: 'supported' },
  { label: 'Date of arrest', value: 'April 5, 2013', sources: [1, 2], state: 'supported' },
  {
    label: 'Details',
    value: 'Investigators connected the subject to a series of incidents after reviewing witness statements and physical evidence.',
    sources: [1, 2, 3],
    state: 'supported',
    multiline: true,
  },
  { label: 'Confirmed victims', value: '4', sources: [1, 2, 3], state: 'supported' },
  { label: 'Suspected victims', value: 'Possibly additional cases under review', sources: [2], state: 'conflicting' },
  { label: 'Number of victims', value: '4 confirmed', sources: [1, 2, 3], state: 'supported' },
  { label: 'Method', value: 'Firearm', sources: [1, 2, 3], state: 'supported' },
  { label: 'Motive', value: 'Sources do not establish a single verified motive', sources: [2, 3], state: 'conflicting' },
  { label: 'Sentence', value: 'Life imprisonment without parole', sources: [1, 2], state: 'supported' },
  { label: 'Current whereabouts', value: 'Wisconsin correctional facility', sources: [1], state: 'supported' },
  {
    label: 'Case summary',
    value: 'A concise, source-backed overview assembled from the submitted URLs. Every material claim remains editable before the WordPress draft is created.',
    sources: [1, 2, 3],
    state: 'supported',
    multiline: true,
  },
]

const initialSources = [
  'https://www.justice.gov/example/case-record',
  'https://apnews.com/article/example-profile',
  'https://www.britannica.com/biography/example',
]

const stateMeta = {
  supported: { label: 'Supported', Icon: CheckCircle2 },
  conflicting: { label: 'Conflicting', Icon: CircleAlert },
  'not-found': { label: 'Not found', Icon: CircleMinus },
}

function Sidebar() {
  const items = [
    [LayoutDashboard, 'Dashboard'],
    [ClipboardList, 'Profiles'],
    [Archive, 'Media'],
    [FilePlus2, 'Pages'],
  ] as const

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <Menu size={21} />
        <strong>CaseDraft</strong>
      </div>
      <nav aria-label="WordPress admin">
        {items.map(([Icon, label]) => (
          <button className="nav-item" key={label}>
            <Icon size={18} />
            <span>{label}</span>
          </button>
        ))}
        <button className="nav-item active">
          <Sparkles size={18} />
          <span>AI Drafts</span>
        </button>
        <div className="subnav">
          <button>All drafts</button>
          <button className="selected">Add new</button>
          <button>Settings</button>
        </div>
        <div className="nav-divider" />
        <button className="nav-item"><Users size={18} /><span>Users</span></button>
        <button className="nav-item"><Wrench size={18} /><span>Tools</span></button>
        <button className="nav-item"><Settings size={18} /><span>Settings</span></button>
      </nav>
      <button className="collapse"><PanelLeftClose size={17} /> Collapse menu</button>
    </aside>
  )
}

function Header() {
  return (
    <header className="topbar">
      <div className="topbar-title"><ShieldCheck size={18} /> Secure Custom Fields workflow</div>
      <div className="topbar-actions">
        <button><Search size={17} /><span>Search</span></button>
        <button><Plus size={17} /><span>New</span></button>
        <button><Archive size={17} /><span>View drafts</span></button>
        <div className="editor">Howdy, Editor <span>E</span></div>
      </div>
    </header>
  )
}

function Progress({ stage }: { stage: number }) {
  const stages = [
    ['Sources', 'Provide name and source URLs'],
    ['Extract', 'Gather facts from sources'],
    ['Review', 'Verify and edit extracted data'],
    ['Draft', 'Save as WordPress draft'],
  ]

  return (
    <div className="progress" aria-label="Draft workflow">
      {stages.map(([name, detail], index) => (
        <div className={`progress-step ${stage >= index ? 'done' : ''}`} key={name}>
          <div className="progress-marker">{stage > index ? <Check size={15} /> : index + 1}</div>
          <strong>{name}</strong>
          <span>{detail}</span>
        </div>
      ))}
    </div>
  )
}

function Intake({
  sources,
  setSources,
  analyzing,
  onAnalyze,
}: {
  sources: string[]
  setSources: (sources: string[]) => void
  analyzing: boolean
  onAnalyze: () => void
}) {
  const updateSource = (index: number, value: string) => {
    const next = [...sources]
    next[index] = value
    setSources(next)
  }

  return (
    <section className="intake">
      <div className="section-heading">
        <div>
          <h2>Intake</h2>
          <p>Enter the subject name and the sources to analyze.</p>
        </div>
        <Gauge size={20} />
      </div>
      <label>
        Subject name
        <input defaultValue="Alicia Monroe" />
      </label>
      <div className="field-label">Source URLs</div>
      <div className="source-list">
        {sources.map((source, index) => (
          <div className="source-block" key={index}>
            <div className="source-row">
              <span className="source-number">{index + 1}</span>
              <div className="url-input">
                <Link2 size={15} />
                <input
                  aria-label={`Source URL ${index + 1}`}
                  value={source}
                  onChange={(event) => updateSource(index, event.target.value)}
                />
                <ExternalLink size={15} />
              </div>
              <button
                className="icon-button"
                aria-label={`Remove source ${index + 1}`}
                onClick={() => setSources(sources.filter((_, sourceIndex) => sourceIndex !== index))}
              >
                <Trash2 size={15} />
              </button>
            </div>
            <div className="source-status">
              <span><CheckCircle2 size={14} /> Ready to fetch</span>
              <span>HTML page</span>
            </div>
          </div>
        ))}
      </div>
      <button
        className="secondary-button"
        onClick={() => setSources([...sources, ''])}
        disabled={sources.length >= 5}
      >
        <Plus size={15} /> Add another source
      </button>
      <div className="options">
        <div className="field-label">Processing options</div>
        <label className="check-row">
          <input type="checkbox" defaultChecked />
          <span><strong>Require source evidence</strong><small>Unsupported facts remain blank.</small></span>
        </label>
        <label className="check-row">
          <input type="checkbox" defaultChecked />
          <span><strong>Flag conflicting claims</strong><small>Differences stay visible for review.</small></span>
        </label>
      </div>
      <button className="primary-button analyze" onClick={onAnalyze} disabled={analyzing || sources.some((source) => !source)}>
        {analyzing ? <LoaderCircle className="spin" size={17} /> : <Sparkles size={17} />}
        {analyzing ? 'Analyzing sources…' : 'Analyze sources'}
      </button>
      <p className="helper">This demo simulates extraction. A production plugin would call a server-side AI endpoint.</p>
    </section>
  )
}

function DraftFields({
  fields,
  setFields,
  filter,
}: {
  fields: Field[]
  setFields: (fields: Field[]) => void
  filter: EvidenceState | 'all'
}) {
  const visibleFields = filter === 'all' ? fields : fields.filter((field) => field.state === filter)

  const updateField = (label: string, value: string) => {
    setFields(fields.map((field) => field.label === label ? { ...field, value } : field))
  }

  return (
    <div className="fields">
      {visibleFields.map((field) => {
        const { Icon, label } = stateMeta[field.state]
        return (
          <div className={`field-row ${field.multiline ? 'multiline' : ''}`} key={field.label}>
            <label htmlFor={`field-${field.label}`}>{field.label}</label>
            {field.multiline ? (
              <textarea id={`field-${field.label}`} value={field.value} onChange={(e) => updateField(field.label, e.target.value)} />
            ) : (
              <input id={`field-${field.label}`} value={field.value} onChange={(e) => updateField(field.label, e.target.value)} />
            )}
            <div className="citations" aria-label={`Sources for ${field.label}`}>
              {field.sources.map((source) => <span key={source}>{source}</span>)}
            </div>
            <div className={`evidence evidence-${field.state}`}><Icon size={15} /> {label}</div>
            <span className={`rail-node ${field.state}`} />
          </div>
        )
      })}
    </div>
  )
}

function EvidenceRail({
  filter,
  setFilter,
}: {
  filter: EvidenceState | 'all'
  setFilter: (filter: EvidenceState | 'all') => void
}) {
  const filters: Array<[EvidenceState | 'all', string, typeof CheckCircle2]> = [
    ['all', 'All fields', ClipboardList],
    ['supported', 'Supported', CheckCircle2],
    ['conflicting', 'Conflicting', CircleAlert],
    ['not-found', 'Not found', CircleMinus],
  ]

  return (
    <aside className="evidence-rail">
      <h3>Evidence rail</h3>
      <p>Filter the review by evidence state.</p>
      <div className="filter-list">
        {filters.map(([value, label, Icon]) => (
          <button className={filter === value ? 'selected' : ''} onClick={() => setFilter(value)} key={value}>
            <Icon size={16} /> {label}
          </button>
        ))}
      </div>
      <div className="legend">
        <h4>Source index</h4>
        <div><span>1</span><code>justice.gov/case-record</code></div>
        <div><span>2</span><code>apnews.com/profile</code></div>
        <div><span>3</span><code>britannica.com/biography</code></div>
      </div>
      <div className="guardrail">
        <ShieldCheck size={18} />
        <div><strong>Human review required</strong><span>Nothing is published automatically.</span></div>
      </div>
    </aside>
  )
}

function App() {
  const [sources, setSources] = useState(initialSources)
  const [fields, setFields] = useState(initialFields)
  const [analyzing, setAnalyzing] = useState(false)
  const [analyzed, setAnalyzed] = useState(true)
  const [saved, setSaved] = useState(false)
  const [filter, setFilter] = useState<EvidenceState | 'all'>('all')

  const conflictCount = useMemo(() => fields.filter((field) => field.state === 'conflicting').length, [fields])

  const analyze = () => {
    setAnalyzing(true)
    setAnalyzed(false)
    setSaved(false)
    window.setTimeout(() => {
      setAnalyzing(false)
      setAnalyzed(true)
    }, 1350)
  }

  return (
    <div className="app-shell">
      <Header />
      <Sidebar />
      <main>
        <Progress stage={saved ? 3 : analyzed ? 2 : analyzing ? 1 : 0} />
        <div className="workspace">
          <Intake sources={sources} setSources={setSources} analyzing={analyzing} onAnalyze={analyze} />
          <section className={`draft ${analyzing ? 'loading' : ''}`}>
            <div className="draft-heading">
              <div>
                <div className="draft-kicker"><PencilLine size={15} /> Generated draft · Review and edit</div>
                <h1>Alicia Monroe</h1>
              </div>
              <div className="review-summary"><CircleAlert size={16} /> {conflictCount} fields need review</div>
            </div>
            {analyzing ? (
              <div className="analysis-state">
                <LoaderCircle className="spin" size={35} />
                <h2>Comparing source evidence</h2>
                <p>Extracting facts, normalizing dates, and checking for conflicts.</p>
              </div>
            ) : (
              <DraftFields fields={fields} setFields={setFields} filter={filter} />
            )}
            <div className="draft-actions">
              <button className="primary-button save" onClick={() => setSaved(true)} disabled={analyzing}>
                {saved ? <CheckCircle2 size={17} /> : <FilePlus2 size={17} />}
                {saved ? 'Draft saved' : 'Save as WordPress draft'}
                {!saved && <ChevronDown size={16} />}
              </button>
              <button className="secondary-button"><ExternalLink size={16} /> Preview draft</button>
              <span className="last-run">Last analyzed just now</span>
              <button className="text-button" onClick={analyze}><RefreshCw size={15} /> Re-run</button>
            </div>
            {saved && (
              <div className="saved-toast" role="status">
                <CheckCircle2 size={19} />
                <div><strong>WordPress draft created</strong><span>SCF fields and source metadata are ready for editorial review.</span></div>
              </div>
            )}
          </section>
          <EvidenceRail filter={filter} setFilter={setFilter} />
        </div>
      </main>
    </div>
  )
}

export default App
