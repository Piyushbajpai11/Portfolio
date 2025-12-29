'use client'

import ToolIcon from './ToolIcon'
import { motion } from 'framer-motion'

interface ToolBadgeProps {
  tool: string
  index?: number
}

export default function ToolBadge({ tool, index = 0 }: ToolBadgeProps) {
  // Split compound tools like "AWS (EC2, RDS, S3)" into individual tools
  const mainTool = tool.split('(')[0].trim()
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      className="group inline-flex items-center gap-2.5 px-4 py-2.5 rounded-lg bg-surface border border-border hover:border-accent-primary/50 hover:bg-panel transition-all duration-300 shadow-sm hover:shadow-md"
    >
      <div className="flex-shrink-0 w-6 h-6 flex items-center justify-center">
        <ToolIcon name={mainTool} />
      </div>
      <span className="text-sm font-medium text-text-primary group-hover:text-accent-primary transition-colors">
        {tool}
      </span>
    </motion.div>
  )
}
