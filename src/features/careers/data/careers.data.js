/*
 * careers.data.js
 * ------------------------------------------------------------------
 * Mock job openings. Later this file is replaced by a service that
 * calls your API (features/careers/services/careersService.js) and
 * returns the same shape, so no component has to change.
 *
 * Job shape:
 *  id, title, department (must match a key in DEPARTMENTS), emoji,
 *  location, type (Full-Time | Part-Time | Remote | Contract),
 *  level (Entry | Mid | Senior | Lead | Manager), salary (display text),
 *  featured (true = shown in "Featured Openings"), postedAgo,
 *  description, requirements[]
 *
 * To add a job: copy one object below and change the values.
 * ------------------------------------------------------------------
 */

export const JOBS = [
    {
        id: "senior-software-engineer",
        title: "Senior Software Engineer",
        department: "Engineering",
        emoji: "💻",
        location: "HQ – New York",
        type: "Full-Time",
        level: "Senior",
        salary: "$130,000 – $160,000",
        featured: true,
        postedAgo: "2 days ago",
        description:
            "Join our core platform team to build scalable systems serving millions of users. You'll lead technical design, mentor junior engineers, and ship impactful features in a fast-paced agile environment.",
        requirements: [
            "5+ years of experience",
            "React & Node.js proficiency",
            "System design skills",
            "CI/CD experience",
        ],
    },
    {
        id: "product-manager",
        title: "Product Manager",
        department: "Product",
        emoji: "🎯",
        location: "Remote",
        type: "Remote",
        level: "Mid",
        salary: "$110,000 – $135,000",
        featured: true,
        postedAgo: "4 days ago",
        description:
            "Drive product strategy and roadmap for our employee experience suite. Collaborate with design, engineering, and business stakeholders to deliver features people love.",
        requirements: [
            "3+ years in product management",
            "Data-driven decision making",
            "Strong stakeholder communication",
            "Experience with agile delivery",
        ],
    },
    {
        id: "marketing-manager",
        title: "Marketing Manager",
        department: "Marketing",
        emoji: "🚀",
        location: "Remote",
        type: "Remote",
        level: "Manager",
        salary: "$115,000 – $140,000",
        featured: true,
        postedAgo: "5 days ago",
        description:
            "Lead integrated marketing campaigns across digital, content, and brand channels. Manage a team of 4 marketers and own campaign performance from planning to reporting.",
        requirements: [
            "5+ years in marketing",
            "Team leadership experience",
            "Campaign analytics skills",
            "Strong brand storytelling",
        ],
    },
    {
        id: "ux-designer",
        title: "UX Designer",
        department: "Design",
        emoji: "🎨",
        location: "HQ – New York",
        type: "Full-Time",
        level: "Mid",
        salary: "$95,000 – $120,000",
        featured: false,
        postedAgo: "1 week ago",
        description:
            "Design intuitive, accessible experiences across our web and mobile platforms. Own end-to-end design from user research to high-fidelity prototypes and design system contributions.",
        requirements: [
            "Portfolio of shipped products",
            "Figma proficiency",
            "User research experience",
            "Design systems knowledge",
        ],
    },
    {
        id: "hr-business-partner",
        title: "HR Business Partner",
        department: "Human Resources",
        emoji: "🤝",
        location: "Chicago Office",
        type: "Full-Time",
        level: "Senior",
        salary: "$100,000 – $125,000",
        featured: false,
        postedAgo: "1 week ago",
        description:
            "Partner with business leaders to align people strategies with organizational goals. Drive talent management, employee engagement, and organizational development initiatives.",
        requirements: [
            "6+ years in HR",
            "Employee relations expertise",
            "Change management experience",
            "HRIS familiarity",
        ],
    },
    {
        id: "financial-analyst",
        title: "Financial Analyst",
        department: "Finance",
        emoji: "📊",
        location: "HQ – New York",
        type: "Full-Time",
        level: "Entry",
        salary: "$70,000 – $90,000",
        featured: false,
        postedAgo: "2 weeks ago",
        description:
            "Support financial planning, budgeting, and analysis processes. Build financial models, prepare reports, and provide data-driven insights to leadership.",
        requirements: [
            "Degree in Finance or Accounting",
            "Advanced Excel skills",
            "Attention to detail",
            "Interest in financial modeling",
        ],
    },
    {
        id: "devops-engineer",
        title: "DevOps Engineer",
        department: "Engineering",
        emoji: "⚙️",
        location: "Remote",
        type: "Remote",
        level: "Senior",
        salary: "$125,000 – $155,000",
        featured: false,
        postedAgo: "2 weeks ago",
        description:
            "Own and evolve our cloud infrastructure on AWS. Implement infrastructure-as-code, manage CI/CD pipelines, and ensure 99.9% uptime across our production systems.",
        requirements: [
            "AWS certification preferred",
            "Terraform / IaC experience",
            "Kubernetes knowledge",
            "On-call experience",
        ],
    },
    {
        id: "content-strategist",
        title: "Content Strategist",
        department: "Marketing",
        emoji: "✍️",
        location: "HQ – New York",
        type: "Full-Time",
        level: "Mid",
        salary: "$80,000 – $100,000",
        featured: false,
        postedAgo: "3 weeks ago",
        description:
            "Develop and execute a content strategy that drives brand awareness and lead generation. Create compelling long-form content, case studies, and thought leadership pieces.",
        requirements: [
            "3+ years in content marketing",
            "Excellent writing skills",
            "SEO knowledge",
            "Experience with analytics tools",
        ],
    },
    {
        id: "it-support-specialist",
        title: "IT Support Specialist",
        department: "Technology",
        emoji: "🖥️",
        location: "HQ – New York",
        type: "Full-Time",
        level: "Entry",
        salary: "$55,000 – $70,000",
        featured: false,
        postedAgo: "3 weeks ago",
        description:
            "Provide day-to-day technical support across hardware, software, and network systems. Troubleshoot issues, manage onboarding equipment, and keep our people productive.",
        requirements: [
            "1+ year in IT support",
            "Windows / macOS troubleshooting",
            "Good customer service",
            "Ticketing system experience",
        ],
    },
];