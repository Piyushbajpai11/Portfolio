'use client'

import { ReactNode } from 'react'
import * as SimpleIcons from 'simple-icons'
import { AWSIcon, AzureIcon, GCPIcon } from './BrandIcons'

// Map technology names to simple-icons slugs (with si prefix and PascalCase)
const techIconSlugs: Record<string, string> = {
  // Cloud Platforms - AWS (Note: AWS may not be in simple-icons, will use fallback)
  'AWS': 'siAmazonaws',
  'EC2': 'siAmazonec2',
  'S3': 'siAmazons3',
  'RDS': 'siAmazonrds',
  'Lambda': 'siAwslambda',
  'ECS': 'siAmazonecs',
  'EKS': 'siAmazoneks',
  'CloudFormation': 'siAmazoncloudformation',
  'VPC': 'siAmazonaws',
  
  // Cloud Platforms - GCP
  'GCP': 'siGooglecloud',
  'GKE': 'siGooglekubernetesengine',
  'Cloud Run': 'siGooglecloud',
  
  // Cloud Platforms - Azure
  'Azure': 'siMicrosoftazure',
  'AKS': 'siMicrosoftazure',
  'App Service': 'siMicrosoftazure',
  
  // Containers & Orchestration
  'Docker': 'siDocker',
  'Kubernetes': 'siKubernetes',
  'Helm': 'siHelm',
  'Docker Compose': 'siDocker',
  'Container Registry': 'siDocker',
  
  // CI/CD
  'GitHub Actions': 'siGithubactions',
  'Jenkins': 'siJenkins',
  'GitLab CI': 'siGitlab',
  'CircleCI': 'siCircleci',
  'ArgoCD': 'siArgo',
  'GitLab': 'siGitlab',
  
  // Infrastructure as Code
  'Terraform': 'siTerraform',
  'Ansible': 'siAnsible',
  'Pulumi': 'siPulumi',
  
  // Monitoring & Observability
  'Prometheus': 'siPrometheus',
  'Grafana': 'siGrafana',
  'ELK Stack': 'siElastic',
  'Loki': 'siGrafana',
  'CloudWatch': 'siAmazonaws',
  'Datadog': 'siDatadog',
  'Alertmanager': 'siPrometheus',
  
  // Scripting & Automation
  'Bash': 'siGnubash',
  'Python': 'siPython',
  'PowerShell': 'siPowershell',
  'Shell': 'siGnubash',
  
  // Version Control
  'Git': 'siGit',
  'GitHub': 'siGithub',
}

// Helper function to get icon from simple-icons with fallback attempts
function getIconFromSimpleIcons(slug: string): any {
  const icons = SimpleIcons as any
  
  // Try exact match
  if (icons[slug]) {
    return icons[slug]
  }
  
  // Try with 'si' prefix if not already there
  if (!slug.startsWith('si')) {
    const withPrefix = `si${slug.charAt(0).toUpperCase() + slug.slice(1)}`
    if (icons[withPrefix]) {
      return icons[withPrefix]
    }
  }
  
  // Try lowercase
  const lowerSlug = slug.toLowerCase()
  if (icons[lowerSlug]) {
    return icons[lowerSlug]
  }
  
  // Try to find by partial match
  const searchKey = slug.replace(/^si/, '').toLowerCase()
  const matchingKey = Object.keys(icons).find(k => 
    k.toLowerCase().replace(/^si/, '') === searchKey ||
    k.toLowerCase().includes(searchKey)
  )
  
  if (matchingKey && icons[matchingKey]) {
    return icons[matchingKey]
  }
  
  return null
}

function getTechIconSlug(name: string): string | null {
  // Try exact match first
  if (techIconSlugs[name]) {
    return techIconSlugs[name]
  }
  
  // Try to find partial match (for items like "AWS (EC2, S3, RDS...)")
  const upperName = name.toUpperCase()
  for (const [key, slug] of Object.entries(techIconSlugs)) {
    if (upperName.includes(key.toUpperCase())) {
      return slug
    }
  }
  
  // Default slugs based on keywords
  if (upperName.includes('AWS')) {
    return 'siAmazonaws'
  }
  if (upperName.includes('GCP') || upperName.includes('GOOGLE CLOUD')) {
    return 'siGooglecloud'
  }
  if (upperName.includes('AZURE')) {
    return 'siMicrosoftazure'
  }
  if (upperName.includes('DOCKER') || upperName.includes('CONTAINER')) {
    return 'siDocker'
  }
  if (upperName.includes('KUBERNETES') || upperName.includes('K8S') || upperName.includes('EKS') || upperName.includes('GKE') || upperName.includes('AKS')) {
    return 'siKubernetes'
  }
  if (upperName.includes('GITHUB ACTIONS')) {
    return 'siGithubactions'
  }
  if (upperName.includes('JENKINS')) {
    return 'siJenkins'
  }
  if (upperName.includes('GITLAB')) {
    return 'siGitlab'
  }
  if (upperName.includes('CIRCLECI')) {
    return 'siCircleci'
  }
  if (upperName.includes('TERRAFORM')) {
    return 'siTerraform'
  }
  if (upperName.includes('ANSIBLE')) {
    return 'siAnsible'
  }
  if (upperName.includes('PROMETHEUS')) {
    return 'siPrometheus'
  }
  if (upperName.includes('GRAFANA')) {
    return 'siGrafana'
  }
  if (upperName.includes('ELK') || upperName.includes('ELASTIC')) {
    return 'siElastic'
  }
  if (upperName.includes('CLOUDWATCH')) {
    return 'siAmazonaws'
  }
  if (upperName.includes('DATADOG')) {
    return 'siDatadog'
  }
  if (upperName.includes('PYTHON')) {
    return 'siPython'
  }
  if (upperName.includes('BASH') || upperName.includes('SHELL')) {
    return 'siGnubash'
  }
  if (upperName.includes('POWERSHELL')) {
    return 'siPowershell'
  }
  if (upperName.includes('GIT')) {
    return 'siGit'
  }
  if (upperName.includes('GITHUB')) {
    return 'siGithub'
  }
  
  return null
}

function getTechIcon(name: string): ReactNode {
  const upperName = name.toUpperCase()
  
  // Use custom brand icons for AWS, Azure, GCP
  if (upperName.includes('AWS') && !upperName.includes('CLOUDWATCH')) {
    return <AWSIcon className="w-5 h-5 flex-shrink-0" />
  }
  if (upperName.includes('AZURE')) {
    return <AzureIcon className="w-5 h-5 flex-shrink-0" />
  }
  if (upperName.includes('GCP') || upperName.includes('GOOGLE CLOUD')) {
    return <GCPIcon className="w-5 h-5 flex-shrink-0" />
  }
  
  const slug = getTechIconSlug(name)
  
  if (slug) {
    try {
      const iconData = getIconFromSimpleIcons(slug)
      
      if (iconData && iconData.path) {
        // Use the brand color if available, otherwise use currentColor
        const fillColor = iconData.hex ? `#${iconData.hex}` : 'currentColor'
        
        return (
          <svg
            role="img"
            viewBox="0 0 24 24"
            className="w-5 h-5 flex-shrink-0"
            fill={fillColor}
            xmlns="http://www.w3.org/2000/svg"
          >
            <title>{iconData.title || name}</title>
            <path d={iconData.path} />
          </svg>
        )
      }
    } catch (error) {
      // Fall through to emoji fallback
      console.warn(`Icon not found for ${slug}:`, error)
    }
  }
  
  // Fallback to emoji for items not in simple-icons
  if (upperName.includes('DOCKER') || upperName.includes('CONTAINER')) {
    return <span className="text-xl">🐳</span>
  }
  if (upperName.includes('KUBERNETES') || upperName.includes('K8S')) {
    return <span className="text-xl">☸️</span>
  }
  if (upperName.includes('CI/CD') || upperName.includes('PIPELINE')) {
    return <span className="text-xl">⚙️</span>
  }
  if (upperName.includes('TERRAFORM') || upperName.includes('IAC')) {
    return <span className="text-xl">🏗️</span>
  }
  if (upperName.includes('MONITOR') || upperName.includes('PROMETHEUS') || upperName.includes('GRAFANA')) {
    return <span className="text-xl">📊</span>
  }
  if (upperName.includes('PYTHON')) {
    return <span className="text-xl">🐍</span>
  }
  if (upperName.includes('BASH') || upperName.includes('SHELL') || upperName.includes('POWERSHELL')) {
    return <span className="text-xl">💻</span>
  }
  
  return <span className="text-xl">🔧</span>
}

interface TechStackIconsProps {
  items: string[]
  className?: string
}

export default function TechStackIcons({ items, className = '' }: TechStackIconsProps) {
  return (
    <ul className={`space-y-2 ${className}`}>
      {items.map((item) => {
        const icon = getTechIcon(item)
        return (
          <li key={item} className="flex items-center gap-3 text-text-secondary">
            <span className="text-text-primary/80 flex items-center justify-center w-5 h-5">
              {icon}
            </span>
            <span className="text-sm leading-relaxed">{item}</span>
          </li>
        )
      })}
    </ul>
  )
}
