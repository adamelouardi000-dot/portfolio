import { ArrowRight, Activity, ShieldCheck, Database, LockKeyhole, Radio, TerminalSquare, Code2, Boxes, ChartNoAxesCombined, Network, FileCheck2 } from 'lucide-react'
import type { Locale, Project } from '../data/types'
import { publicAssetUrl } from '../lib/assets'

const flows: Record<string, [string, string, string]> = {
  'cybersentinel-ai': ['UNSW-NB15', 'Random Forest', 'SOC / SOAR'],
  'soc-audit-360': ['Logs', 'Wazuh SIEM', 'Alerts'],
  'ethical-hacking-project-10': ['AWS IAM', 'Access review', 'Remediation'],
  'pfa-cloud-security': ['Docker image', 'Kubernetes', 'Falco / Wazuh'],
  'geffe-cryptanalysis': ['LFSR × 3', 'Correlation', 'State recovery'],
  'smartcity-audit': ['IoT network', 'Security audit', 'Controls'],
  'kawkab-grc': ['Assets', 'Risk assessment', 'Treatment'],
  'linuxsec-lab': ['Linux host', 'Log analysis', 'Hardening'],
  'pfa-devsecops': ['Source code', 'Security scans', 'Docker image'],
  'app33': ['React', 'Firebase / RBAC', 'Docker'],
  'dentaltech': ['Patients', 'Application', 'Data'],
  'network-monitoring': ['Network probes', 'Latency / Loss', 'Monitoring'],
  'zabbix': ['Hosts', 'Zabbix', 'Monitoring'],
  'linux-server': ['RAID / LVM', 'Linux services', 'Access control'],
  'site-to-site-vpn': ['Site A', 'VPN tunnel', 'Site B'],
  'web-security': ['Web application', 'Assessment', 'Hardening'],
  'restaurant': ['Menu', 'Orders', 'Customers'],
  'energy-ml': ['Data', 'ML models', 'Classification'],
  'rsa': ['RSA modulus', 'Factorization', 'Analysis'],
  'tls': ['Client', 'TLS handshake', 'Server'],
  'kasbah': ['Incident', 'Crisis response', 'Review'],
}
const symbols = {network: Network, devsecops: Boxes, cryptography: LockKeyhole, grc: FileCheck2, lab: TerminalSquare, development: Code2}
const labels = {network:'NETWORK SECURITY',devsecops:'CLOUD & DEVSECOPS',cryptography:'CRYPTANALYSIS',grc:'RISK & GOVERNANCE',lab:'SECURITY LAB',development:'DEVELOPMENT'}
const metrics: Record<string, { value: string; label: string }[]> = {
  'cybersentinel-ai': [{value:'97.33%',label:'Recall · Red Team'},{value:'900',label:'Network flows'}],
  'pfa-cloud-security': [{value:'9 → 4',label:'Critical CVEs · Trivy'},{value:'181',label:'CIS checks'}],
  'geffe-cryptanalysis': [{value:'48,825',label:'Experimental cases'},{value:'23 bits',label:'Unique state identification'}],
}

export function ProjectVisual({ project, locale, detail = false }: { project: Project; locale: Locale; detail?: boolean }) {
  const fr = locale === 'fr'
  const first = project.screenshots[0]
  const image = first && publicAssetUrl(first.src)
  const Symbol = symbols[project.category]
  const flow = flows[project.id] ?? [project.technologies[0] ?? 'Inputs', project.technologies[1] ?? 'Analysis', project.technologies[2] ?? 'Review']
  const stats = metrics[project.id]
  return <div className={`project-visual project-visual-${project.category} project-screen ${image ? 'project-screen-real' : ''} ${detail ? 'project-screen-detail' : ''}`}>
    {image && !detail ? <><img src={image} alt={first.alt[locale]} loading="lazy" /><span className="project-screen-label">{fr ? 'VISUEL DU PROJET' : 'PROJECT VISUAL'}</span></> :
    <div className="project-screen-window">
      <div className="project-screen-top"><div className="project-screen-dots"><i/><i/><i/></div><span>{labels[project.category]}</span><Activity size={12}/></div>
      <div className="project-screen-main">
        <div className="project-screen-heading"><Symbol size={20}/><strong>{project.title[locale]}</strong></div>
        <div className="project-screen-flow">
          <div><Database size={17}/><span>{flow[0]}</span></div><ArrowRight size={13}/>
          <div><Symbol size={18}/><span>{flow[1]}</span></div><ArrowRight size={13}/>
          <div><ShieldCheck size={17}/><span>{flow[2]}</span></div>
        </div>
        {stats ? <div className="project-screen-metrics">{stats.map(stat=><div key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}</div> :
        <div className="project-screen-tools"><Radio size={12}/>{project.technologies.slice(0,3).join(' · ') || (fr ? 'Concept de projet' : 'Project concept')}<ChartNoAxesCombined size={13}/></div>}
      </div>
      <span className="project-screen-label">{fr ? 'MAQUETTE ILLUSTRATIVE · PAS UNE CAPTURE RÉELLE' : 'ILLUSTRATIVE MOCKUP · NOT A REAL SCREENSHOT'}</span>
    </div>}
  </div>
}
