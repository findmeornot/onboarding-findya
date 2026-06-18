import { Button } from '@heroui/react'
import { FilePlus2, SearchX } from 'lucide-react'
import { motion } from 'framer-motion'

interface EmptyStateProps {
  type?: 'empty' | 'no-results'
  onCreate?: () => void
  onClearSearch?: () => void
}

export function EmptyState({ type = 'empty', onCreate, onClearSearch }: EmptyStateProps) {
  const isNoResults = type === 'no-results'

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center min-h-[400px] text-center p-8 rounded-3xl bg-default-50 border-2 border-dashed border-default-200"
    >
      <div className="w-20 h-20 bg-default-100 rounded-full flex items-center justify-center mb-6 text-default-400">
        {isNoResults ? <SearchX size={40} /> : <FilePlus2 size={40} />}
      </div>
      
      <h3 className="text-xl font-bold text-default-800 mb-2">
        {isNoResults ? 'No notes found' : 'No notes yet'}
      </h3>
      
      <p className="text-default-500 max-w-md mb-8">
        {isNoResults
          ? "We couldn't find any notes matching your search criteria. Try a different keyword or clear the search."
          : 'Create your first note to start organizing your ideas, tasks, and important information.'}
      </p>
      
      {isNoResults ? (
        <Button
          variant="flat"
          color="default"
          onPress={onClearSearch}
          className="px-8 font-medium"
        >
          Clear Search
        </Button>
      ) : (
        <Button
          color="primary"
          onPress={onCreate}
          startContent={<FilePlus2 size={18} />}
          className="px-8 font-medium h-12 text-base"
        >
          Create First Note
        </Button>
      )}
    </motion.div>
  )
}
