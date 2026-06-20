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
  { label: 'Content type', value: 'Long-form guide', sources: [1, 2], state: 'supported' },
  { label: 'Primary keyword', value: 'sustainable packaging', sources: [1, 3], state: 'supported' },
  { label: 'Search intent', value: 'Commercial research', sources: [2, 3], state: 'supported' },
  { label: 'Target audience', value: 'E-commerce and operations teams', sources: [1, 2], state: 'supported' },
  { label: 'Suggested title', value: 'A Practical Guide to Sustainable Packaging in 2026', sources: [1, 2, 3], state: 'supported' },
  { label: 'SEO title', value: 'Sustainable Packaging Guide for Growing Brands', sources: [1, 3], state: 'supported' },
  {
    label: 'Meta description',
    value: 'Compare sustainable packaging materials, costs, certifications, and practical rollout steps for a growing e-commerce brand.',
    sources: [1, 2, 3],
    state: 'supported',
    multiline: true,
  },
  { label: 'Recommended length', value: '1,600-1,900 words', sources: [2], state: 'supported' },
  { label: 'Key statistic', value: '74% of consumers say they will pay more for sustainable packaging.', sources: [1], state: 'conflicting' },
  {
    label: 'Article outline',
    value: 'Why packaging matters; material options; certification checklist; cost comparison; rollout plan; measurement and reporting.',
    sources: [1, 2, 3],
    state: 'supported',
    multiline: true,
  },
  {
    label: 'Opening paragraph',
    value: 'Packaging decisions now affect cost, customer trust, and environmental reporting. The right approach balances material impact with durability, supply reliability, and a realistic budget.',
    sources: [1, 2],
    state: 'supported',
    multiline: true,
  },
  { label: 'Certification note', value: 'FSC and compostability claims require supplier documentation.', sources: [2, 3], state: 'supported' },
  { label: 'Unverified claim', value: 'Bioplastics always reduce total emissions.', sources: [], state: 'not-found' },
  { label: 'Call to action', value: 'Audit your current packaging and shortlist two testable alternatives.', sources: [2], state: 'supported' },
]

const initialSources = [
  'https://www.mckinsey.com/industries/paper-forest-products/packaging',
  'https://www.epa.gov/smm/sustainable-materials-management',
  'https://fsc.org/en/for-businesses/packaging',
]

const stateMeta = {
  supported: { label: 'Supported', Icon: CheckCircle2 },
  conflicting: { label: 'Review', Icon: CircleAlert },
  'not-found': { label: 'No source', Icon: CircleMinus },
}

function Sidebar() {
  const items = [
    [LayoutDashboard, 'Dashboard'],
    [ClipboardList, 'Content briefs'],
    [Archive, 'Media'],
    [FilePlus2, 'Pages'],
  ] as const

  return (
    <aside className="sidebar">
      <div className="sidebar-brand"><Menu size={21} /><strong>CitePress AI</strong></div>
      <nav aria-label="WordPress admin">
        {items.map(([Icon, label]) => (
          <button className="nav-item" key={label}><Icon size={18} /><span>{label}</span></button>
        ))}
        <button className="nav-item active"><Sparkles size={18} /><span>AI drafts</span></button>
        <div className="subnav"><button>All drafts</button><button className="selected">Add new</button><button>Settings</button></div>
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
      <div className="topbar-title"><ShieldCheck size={18} /> Source-backed WordPress workflow</div>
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
    ['Brief', 'Define topic and sources'],
    ['Analyze', 'Extract claims and SEO signals'],
    ['Review', 'Edit and verify evidence'],
    ['Publish', 'Save a WordPress draft'],
  ]

  return (
    <div className="progress" aria-label="Draft workflow">
      {stages.map(([name, detail], index) => (
        <div className={`progress-step ${stage >= index ? 'done' : ''}`} key={name}>
          <div className="progress-marker">{stage > index ? <Check size={15} /> : index + 1}</div>
          <strong>{name}</strong><span>{detail}</span>
        </div>
      ))}
    </div>
  )
}

function Intake({ topic, setTopic, sources, setSources, analyzing, onAnalyze }: {
  topic: string
  setTopic: (topic: string) => void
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
        <div><h2>Content brief</h2><p>Define the topic and add trusted reference sources.</p></div>
        <Gauge size={20} />
      </div>
      <label>Working title<input value={topic} onChange={(event) => setTopic(event.target.value)} /></label>
      <div className="field-label">Reference URLs</div>
      <div className="source-list">
        {sources.map((source, index) => (
          <div className="source-block" key={index}>
            <div className="source-row">
              <span className="source-number">{index + 1}</span>
              <div className="url-input">
                <Link2 size={15} />
                <input aria-label={`Source URL ${index + 1}`} value={source} onChange={(event) => updateSource(index, event.target.value)} />
                <ExternalLink size={15} />
              </div>
              <button className="icon-button" aria-label={`Remove source ${index + 1}`} onClick={() => setSources(sources.filter((_, sourceIndex) => sourceIndex !== index))}><Trash2 size={15} /></button>
            </div>
            <div className="source-status"><span><CheckCircle2 size={14} /> Ready to analyze</span><span>Public webpage</span></div>
          </div>
        ))}
      </div>
      <button className="secondary-button" onClick={() => setSources([...sources, ''])} disabled={sources.length >= 5}><Plus size={15} /> Add another source</button>
      <div className="options">
        <div className="field-label">Quality controls</div>
        <label className="check-row"><input type="checkbox" defaultChecked /><span><strong>Require source evidence</strong><small>Unsupported claims are clearly flagged.</small></span></label>
        <label className="check-row"><input type="checkbox" defaultChecked /><span><strong>Flag conflicting claims</strong><small>Disagreements stay visible for review.</small></span></label>
      </div>
      <button className="primary-button analyze" onClick={onAnalyze} disabled={analyzing || sources.some((source) => !source)}>
        {analyzing ? <LoaderCircle className="spin" size={17} /> : <Sparkles size={17} />}
        {analyzing ? 'Analyzing sources...' : 'Generate source-backed draft'}
      </button>
      <p className="helper">Interactive demo with seeded results. Production delivery connects to your WordPress site and chosen AI provider.</p>
    </section>
  )
}

function DraftFields({ fields, setFields, filter }: { fields: Field[]; setFields: (fields: Field[]) => void; filter: EvidenceState | 'all' }) {
  const visibleFields = filter === 'all' ? fields : fields.filter((field) => field.state === filter)
  const updateField = (label: string, value: string) => setFields(fields.map((field) => field.label === label ? { ...field, value } : field))

  if (!visibleFields.length) return <div className="analysis-state"><CircleMinus size={35} /><h2>No fields in this view</h2><p>Choose another evidence filter to continue reviewing.</p></div>

  return (
    <div className="fields">
      {visibleFields.map((field) => {
        const { Icon, label } = stateMeta[field.state]
        return (
          <div className={`field-row ${field.multiline ? 'multiline' : ''}`} key={field.label}>
            <label htmlFor={`field-${field.label}`}>{field.label}</label>
            {field.multiline
              ? <textarea id={`field-${field.label}`} value={field.value} onChange={(event) => updateField(field.label, event.target.value)} />
              : <input id={`field-${field.label}`} value={field.value} onChange={(event) => updateField(field.label, event.target.value)} />}
            <div className="citations" aria-label={`Sources for ${field.label}`}>{field.sources.map((source) => <span key={source}>{source}</span>)}</div>
            <div className={`evidence evidence-${field.state}`}><Icon size={15} /> {label}</div>
            <span className={`rail-node ${field.state}`} />
          </div>
        )
      })}
    </div>
  )
}

function EvidenceRail({ filter, setFilter, fields }: { filter: EvidenceState | 'all'; setFilter: (filter: EvidenceState | 'all') => void; fields: Field[] }) {
  const filters: Array<[EvidenceState | 'all', string, typeof CheckCircle2]> = [
    ['all', 'All fields', ClipboardList],
    ['supported', 'Supported', CheckCircle2],
    ['conflicting', 'Needs review', CircleAlert],
    ['not-found', 'No source', CircleMinus],
  ]

  return (
    <aside className="evidence-rail">
      <h3>Evidence review</h3><p>Filter fields by source confidence.</p>
      <div className="filter-list">
        {filters.map(([value, label, Icon]) => (
          <button className={filter === value ? 'selected' : ''} onClick={() => setFilter(value)} key={value}>
            <Icon size={16} /> {label}<span className="filter-count">{value === 'all' ? fields.length : fields.filter((field) => field.state === value).length}</span>
          </button>
        ))}
      </div>
      <div className="legend"><h4>Source index</h4><div><span>1</span><code>mckinsey.com/packaging</code></div><div><span>2</span><code>epa.gov/sustainable-materials</code></div><div><span>3</span><code>fsc.org/packaging</code></div></div>
      <div className="guardrail"><ShieldCheck size={18} /><div><strong>Human review required</strong><span>Nothing is published automatically.</span></div></div>
    </aside>
  )
}

function App() {
  const [topic, setTopic] = useState('Sustainable packaging for growing brands')
  const [sources, setSources] = useState(initialSources)
  const [fields, setFields] = useState(initialFields)
  const [analyzing, setAnalyzing] = useState(false)
  const [analyzed, setAnalyzed] = useState(true)
  const [saved, setSaved] = useState(false)
  const [filter, setFilter] = useState<EvidenceState | 'all'>('all')
  const reviewCount = useMemo(() => fields.filter((field) => field.state !== 'supported').length, [fields])

  const analyze = () => {
    setAnalyzing(true)
    setAnalyzed(false)
    setSaved(false)
    window.setTimeout(() => { setAnalyzing(false); setAnalyzed(true) }, 1100)
  }

  return (
    <div className="app-shell">
      <Header /><Sidebar />
      <main>
        <Progress stage={saved ? 3 : analyzed ? 2 : analyzing ? 1 : 0} />
        <div className="workspace">
          <Intake topic={topic} setTopic={setTopic} sources={sources} setSources={setSources} analyzing={analyzing} onAnalyze={analyze} />
          <section className={`draft ${analyzing ? 'loading' : ''}`}>
            <div className="draft-heading">
              <div><div className="draft-kicker"><PencilLine size={15} /> Generated brief - review and edit</div><h1>{topic || 'Untitled content brief'}</h1></div>
              <div className="review-summary"><CircleAlert size={16} /> {reviewCount} fields need review</div>
            </div>
            {analyzing
              ? <div className="analysis-state"><LoaderCircle className="spin" size={35} /><h2>Building the editorial brief</h2><p>Extracting claims, comparing evidence, and preparing SEO fields.</p></div>
              : <DraftFields fields={fields} setFields={setFields} filter={filter} />}
            <div className="draft-actions">
              <button className="primary-button save" onClick={() => setSaved(true)} disabled={analyzing}>{saved ? <CheckCircle2 size={17} /> : <FilePlus2 size={17} />}{saved ? 'Draft saved' : 'Save complete WordPress draft'}{!saved && <ChevronDown size={16} />}</button>
              <button className="secondary-button"><ExternalLink size={16} /> Preview draft</button>
              <span className="last-run">Last analyzed just now</span>
              <button className="text-button" onClick={analyze}><RefreshCw size={15} /> Re-run</button>
            </div>
            {saved && <div className="saved-toast" role="status"><CheckCircle2 size={19} /><div><strong>WordPress draft created</strong><span>Content fields, citations, and SEO metadata are ready for editorial review.</span></div></div>}
          </section>
          <EvidenceRail filter={filter} setFilter={setFilter} fields={fields} />
        </div>
      </main>
    </div>
  )
}

export default App
