'use client'

import { ReactNode } from 'react'
import * as SimpleIcons from 'simple-icons'
import { AWSIcon, AzureIcon, GCPIcon } from './BrandIcons'

// Map tool names to simple-icons slugs
const toolIconSlugs: Record<string, string> = {
  // Cloud Platforms
  'AWS': 'siAmazonaws',
  'EC2': 'siAmazonec2',
  'S3': 'siAmazons3',
  'RDS': 'siAmazonrds',
  'CloudFront': 'siAmazonaws',
  'IAM': 'siAmazonaws',
  'VPC': 'siAmazonaws',
  'ASG': 'siAmazonaws',
  'CloudWatch': 'siAmazonaws',
  'EKS': 'siAmazoneks',
  'ECS': 'siAmazonecs',
  'Lambda': 'siAwslambda',
  
  // GCP
  'GCP': 'siGooglecloud',
  'GKE': 'siGooglekubernetesengine',
  
  // Azure
  'Azure': 'siMicrosoftazure',
  'AKS': 'siMicrosoftazure',
  
  // Infrastructure as Code
  'Terraform': 'siTerraform',
  'Ansible': 'siAnsible',
  'Pulumi': 'siPulumi',
  'CloudFormation': 'siAmazonaws',
  
  // Containers & Orchestration
  'Docker': 'siDocker',
  'Kubernetes': 'siKubernetes',
  'K8s': 'siKubernetes',
  'Helm': 'siHelm',
  
  // CI/CD
  'GitHub Actions': 'siGithubactions',
  'Jenkins': 'siJenkins',
  'GitLab CI': 'siGitlab',
  'CircleCI': 'siCircleci',
  'ArgoCD': 'siArgo',
  'GitLab': 'siGitlab',
  
  // Monitoring & Observability
  'Prometheus': 'siPrometheus',
  'Grafana': 'siGrafana',
  'ELK Stack': 'siElastic',
  'Elastic': 'siElastic',
  'Loki': 'siGrafana',
  'Alertmanager': 'siPrometheus',
  'Datadog': 'siDatadog',
  'Jaeger': 'siJaeger',
  
  // Scripting
  'Bash': 'siGnubash',
  'Python': 'siPython',
  'PowerShell': 'siPowershell',
  'Shell': 'siGnubash',
  
  // Version Control
  'Git': 'siGit',
  'GitHub': 'siGithub',
}

function getIconFromSimpleIcons(slug: string): any {
  const icons = SimpleIcons as any
  if (icons[slug]) return icons[slug]
  
  const withPrefix = `si${slug.charAt(0).toUpperCase() + slug.slice(1)}`
  if (icons[withPrefix]) return icons[withPrefix]
  
  const searchKey = slug.replace(/^si/, '').toLowerCase()
  const matchingKey = Object.keys(icons).find(k => 
    k.toLowerCase().replace(/^si/, '') === searchKey
  )
  
  return matchingKey ? icons[matchingKey] : null
}

function getToolIcon(name: string): ReactNode {
  const upperName = name.toUpperCase()
  const cleanName = name.split('(')[0].trim().split(':')[0].trim() // Remove parenthetical info and colons
  
  // Check for AWS, Azure, GCP first
  if (upperName.includes('AWS') && !upperName.includes('CLOUDWATCH')) {
    return <AWSIcon className="w-6 h-6" />
  }
  if (upperName.includes('AZURE')) {
    return <AzureIcon className="w-6 h-6" />
  }
  if (upperName.includes('GCP') || upperName.includes('GOOGLE CLOUD')) {
    return <GCPIcon className="w-6 h-6" />
  }
  
  // Try to find icon slug
  let slug: string | null = null
  
  if (toolIconSlugs[cleanName]) {
    slug = toolIconSlugs[cleanName]
  } else {
    // Try partial match
    for (const [key, value] of Object.entries(toolIconSlugs)) {
      if (upperName.includes(key.toUpperCase()) || cleanName.toUpperCase().includes(key.toUpperCase())) {
        slug = value
        break
      }
    }
  }
  
  if (slug) {
    try {
      const iconData = getIconFromSimpleIcons(slug)
      if (iconData && iconData.path) {
        const fillColor = iconData.hex ? `#${iconData.hex}` : 'currentColor'
        return (
          <svg
            role="img"
            viewBox="0 0 24 24"
            className="w-6 h-6 flex-shrink-0"
            fill={fillColor}
            xmlns="http://www.w3.org/2000/svg"
          >
            <title>{iconData.title || name}</title>
            <path d={iconData.path} />
          </svg>
        )
      }
    } catch (error) {
      // Fall through to default
    }
  }
  
  // Default fallback
  return <span className="text-2xl">🔧</span>
}

interface ToolIconProps {
  name: string
  className?: string
}

export default function ToolIcon({ name, className = '' }: ToolIconProps) {
  return (
    <span className={`inline-flex items-center justify-center ${className}`}>
      {getToolIcon(name)}
    </span>
  )
}

