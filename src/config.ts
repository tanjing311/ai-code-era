// ============================================================
// Site Configuration
// ============================================================

export interface SiteConfig {
  language: string;
  brandName: string;
}

export const siteConfig: SiteConfig = {
  language: "zh-CN",
  brandName: "AI代码纪元",
};

// ============================================================
// Navigation
// ============================================================

export interface NavLink {
  label: string;
  href: string;
}

export interface NavigationConfig {
  links: NavLink[];
  ctaText: string;
}

export const navigationConfig: NavigationConfig = {
  links: [
    { label: "核心事件", href: "#curriculum" },
    { label: "技术演进", href: "#cinematic" },
    { label: "里程碑", href: "#alumni" },
  ],
  ctaText: "探索时间线",
};

// ============================================================
// Hero
// ============================================================

export interface HeroConfig {
  title: string;
  subtitleLine1: string;
  subtitleLine2: string;
  ctaText: string;
}

export const heroConfig: HeroConfig = {
  title: "AI代码纪元",
  subtitleLine1: "追踪2025-2026年Anthropic与OpenAI在代码生成模型及智能体领域的突破性进展",
  subtitleLine2: "从Claude Code到ChatGPT Codex，见证编程范式的变革",
  ctaText: "浏览时间线",
};

// ============================================================
// Capabilities (Curriculum section)
// ============================================================

export interface CapabilityItem {
  title: string;
  slug: string;
  description: string;
  image: string;
}

export interface CapabilitiesConfig {
  sectionLabel: string;
  items: CapabilityItem[];
}

export const capabilitiesConfig: CapabilitiesConfig = {
  sectionLabel: "核心事件",
  items: [
    {
      title: "Claude Code更新",
      slug: "claude-code-update",
      description: "Anthropic于2025年初发布Claude Code重大更新，将自然语言编程推向新高度。开发者可以通过对话方式直接操控代码库，实现从需求描述到完整功能的端到端代码生成，标志着AI辅助编程进入-agent驱动的全新阶段。",
      image: "images/capability-1.jpg",
    },
    {
      title: "ChatGPT Codex",
      slug: "chatgpt-codex-update",
      description: "OpenAI在2025年推出Codex模型的全面升级版本，深度融合了GPT架构与专门的代码理解能力。新版Codex不仅支持更长的上下文窗口，还能在复杂多文件项目中进行跨模块推理，大幅提升了大型软件工程的自动化程度。",
      image: "images/capability-2.jpg",
    },
    {
      title: "OpenClaw爆火",
      slug: "openclaw-viral",
      description: "2025年中期，开源代码生成工具OpenClaw在社区迅速走红。这款基于开放权重的模型以其接近商业产品的代码质量和完全免费的开源特性，吸引了全球数百万开发者，成为GitHub上增长最快的AI编程项目之一。",
      image: "images/capability-3.jpg",
    },
    {
      title: "Managed Agents",
      slug: "claude-managed-agents",
      description: "Anthropic于2026年初发布Claude Managed Agents，这是业界首个企业级的自主AI代理平台。该服务允许组织部署能够在代码库中自主执行任务的AI代理，从Bug修复到功能开发，实现了真正意义上的AI软件工程师。",
      image: "images/capability-4.jpg",
    },
  ],
};

// ============================================================
// Capability Detail (sub-pages)
// ============================================================

export interface CapabilityDetailData {
  title: string;
  subtitle: string;
  paragraphs: string[];
}

export interface CapabilityDetailConfig {
  sectionLabel: string;
  backLinkText: string;
  prevLabel: string;
  nextLabel: string;
  notFoundText: string;
  capabilities: Record<string, CapabilityDetailData>;
}

export const capabilityDetailConfig: CapabilityDetailConfig = {
  sectionLabel: "事件详情",
  backLinkText: "返回首页",
  prevLabel: "上一个",
  nextLabel: "下一个",
  notFoundText: "未找到该事件。",
  capabilities: {
    "claude-code-update": {
      title: "Claude Code重大更新",
      subtitle: "Anthropic重新定义AI辅助编程体验",
      paragraphs: [
        "2025年初，Anthropic发布了Claude Code的重大版本更新，这是该公司在开发者工具领域的里程碑式进展。新版Claude Code不仅继承了Claude系列模型强大的自然语言理解能力，更引入了全新的Agent架构，使其能够在开发者的代码库中自主导航、理解和修改代码。",
        "此次更新的核心亮点包括：深度代码库索引功能，支持对数百万行代码的实时检索与理解；多步骤任务执行能力，AI可以分解复杂需求并逐一完成；以及与主流IDE的无缝集成，开发者无需切换工具即可获得AI辅助。这些功能使得Claude Code从单纯的代码补全工具进化为真正的编程伙伴。",
        "市场反应极为热烈。发布首周，Claude Code的活跃用户增长超过300%，被多家科技媒体评为\"2025年最具影响力的开发者工具\"。更重要的是，Anthropic同步开放了Claude Code的API，允许第三方开发者构建定制化的编程工作流，进一步扩展了其生态系统。",
      ],
    },
    "chatgpt-codex-update": {
      title: "ChatGPT Codex全面升级",
      subtitle: "OpenAI打造最强大的代码生成模型",
      paragraphs: [
        "2025年，OpenAI对Codex模型进行了全面重构，推出了基于新一代架构的ChatGPT Codex。这款模型在HumanEval和SWE-bench等权威代码评测基准上取得了突破性成绩，在多项指标上超越了此前的所有商业和开源模型。",
        "新版Codex的最大技术突破在于其超长的上下文理解能力。模型可以一次性处理多达500万token的代码库，能够在数十个文件之间建立关联，理解复杂的依赖关系和架构设计。这意味着开发者只需描述高级需求，Codex就能在整个项目范围内实施变更，而不仅限于单个文件的局部修改。",
        "OpenAI还将Codex深度整合进ChatGPT Plus和Enterprise服务中，用户可以直接在对话中让AI编写、调试和优化代码。同时推出的Codex CLI工具更是受到资深开发者的欢迎，它允许在终端环境中直接调用Codex的能力，实现了命令行与AI的无缝融合。",
      ],
    },
    "openclaw-viral": {
      title: "OpenClaw现象级爆火",
      subtitle: "开源社区迎来代码生成领域的Linux时刻",
      paragraphs: [
        "2025年中期，一款名为OpenClaw的开源代码生成工具在开发者社区掀起风暴。由一群前Meta和Google工程师发起的这个项目，基于完全开放的权重和训练数据，提供了可媲美顶级商业产品的代码生成质量，却在开源协议下完全免费。",
        "OpenClaw的成功源于其独特的社区驱动模式。项目采用模块化的架构设计，允许开发者根据特定编程语言或框架进行微调贡献。短短三个月内，社区就贡献了超过50种编程语言的专用适配器，从主流的Python、JavaScript到小众的Rust、Zig，覆盖了几乎所有现代开发场景。",
        "到2025年底，OpenClaw在GitHub上获得超过15万星标，成为该平台历史上增长最快的AI项目之一。众多科技巨头也开始在其内部采用OpenClaw，包括多家曾在内部开发类似工具的跨国公司。OpenClaw的崛起证明了开源模式在AI时代的强大生命力，也为整个行业的民主化进程树立了标杆。",
      ],
    },
    "claude-managed-agents": {
      title: "Claude Managed Agents发布",
      subtitle: "Anthropic推出企业级自主AI代理平台",
      paragraphs: [
        "2026年初，Anthropic正式推出Claude Managed Agents，这是全球首个面向企业市场的自主AI软件开发代理服务。与此前需要人类持续指导的AI编程工具不同，Managed Agents能够在获得初始任务描述后独立工作数小时甚至数天，自主完成从需求分析、架构设计到代码实现和测试的完整软件工程流程。",
        "该平台的核心技术是Anthropic最新研发的Agent Orchestration Layer（代理编排层），它能够在多个专门的AI代理之间协调任务，包括代码分析代理、架构设计代理、测试生成代理和文档编写代理。这些代理可以并行工作，并通过共享的代码表示空间进行协作，确保产出的一致性和质量。",
        "早期采用者包括多家Fortune 500企业的工程团队。据报道，使用Managed Agents后，某些类型的软件开发任务效率提升了10倍以上，特别是在遗留系统维护和重复性代码迁移等场景。Anthropic还推出了严格的审计和合规框架，确保AI代理的所有操作都可追溯、可审查，满足了金融行业和医疗行业等对合规性要求极高的客户需求。",
      ],
    },
  },
};

// ============================================================
// Architecture (CinematicVision section)
// ============================================================

export interface ArchitectureConfig {
  sectionLabel: string;
  videoPath: string;
  title: string;
  description: string;
}

export const architectureConfig: ArchitectureConfig = {
  sectionLabel: "技术演进",
  videoPath: "/videos/cinematic-vision.mp4",
  title: "从代码补全到自主代理：AI编程的范式转变",
  description: "2025至2026年间，代码生成AI经历了从简单的自动补全工具到能够独立规划和执行复杂开发任务的自主代理的惊人进化。Anthropic和OpenAI两大巨头的竞争加速了技术的迭代，而OpenClaw等开源项目的崛起则为整个行业注入了创新的活力。这一年半的进展，超越了此前十年的总和。",
};

// ============================================================
// Research (AlumniArchives section)
// ============================================================

export interface ResearchProject {
  title: string;
  year: string;
  discipline: string;
  image: string;
}

export interface ResearchConfig {
  sectionLabel: string;
  projects: ResearchProject[];
}

export const researchConfig: ResearchConfig = {
  sectionLabel: "里程碑",
  projects: [
    {
      title: "Claude 3.5 Sonnet发布",
      year: "2025",
      discipline: "Anthropic",
      image: "images/research-1.jpg",
    },
    {
      title: "Claude Code Beta测试",
      year: "2025",
      discipline: "Anthropic",
      image: "images/research-2.jpg",
    },
    {
      title: "Codex v2架构升级",
      year: "2025",
      discipline: "OpenAI",
      image: "images/research-3.jpg",
    },
    {
      title: "GPT-5代码能力突破",
      year: "2025",
      discipline: "OpenAI",
      image: "images/research-4.jpg",
    },
    {
      title: "OpenClaw v1.0发布",
      year: "2025",
      discipline: "开源社区",
      image: "images/research-1.jpg",
    },
    {
      title: "OpenClaw社区破10万星",
      year: "2025",
      discipline: "开源社区",
      image: "images/research-2.jpg",
    },
    {
      title: "Claude Code企业版",
      year: "2025",
      discipline: "Anthropic",
      image: "images/research-3.jpg",
    },
    {
      title: "Codex CLI工具发布",
      year: "2025",
      discipline: "OpenAI",
      image: "images/research-4.jpg",
    },
    {
      title: "OpenClaw企业适配",
      year: "2026",
      discipline: "开源社区",
      image: "images/research-1.jpg",
    },
    {
      title: "Managed Agents预览",
      year: "2026",
      discipline: "Anthropic",
      image: "images/research-2.jpg",
    },
    {
      title: "GPT-6编程基准登顶",
      year: "2026",
      discipline: "OpenAI",
      image: "images/research-3.jpg",
    },
    {
      title: "Managed Agents正式上线",
      year: "2026",
      discipline: "Anthropic",
      image: "images/research-4.jpg",
    },
  ],
};

// ============================================================
// Footer
// ============================================================

export interface FooterLinkColumn {
  title: string;
  links: string[];
}

export interface FooterBottomLink {
  label: string;
  href: string;
}

export interface FooterConfig {
  heading: string;
  columns: FooterLinkColumn[];
  copyright: string;
  bottomLinks: FooterBottomLink[];
}

export const footerConfig: FooterConfig = {
  heading: "AI代码纪元",
  columns: [
    {
      title: "主要事件",
      links: ["Claude Code更新", "ChatGPT Codex升级", "OpenClaw爆火", "Managed Agents"],
    },
    {
      title: "相关资源",
      links: ["Anthropic官网", "OpenAI官网", "OpenClaw GitHub", "技术报告"],
    },
  ],
  copyright: "\u00A9 2026 AI代码纪元. 仅供展示用途.",
  bottomLinks: [
    { label: "关于本站", href: "#" },
    { label: "数据来源", href: "#" },
  ],
};
