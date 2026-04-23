import { ClipboardCheck, FileText, Calendar, CheckCircle } from 'lucide-react'
import './Process.css'

const steps = [
  {
    icon: ClipboardCheck,
    number: '01',
    title: 'Free Inspection',
    description: 'Schedule online or call us. No obligation inspection where we assess your roof condition and identify any issues.'
  },
  {
    icon: FileText,
    number: '02',
    title: 'Honest Quote',
    description: 'Receive a detailed estimate with itemized pricing. No hidden fees, no pressure tactics — just honest information.'
  },
  {
    icon: Calendar,
    number: '03',
    title: 'Fast Scheduling',
    description: 'Once you approve, we book your project. In most cases, we can start within 3-5 business days of your approval.'
  },
  {
    icon: CheckCircle,
    number: '04',
    title: 'Quality Completion',
    description: 'Our crew completes the work with precision. We walk through everything together before considering the job done.'
  }
]

export default function Process() {
  return (
    <section id="process" className="section process-section">
      <div className="container">
        <div className="section-header animate-on-scroll">
          <span className="section-label">How It Works</span>
          <h2 className="section-title">Our Simple Process</h2>
          <p className="section-subtitle">
            From first call to final inspection, we make every step seamless
          </p>
        </div>

        <div className="process-timeline">
          <div className="timeline-line" />
          {steps.map((step, index) => (
            <div key={index} className="process-step animate-on-scroll" style={{ animationDelay: `${index * 0.15}s` }}>
              <div className="step-number">{step.number}</div>
              <div className="step-icon">
                <step.icon size={28} strokeWidth={1.5} />
              </div>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-description">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}