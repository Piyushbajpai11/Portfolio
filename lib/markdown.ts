import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

const projectsDirectory = path.join(process.cwd(), 'content/projects')

export interface ProjectData {
  title: string
  problem: {
    challenge: string[]
    context: string
  }
  solution: {
    approach: string[]
    implementation: string
    keyImprovements?: string[]
  }
  architecture: {
    components: string[]
    flow: string
    diagram?: string
  }
  tools: string[]
  outcome: {
    results: string[]
    impact: string
  }
  learnings: {
    insights: string[]
    challenges?: Array<{ challenge: string; solution: string }>
  }
}

export function getProjectSlugs(): string[] {
  const files = fs.readdirSync(projectsDirectory)
  return files
    .filter((file) => file.endsWith('.md'))
    .map((file) => file.replace(/\.md$/, ''))
}

export function getProjectBySlug(slug: string): ProjectData | null {
  try {
    const fullPath = path.join(projectsDirectory, `${slug}.md`)
    const fileContents = fs.readFileSync(fullPath, 'utf8')
    const { data, content } = matter(fileContents)

    return parseMarkdownContent(content)
  } catch (error) {
    return null
  }
}

function parseMarkdownContent(content: string): ProjectData {
  const sections = content.split(/\n## /)
  
  const project: Partial<ProjectData> = {
    title: '',
    problem: { challenge: [], context: '' },
    solution: { approach: [], implementation: '' },
    architecture: { components: [], flow: '' },
    tools: [],
    outcome: { results: [], impact: '' },
    learnings: { insights: [] },
  }

  // Parse title (first line)
  const titleMatch = content.match(/^# (.+)$/m)
  if (titleMatch) {
    project.title = titleMatch[1]
  }

  // Parse each section
  sections.forEach((section) => {
    const lines = section.split('\n')
    const sectionTitle = lines[0].trim()

    if (sectionTitle === 'Problem') {
      const challengeMatch = section.match(/\*\*Challenge:\*\*\s*\n((?:- .+\n?)+)/)
      const contextMatch = section.match(/\*\*Context:\*\*\s*\n(.+?)(?=\n## |$)/s)
      
      if (challengeMatch) {
        project.problem!.challenge = challengeMatch[1]
          .split('\n')
          .filter((line) => line.startsWith('-'))
          .map((line) => line.replace(/^-\s*/, '').trim())
      }
      if (contextMatch) {
        project.problem!.context = contextMatch[1].trim()
      }
    }

    if (sectionTitle === 'Solution') {
      const approachMatch = section.match(/\*\*Approach:\*\*\s*\n((?:- .+\n?)+)/)
      const implementationMatch = section.match(/\*\*Implementation:\*\*\s*\n(.+?)(?=\*\*|$)/s)
      const improvementsMatch = section.match(/\*\*Key improvements:\*\*\s*\n((?:- .+\n?)+)/)
      
      if (approachMatch) {
        project.solution!.approach = approachMatch[1]
          .split('\n')
          .filter((line) => line.startsWith('-'))
          .map((line) => line.replace(/^-\s*/, '').trim())
      }
      if (implementationMatch) {
        project.solution!.implementation = implementationMatch[1].trim()
      }
      if (improvementsMatch) {
        project.solution!.keyImprovements = improvementsMatch[1]
          .split('\n')
          .filter((line) => line.startsWith('-'))
          .map((line) => line.replace(/^-\s*/, '').trim())
      }
    }

    if (sectionTitle === 'Architecture') {
      const componentsMatch = section.match(/\*\*Components:\*\*\s*\n((?:- .+\n?)+)/)
      const flowMatch = section.match(/\*\*Flow:\*\*\s*\n(.+?)(?=\*\*|$)/s)
      const diagramMatch = section.match(/\*\*Diagram[^:]*:\*\*\s*\n(.+?)(?=\n## |$)/s)
      
      if (componentsMatch) {
        project.architecture!.components = componentsMatch[1]
          .split('\n')
          .filter((line) => line.startsWith('-'))
          .map((line) => line.replace(/^-\s*/, '').trim())
      }
      if (flowMatch) {
        project.architecture!.flow = flowMatch[1].trim()
      }
      if (diagramMatch) {
        project.architecture!.diagram = diagramMatch[1].trim()
      }
    }

    if (sectionTitle === 'Tools') {
      const toolsMatch = section.match(/((?:- .+\n?)+)/)
      if (toolsMatch) {
        project.tools = toolsMatch[1]
          .split('\n')
          .filter((line) => line.startsWith('-'))
          .map((line) => line.replace(/^-\s*/, '').trim())
      }
    }

    if (sectionTitle === 'Outcome') {
      const resultsMatch = section.match(/\*\*Results:\*\*\s*\n((?:- .+\n?)+)/)
      const impactMatch = section.match(/\*\*Impact:\*\*\s*\n(.+?)(?=\n## |$)/s)
      
      if (resultsMatch) {
        project.outcome!.results = resultsMatch[1]
          .split('\n')
          .filter((line) => line.startsWith('-'))
          .map((line) => line.replace(/^-\s*/, '').trim())
      }
      if (impactMatch) {
        project.outcome!.impact = impactMatch[1].trim()
      }
    }

    if (sectionTitle === 'Learnings') {
      const insightsMatch = section.match(/\*\*Key Insights:\*\*\s*\n((?:- .+\n?)+)/)
      const challengesMatch = section.match(/\*\*Challenges Overcome:\*\*\s*\n((?:- \*\*Challenge:\*\*.+?\n\s+\*\*Solution:\*\*.+?\n?)+)/s)
      
      if (insightsMatch) {
        project.learnings!.insights = insightsMatch[1]
          .split('\n')
          .filter((line) => line.startsWith('-'))
          .map((line) => line.replace(/^-\s*/, '').trim())
      }
      if (challengesMatch) {
        const challenges = challengesMatch[1].split(/- \*\*Challenge:\*\*/).slice(1)
        project.learnings!.challenges = challenges.map((challenge) => {
          const challengeMatch = challenge.match(/(.+?)\n\s+\*\*Solution:\*\*\s*\n(.+?)(?=\n- |$)/s)
          return {
            challenge: challengeMatch ? challengeMatch[1].trim() : '',
            solution: challengeMatch ? challengeMatch[2].trim() : '',
          }
        })
      }
    }
  })

  return project as ProjectData
}

