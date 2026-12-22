/**
 * =========================================================================
 *  PORTFOLIO DATA — Mohammed Jalal
 * =========================================================================
 *  Edit this single file to update your email, social links, projects,
 *  exact dates, and certifications. Save and refresh index.html.
 */

window.PORTFOLIO_DATA = {
  // ── Basic Profile ──────────────────────────────────────────────────────
  profile: {
    name: "Mohammed Jalal",
    monogram: "MJ",
    role: "Cloud & DevOps Engineering Intern",
    location: "Irinjalakuda, Kerala, India",
    timezone: "Asia/Kolkata",
    availability: "Open to Cloud & DevOps roles",
    availabilityActive: true,
    headline: "Building automated cloud labs, containers, and reliable CI/CD pipelines.",
    bio: "B.Voc IT student at Christ College (Autonomous), Irinjalakuda and Cloud Computing & DevOps Engineering Intern at Acadeno Research and Innovation Centre. Hands-on with Linux, AWS, Docker, Kubernetes, Terraform, and GitHub Actions.",
    currentFocus: "AWS, Docker & K8s",
    email: "mohammed.jalal@example.com", // Replace with your real email address
    resumeUrl: "#contact", // Replace with your PDF path, e.g. "./Mohammed-Jalal-Resume.pdf"
    domain: "mohammedjalal.dev",
    year: 2026,
    socials: [
      { label: "GitHub", href: "https://github.com/mohjalal484-glitch", icon: "github" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/mohammed-jalal-t-t-16788b346/", icon: "linkedin" },
      { label: "X / Twitter", href: "https://x.com", icon: "x" },
      { label: "Hashnode", href: "https://hashnode.com", icon: "blog" },
    ],
  },

  // ── Snapshot Highlights (4 Bento KPI Cards) ────────────────────────────
  // Update these numbers as you complete more labs, repos, and certifications.
  metrics: [
    {
      value: "Intern",
      label: "Acadeno Research",
      detail: "Cloud & DevOps Engineering",
      accent: "emerald",
      bars: [30, 42, 50, 58, 66, 74, 82, 88, 94, 100],
    },
    {
      value: "B.Voc IT",
      label: "Christ College",
      detail: "Autonomous, Irinjalakuda",
      accent: "sky",
      bars: [28, 36, 46, 54, 62, 70, 76, 84, 90, 96],
    },
    {
      value: "6 Labs",
      label: "Hands-On Projects",
      detail: "CI/CD, Docker, AWS & K8s",
      accent: "indigo",
      bars: [20, 30, 45, 50, 62, 72, 78, 86, 92, 98],
    },
    {
      value: "IST",
      label: "Ready to Collaborate",
      detail: "Remote & Kerala-based teams",
      accent: "violet",
      bars: [40, 52, 60, 68, 72, 80, 84, 90, 95, 100],
    },
  ],

  // ── Featured Projects (First project gets the wide showcase card) ──────
  // Replace repoUrl/demoUrl with your actual GitHub repository links.
  projectFilters: ["All", "AWS", "Docker", "Kubernetes", "CI/CD"],
  projects: [
    {
      id: "cicd-docker-aws-pipeline",
      title: "Automated CI/CD & Docker Deployment Pipeline",
      tagline: "End-to-end build, image scan, and zero-touch deployment from GitHub to AWS EC2 via Docker & Nginx.",
      category: "CI/CD",
      tags: ["CI/CD", "Docker", "AWS"],
      year: "2026",
      featured: true,
      accent: "sky",
      stack: ["GitHub Actions", "Docker", "AWS EC2", "Nginx", "Linux", "Bash"],
      metrics: [
        { label: "Deploy Trigger", value: "On push" },
        { label: "Container", value: "Multi-stage" },
        { label: "Proxy", value: "Nginx + SSL" },
      ],
      topology: [
        { step: "Source", label: "GitHub Repo", sub: "Main Branch" },
        { step: "Pipeline", label: "GH Actions", sub: "Test + Build" },
        { step: "Registry", label: "Docker Hub", sub: "Tagged Image" },
        { step: "Runtime", label: "AWS EC2", sub: "Docker + Nginx" },
      ],
      problem:
        "Deploying application updates manually over SSH was repetitive, error-prone, and easy to misconfigure across restarts.",
      solution:
        "Containerized the app with a slim multi-stage Dockerfile and automated building, tagging, pushing, and remote deployment using GitHub Actions workflows behind an Nginx reverse proxy.",
      highlights: [
        "Eliminated manual SSH file copying with repeatable push-to-deploy workflows.",
        "Kept image footprints small and clean using multi-stage Docker builds.",
        "Configured Nginx reverse proxy headers, restart policies, and log rotation.",
      ],
      repoUrl: "https://github.com/mohjalal484-glitch",
      demoUrl: "https://github.com/mohjalal484-glitch",
    },
    {
      id: "terraform-aws-vpc",
      title: "AWS VPC & EC2 Infrastructure with Terraform",
      tagline: "Modular IaC blueprint creating public/private subnets, route tables, and security groups in one apply.",
      category: "AWS",
      tags: ["AWS", "CI/CD"],
      year: "2026",
      accent: "violet",
      stack: ["Terraform", "AWS VPC", "EC2", "IAM", "Security Groups"],
      metrics: [
        { label: "Provisioning", value: "1 command" },
        { label: "Drift Control", value: "Remote state" },
      ],
      problem:
        "Clicking through the AWS Console to recreate test VPCs and firewall rules was slow and inconsistent between lab sessions.",
      solution:
        "Authored reusable Terraform configuration defining VPC CIDR layout, internet gateway, least-privilege security groups, and EC2 bootstrap scripts with parameterized variables.",
      highlights: [
        "Separated network and compute variables for quick environment teardown.",
        "Documented clean plan → apply → destroy steps to prevent idle lab costs.",
        "Applied least-privilege ingress rules restricting SSH access to trusted IPs.",
      ],
      repoUrl: "https://github.com/mohjalal484-glitch",
      demoUrl: "https://github.com/mohjalal484-glitch",
    },
    {
      id: "kubernetes-app-deployment",
      title: "Kubernetes Multi-Replica App Lab",
      tagline: "Deployments, Services, ConfigMaps, readiness probes, and rolling updates on a local/cloud cluster.",
      category: "Kubernetes",
      tags: ["Kubernetes", "Docker"],
      year: "2026",
      accent: "emerald",
      stack: ["Kubernetes", "kubectl", "Docker", "YAML", "Helm"],
      metrics: [
        { label: "Scaling", value: "HPA ready" },
        { label: "Updates", value: "Rolling" },
      ],
      problem:
        "Single-container setups lacked self-healing, clean configuration separation, and safe zero-downtime restarts.",
      solution:
        "Packaged the containerized service with Kubernetes manifests including Deployments, ClusterIP/NodePort Services, ConfigMaps, Secrets, and liveness/readiness probes.",
      highlights: [
        "Tested rolling updates and instant rollbacks using kubectl rollout.",
        "Decoupled environment variables from container images via ConfigMaps.",
        "Verified automatic pod rescheduling after simulated container failures.",
      ],
      repoUrl: "https://github.com/mohjalal484-glitch",
      demoUrl: "https://github.com/mohjalal484-glitch",
    },
    {
      id: "prometheus-grafana-monitoring",
      title: "Prometheus & Grafana Server Monitoring",
      tagline: "Docker Compose monitoring stack tracking CPU, memory, disk usage, and HTTP uptime with alerts.",
      category: "Docker",
      tags: ["Docker", "AWS"],
      year: "2026",
      accent: "indigo",
      stack: ["Prometheus", "Grafana", "Node Exporter", "Docker Compose", "Linux"],
      metrics: [
        { label: "Metrics", value: "Real-time" },
        { label: "Setup", value: "Compose" },
      ],
      problem:
        "Without dashboards or historical metrics, diagnosing slow EC2 instances and disk spikes required manual SSH checks.",
      solution:
        "Deployed Prometheus, Node Exporter, and Grafana together via Docker Compose with prebuilt dashboards and threshold alerts for CPU, RAM, and disk saturation.",
      highlights: [
        "Tracked system health and container uptime from a single browser dashboard.",
        "Configured scrape intervals and persistent Docker volumes for metric retention.",
        "Added basic alert rules to flag high disk usage before service impact.",
      ],
      repoUrl: "https://github.com/mohjalal484-glitch",
      demoUrl: "https://github.com/mohjalal484-glitch",
    },
    {
      id: "linux-automation-scripts",
      title: "Linux Server Setup & Backup Scripts",
      tagline: "Idempotent Bash utilities automating user setup, firewall rules, log cleanup, and cron backups.",
      category: "CI/CD",
      tags: ["CI/CD", "Docker"],
      year: "2025",
      accent: "amber",
      stack: ["Linux", "Bash", "UFW", "Cron", "SSH", "Git"],
      metrics: [
        { label: "Tasks", value: "Automated" },
        { label: "Hardening", value: "UFW + Keys" },
      ],
      problem:
        "Fresh Linux lab VMs needed the same manual package installs, SSH hardening, and backup cron jobs every time.",
      solution:
        "Wrote modular shell scripts to configure key-only SSH access, enable UFW firewall defaults, install Docker Engine, and schedule timestamped tarball backups.",
      highlights: [
        "Added exit-code checks and readable log output for safer execution.",
        "Cut repetitive lab bootstrap setup down to a couple of minutes.",
        "Version-controlled scripts in Git for reuse across Ubuntu VMs.",
      ],
      repoUrl: "https://github.com/mohjalal484-glitch",
      demoUrl: "https://github.com/mohjalal484-glitch",
    },
    {
      id: "s3-cloudfront-static-hosting",
      title: "Static Portfolio Hosting on AWS S3",
      tagline: "Architecture blueprint for hosting this zero-build static site globally on S3 with CloudFront HTTPS.",
      category: "AWS",
      tags: ["AWS", "CI/CD"],
      year: "2026",
      accent: "cyan",
      stack: ["AWS S3", "CloudFront", "ACM SSL", "Route 53", "HTML/CSS/JS"],
      metrics: [
        { label: "Build Step", value: "Zero" },
        { label: "Delivery", value: "HTTPS CDN" },
      ],
      problem:
        "Wanted a fast, low-cost personal portfolio that stays easy to update without heavy frameworks or server maintenance.",
      solution:
        "Built this pure HTML/CSS/JS bento portfolio designed to sync straight to a private S3 bucket served securely through CloudFront Origin Access Control and free ACM TLS.",
      highlights: [
        "Zero runtime dependencies and instant static loading.",
        "Centralized profile, project, and link updates inside data.js.",
        "Ready to pair with GitHub Actions aws s3 sync auto-deployments.",
      ],
      repoUrl: "https://github.com/mohjalal484-glitch",
      demoUrl: "https://github.com/mohjalal484-glitch",
    },
  ],

  // ── Technical Stack (Grouped Pills) ────────────────────────────────────
  stack: [
    {
      group: "Cloud & Networking",
      items: ["AWS (EC2, S3, VPC, IAM)", "CloudFront", "DNS & HTTP", "Security Groups"],
    },
    {
      group: "Containers & Orchestration",
      items: ["Docker", "Docker Compose", "Kubernetes", "kubectl", "Helm (Basics)"],
    },
    {
      group: "CI/CD & Source Control",
      items: ["Git", "GitHub", "GitHub Actions", "CI/CD Pipelines", "Docker Hub"],
    },
    {
      group: "IaC & Operating Systems",
      items: ["Terraform", "Linux (Ubuntu/Debian)", "Bash Scripting", "SSH & Nginx"],
    },
    {
      group: "Monitoring & Fundamentals",
      items: ["Prometheus", "Grafana", "Node Exporter", "Python (Basics)", "SQL"],
    },
  ],

  // ── Experience & Education Timeline ────────────────────────────────────
  experience: [
    {
      role: "Cloud Computing & DevOps Engineering Intern",
      company: "Acadeno Research and Innovation Centre",
      period: "Current",
      location: "Kerala, India",
      summary:
        "Working hands-on with AWS core services, Linux server administration, Docker containerization, CI/CD automation, and foundational Kubernetes and Terraform workflows.",
      impact: "Building repeatable cloud labs and end-to-end deployment pipelines.",
    },
    {
      role: "B.Voc in Information Technology",
      company: "Christ College (Autonomous), Irinjalakuda",
      period: "Pursuing",
      location: "Thrissur, Kerala",
      summary:
        "Pursuing vocational IT degree with a practical focus on computer networking, operating systems, database management, web technologies, and cloud engineering fundamentals.",
      impact: "Combining academic foundations with real-world DevOps internship experience.",
    },
  ],

  // ── Certifications & Learning Path ─────────────────────────────────────
  // Update these labels/years with your exact completed certificates or badges.
  certifications: [
    {
      code: "AWS",
      name: "AWS Cloud Practitioner — Learning Track",
      issuer: "Amazon Web Services",
      year: "In progress",
      accent: "amber",
    },
    {
      code: "DOCKER",
      name: "Docker & Containerization Fundamentals",
      issuer: "Acadeno Internship Labs",
      year: "2026",
      accent: "sky",
    },
    {
      code: "K8S",
      name: "Kubernetes & Orchestration Essentials",
      issuer: "Hands-On Lab Track",
      year: "In progress",
      accent: "emerald",
    },
    {
      code: "LINUX",
      name: "Linux Administration, Git & CI/CD Basics",
      issuer: "Self-Paced & Coursework",
      year: "2025",
      accent: "violet",
    },
  ],
};
