import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import {
  Sparkles, Bot, Cpu, Brain, ArrowRight, CheckCircle,
  Zap, Network, MessageSquare, Layers, Code2, Globe,
  BarChart3, Shield, Workflow, Settings, Cog, LineChart, PieChart
} from 'lucide-react';
import { Button } from '../components/ui/button';

/* ─── Service Data ─────────────────────────────────────── */
const services = [
  {
    id: 'agentic-ai',
    icon: Network,
    accentIcon: Workflow,
    tag: 'Agentic AI Development',
    tagline: 'Autonomous Systems That Think & Act',
    headline: 'Agentic AI Development',
    description:
      'We design and build autonomous AI agents that can perceive, reason, plan, and act — going far beyond simple automation. Our agentic AI solutions are capable of executing complex multi-step tasks, making decisions independently, adapting to changing conditions, and collaborating with other agents to complete end-to-end workflows without constant human intervention.',
    detail:
      'Whether you need an agent that manages business processes, coordinates information across platforms, monitors and responds to real-time events, or executes research and reporting pipelines, we engineer custom agentic systems tailored to your objectives. We work with leading agent frameworks, tool-use patterns, memory architectures, and orchestration layers to create agents that are reliable, scalable, and aligned with your operational needs.',
    capabilities: [
      'Multi-agent orchestration & coordination',
      'Tool-use and function-calling agents',
      'Long-horizon task planning & execution',
      'Retrieval-Augmented Generation (RAG) pipelines',
      'Real-time event-driven agent loops',
      'Custom memory & context management',
    ],
    useCases: ['Process Automation', 'Research Agents', 'Decision Support', 'Workflow Intelligence'],
    gradient: 'from-teal-500/20 to-cyan-500/20',
    border: 'border-teal-500/30',
    hoverBorder: 'hover:border-teal-400/60',
    iconBg: 'from-teal-500/30 to-cyan-500/30',
    tagColor: 'text-teal-300',
    tagBg: 'bg-teal-500/15 border-teal-500/30',
  },
  {
    id: 'generative-ai',
    icon: Brain,
    accentIcon: Cpu,
    tag: 'Generative AI',
    tagline: 'Intelligent Content, Code & Creativity',
    headline: 'Generative AI Solutions',
    description:
      'We build powerful generative AI applications that unlock new capabilities across text, code, images, audio, and structured data. Leveraging state-of-the-art large language models, multimodal AI systems, and custom-trained models, we help organisations move from experimenting with AI to deploying it at the heart of their products and operations.',
    detail:
      'Our generative AI services cover the full spectrum — from prompt engineering and fine-tuning to building production-grade AI pipelines integrated into your existing systems. We help you adopt the right models, design effective generation strategies, ensure output quality and safety, and scale your AI capabilities in a way that is practical, cost-efficient, and built for long-term growth.',
    capabilities: [
      'LLM integration & fine-tuning',
      'Multimodal AI (text, image, audio)',
      'Custom prompt engineering & optimization',
      'AI content generation pipelines',
      'Summarization & information extraction',
      'Code generation & developer tools',
    ],
    useCases: ['Content Generation', 'Data Extraction', 'Code Assistance', 'AI-Powered Products'],
    gradient: 'from-violet-500/20 to-purple-500/20',
    border: 'border-violet-500/30',
    hoverBorder: 'hover:border-violet-400/60',
    iconBg: 'from-violet-500/30 to-purple-500/30',
    tagColor: 'text-violet-300',
    tagBg: 'bg-violet-500/15 border-violet-500/30',
  },
  {
    id: 'ai-assistants',
    icon: MessageSquare,
    accentIcon: Bot,
    tag: 'AI Assistants',
    tagline: 'Intelligent Conversations, Real Outcomes',
    headline: 'AI Assistants & Conversational AI',
    description:
      'We design and develop intelligent AI assistants that go beyond scripted chatbots — assistants that understand context, handle complex queries, maintain conversation history, and deliver genuinely useful responses. Our AI assistants are built to represent your brand, serve your users, and integrate seamlessly into your product ecosystem across web, mobile, and messaging platforms.',
    detail:
      'From customer-facing support bots to internal knowledge assistants, productivity tools, and domain-specific experts, we build assistants that are tailored to your specific use case. We handle everything from backend AI architecture and conversation design to API integration, voice support, multilingual capabilities, and continuous improvement based on user feedback and real interactions.',
    capabilities: [
      'Context-aware conversational AI',
      'Knowledge base integration & Q&A',
      'Multilingual & voice-enabled assistants',
      'CRM, ERP & third-party integrations',
      'Feedback loops & continuous learning',
      'Custom personality & brand alignment',
    ],
    useCases: ['Customer Support', 'Internal Helpdesk', 'Sales Enablement', 'Productivity Tools'],
    gradient: 'from-emerald-500/20 to-teal-500/20',
    border: 'border-emerald-500/30',
    hoverBorder: 'hover:border-emerald-400/60',
    iconBg: 'from-emerald-500/30 to-teal-500/30',
    tagColor: 'text-emerald-300',
    tagBg: 'bg-emerald-500/15 border-emerald-500/30',
  },
  {
    id: 'ai-automation',
    icon: Cog,
    accentIcon: Settings,
    tag: 'AI Automation',
    tagline: 'Streamline Operations With Intelligent Automation',
    headline: 'AI Automation Solutions',
    description:
      'We build intelligent automation systems that go beyond traditional rule-based workflows. Our AI automation solutions combine the power of machine learning, natural language processing, and agentic reasoning to automate complex, multi-step business processes end-to-end — reducing manual effort, eliminating bottlenecks, and accelerating execution across your entire organisation.',
    detail:
      'From automating repetitive back-office tasks to orchestrating cross-platform workflows involving APIs, databases, third-party tools, and communication channels, we design automation pipelines that are context-aware, adaptive, and built for scale. Whether you need intelligent document processing, automated data pipelines, self-healing IT workflows, or AI-driven scheduling and dispatch, we engineer solutions that learn from data, handle exceptions gracefully, and continuously improve over time.',
    capabilities: [
      'End-to-end business process automation',
      'Intelligent document processing & extraction',
      'API orchestration & system integration',
      'AI-powered scheduling & resource allocation',
      'Self-healing workflows & exception handling',
      'Real-time monitoring & adaptive optimization',
    ],
    useCases: ['Operations Automation', 'Document Processing', 'Data Pipelines', 'IT Workflow Automation'],
    gradient: 'from-amber-500/20 to-orange-500/20',
    border: 'border-amber-500/30',
    hoverBorder: 'hover:border-amber-400/60',
    iconBg: 'from-amber-500/30 to-orange-500/30',
    tagColor: 'text-amber-300',
    tagBg: 'bg-amber-500/15 border-amber-500/30',
  },
  {
    id: 'ai-data-insights',
    icon: LineChart,
    accentIcon: PieChart,
    tag: 'Data Insights & Dashboards',
    tagline: 'Turn Raw Data Into Strategic Intelligence',
    headline: 'AI-Powered Data Insights & Dashboard Solutions',
    description:
      'We build intelligent data analytics platforms and interactive dashboards that transform raw, scattered data into clear, actionable business intelligence. Our AI-powered solutions go beyond static reports — they surface hidden patterns, generate predictive insights, and present complex information through intuitive, real-time visualisations that empower faster, smarter decision-making at every level of your organisation.',
    detail:
      'Whether you need executive dashboards that consolidate KPIs across departments, AI-driven anomaly detection that flags issues before they escalate, predictive models that forecast trends and outcomes, or natural language interfaces that let anyone query data conversationally — we design and engineer the full stack. We connect to your existing data sources, clean and structure your pipelines, apply machine learning where it adds real value, and deliver polished, production-grade dashboards and reporting systems tailored to your workflows.',
    capabilities: [
      'AI-driven analytics & pattern recognition',
      'Real-time interactive dashboards & visualisations',
      'Predictive modelling & trend forecasting',
      'Automated reporting & data storytelling',
      'Natural language data querying (Ask-your-data)',
      'Data pipeline design & integration',
    ],
    useCases: ['Executive Dashboards', 'Predictive Analytics', 'Automated Reporting', 'Data-Driven Strategy'],
    gradient: 'from-sky-500/20 to-indigo-500/20',
    border: 'border-sky-500/30',
    hoverBorder: 'hover:border-sky-400/60',
    iconBg: 'from-sky-500/30 to-indigo-500/30',
    tagColor: 'text-sky-300',
    tagBg: 'bg-sky-500/15 border-sky-500/30',
  },
];

/* ─── Why Choose Us ────────────────────────────────────── */
const reasons = [
  { icon: Zap, title: 'Research-Driven Execution', desc: 'We combine deep AI research thinking with practical product execution — so every solution we build is both innovative and production-ready.' },
  { icon: Layers, title: 'End-to-End Delivery', desc: 'From architecture design and model selection to integration, deployment, and iteration — we own the full delivery cycle.' },
  { icon: Code2, title: 'Custom-Built for You', desc: 'No generic templates. Every AI system we build is designed specifically around your use case, data, and business goals.' },
  { icon: Shield, title: 'Responsible AI First', desc: 'We build with safety, fairness, and transparency in mind — ensuring your AI systems are trustworthy and aligned with your values.' },
  { icon: Globe, title: 'Scalable by Design', desc: 'Our solutions are architected to grow with you — from prototype to production to enterprise-scale without rebuilding from scratch.' },
  { icon: BarChart3, title: 'Measurable Impact', desc: 'We focus on outcomes that matter — efficiency gains, cost savings, revenue growth, and user satisfaction you can actually measure.' },
];

/* ─── Component ────────────────────────────────────────── */
const ServicesPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900/50 to-slate-950">
      <Navbar />

      {/* ── Hero ── */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900/40 to-slate-950" />
        <div className="absolute top-1/4 -left-48 w-[500px] h-[500px] bg-teal-500/8 rounded-full blur-3xl" />
        <div className="absolute top-1/3 right-0 w-[400px] h-[400px] bg-violet-500/8 rounded-full blur-3xl" />

        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-teal-500/15 border border-teal-500/30 backdrop-blur-sm mb-8">
            <Sparkles className="w-4 h-4 text-teal-400" />
            <span className="text-sm font-light text-teal-300">What We Build</span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-light text-white mb-4">
            Our{' '}
            <span className="bg-gradient-to-r from-teal-400 to-teal-300 bg-clip-text text-transparent">
              Services
            </span>
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-teal-400 to-teal-600 mx-auto mb-8" />

          <p className="text-xl md:text-2xl font-light text-gray-200 mb-6">
            Turning Advanced AI Into Real-World Solutions
          </p>
          <p className="max-w-3xl mx-auto text-lg text-gray-300 font-light leading-relaxed">
            At Prasadika AI, we specialise in building intelligent, autonomous, and conversational AI systems that
            transform how businesses operate, create, and serve their users. We don't just consult on AI — we build it.
          </p>
        </div>
      </section>

      {/* ── Divider ── */}
      <div className="max-w-5xl mx-auto px-6">
        <div className="h-px bg-gradient-to-r from-transparent via-teal-500/40 to-transparent" />
      </div>

      {/* ── Services ── */}
      <section className="relative py-20 lg:py-28">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 space-y-20">
          {services.map((svc, index) => (
            <div
              key={svc.id}
              className={`group bg-slate-800/60 backdrop-blur-xl border ${svc.border} ${svc.hoverBorder} rounded-3xl p-8 lg:p-12 transition-all duration-500 hover:shadow-2xl hover:shadow-teal-500/10 hover:-translate-y-1`}
            >
              {/* Top row */}
              <div className="flex flex-col lg:flex-row lg:items-start gap-8 mb-10">
                {/* Icon */}
                <div className={`flex-shrink-0 w-20 h-20 bg-gradient-to-br ${svc.iconBg} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  <svc.icon className="w-10 h-10 text-white/80" />
                </div>

                {/* Heading block */}
                <div className="flex-1">
                  <div className={`inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-opacity-20 border ${svc.tagBg} mb-3`}>
                    <svc.accentIcon className={`w-3.5 h-3.5 ${svc.tagColor}`} />
                    <span className={`text-xs font-light ${svc.tagColor}`}>{svc.tag}</span>
                  </div>
                  <h2 className="text-3xl md:text-4xl font-light text-white mb-2">{svc.headline}</h2>
                  <p className={`text-lg font-light ${svc.tagColor} mb-4`}>{svc.tagline}</p>
                  <p className="text-gray-200 font-light leading-relaxed text-base lg:text-lg">{svc.description}</p>
                </div>
              </div>

              {/* Detail */}
              <p className="text-gray-300 font-light leading-relaxed mb-10 text-base lg:text-lg">
                {svc.detail}
              </p>

              {/* Capabilities + Use Cases */}
              <div className="grid md:grid-cols-2 gap-8">
                {/* Capabilities */}
                <div>
                  <h3 className="text-base font-light text-white mb-5 flex items-center space-x-2">
                    <span className={`w-1.5 h-5 rounded-full bg-gradient-to-b ${svc.iconBg}`} />
                    <span>Core Capabilities</span>
                  </h3>
                  <div className="space-y-3">
                    {svc.capabilities.map((cap, i) => (
                      <div key={i} className="flex items-start space-x-3">
                        <CheckCircle className={`w-4 h-4 mt-0.5 flex-shrink-0 ${svc.tagColor}`} />
                        <p className="text-gray-200 font-light text-sm">{cap}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Use Cases */}
                <div>
                  <h3 className="text-base font-light text-white mb-5 flex items-center space-x-2">
                    <span className={`w-1.5 h-5 rounded-full bg-gradient-to-b ${svc.iconBg}`} />
                    <span>Common Use Cases</span>
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {svc.useCases.map((uc, i) => (
                      <span
                        key={i}
                        className={`px-4 py-2 bg-slate-900/60 border ${svc.border} rounded-xl text-sm font-light ${svc.tagColor}`}
                      >
                        {uc}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Divider ── */}
      <div className="max-w-5xl mx-auto px-6">
        <div className="h-px bg-gradient-to-r from-transparent via-teal-500/40 to-transparent" />
      </div>

      {/* ── Why Prasadika AI ── */}
      <section className="relative py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-4xl md:text-5xl font-light text-white mb-4">
              Why{' '}
              <span className="bg-gradient-to-r from-teal-400 to-teal-300 bg-clip-text text-transparent">
                Prasadika AI
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-teal-400 to-teal-600 mx-auto mb-6" />
            <p className="text-gray-200 font-light max-w-2xl mx-auto">
              We are not just an AI service provider — we are a product-thinking, research-driven team that builds AI the right way.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reasons.map((r, i) => (
              <div
                key={i}
                className="group bg-slate-800/70 backdrop-blur-sm border border-teal-500/25 rounded-xl p-6 hover:border-teal-500/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-teal-500/20"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-teal-500/30 to-teal-600/30 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <r.icon className="w-6 h-6 text-teal-300" />
                </div>
                <h3 className="text-lg font-light text-white mb-3">{r.title}</h3>
                <p className="text-gray-200 font-light leading-relaxed text-sm">{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Divider ── */}
      <div className="max-w-5xl mx-auto px-6">
        <div className="h-px bg-gradient-to-r from-transparent via-teal-500/40 to-transparent" />
      </div>

      {/* ── CTA ── */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-teal-500/8 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto px-6 lg:px-8 text-center">
          <div className="bg-slate-800/70 backdrop-blur-xl border border-teal-500/30 rounded-3xl p-10 lg:p-16 hover:border-teal-500/60 transition-all duration-500 hover:shadow-2xl hover:shadow-teal-500/20">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-gradient-to-br from-teal-500/30 to-teal-600/30 rounded-full flex items-center justify-center animate-pulse">
                <Sparkles className="w-10 h-10 text-teal-300" />
              </div>
            </div>

            <h2 className="text-4xl md:text-5xl font-light text-white mb-4">
              Ready to{' '}
              <span className="bg-gradient-to-r from-teal-400 to-teal-300 bg-clip-text text-transparent">
                Get Started?
              </span>
            </h2>
            <p className="text-lg text-gray-200 font-light mb-10">
              Tell us about your challenge and let's build something remarkable together.
            </p>

            <Link to="/contact">
              <Button
                size="lg"
                className="bg-gradient-to-r from-teal-500 to-teal-700 hover:from-teal-400 hover:to-teal-600 text-white font-normal px-10 py-6 text-lg rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-teal-500/50 group"
              >
                Talk to Us
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ServicesPage;
