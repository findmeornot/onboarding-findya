import { zodValidator } from '@tanstack/zod-adapter'
import { createFileRoute } from '@tanstack/react-router'
import { Button, Input, Pagination } from '@heroui/react'
import { Plus, Search } from 'lucide-react'
import { useNotePage } from '@/hooks/use-notes'
import { noteSearchSchema } from '@/lib/schemas/notes'
import { NoteFormModal } from '@/components/features/notes/modal'
import { NoteGrid } from '@/components/features/notes/note-grid'
import { EmptyState } from '@/components/features/notes/empty-state'
import { NoteGridSkeleton } from '@/components/templates/skeletons'

export const Route = createFileRoute('/(notes)/notes')({
  validateSearch: zodValidator(noteSearchSchema),
  component: NotesPage,
})

function NotesPage() {
  const {
    notes,
    meta,
    isLoading,
    search,
    onSearch,
    onPageChange,
    onClearSearch,
    onCreate,
    onView,
    onEdit,
    onDelete,
    modalProps,
  } = useNotePage()

  const hasNotes = notes.length > 0
  const isSearching = !!search

  return (
    <div className="flex flex-col gap-4 p-4 md:p-8 max-w-7xl mx-auto w-full">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-bold tracking-tight text-default-900">Notes</h1>
          <p className="text-default-500">Manage and organize your personal notes efficiently.</p>
        </div>
        <Button
          color="primary"
          onPress={onCreate}
          startContent={<Plus size={18} />}
          className="font-bold px-6 shadow-lg shadow-primary/20"
        >
          Add New Note
        </Button>
      </div>

      {/* Toolbar Section */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-content1/50 backdrop-blur-md p-4 rounded-2xl border border-default-100 shadow-sm">
        <Input
          placeholder="Search by title or content..."
          startContent={<Search size={16} className="text-default-400" />}
          value={search}
          onValueChange={onSearch}
          isClearable
          onClear={onClearSearch}
          className="max-w-md w-full"
          classNames={{
            inputWrapper: 'bg-white dark:bg-content1 rounded-xl border-default-200',
          }}
        />
        <div className="text-sm font-medium text-default-400">
          {meta?.total || 0} Notes found
        </div>
      </div>

      {/* Content Section */}
      {isLoading ? (
        <NoteGridSkeleton count={8} />
      ) : hasNotes ? (
        <div className="flex flex-col gap-8">
          <NoteGrid
            notes={notes}
            onView={onView}
            onEdit={onEdit}
            onDelete={onDelete}
          />
          
          {meta && meta.last_page > 1 && (
            <div className="flex justify-center pb-8">
              <Pagination
                isCompact
                showControls
                showShadow
                color="primary"
                page={meta.page}
                total={meta.last_page}
                onChange={onPageChange}
                className="bg-content1 p-2 rounded-2xl border border-default-100"
              />
            </div>
          )}
        </div>
      ) : (
        <EmptyState
          type={isSearching ? 'no-results' : 'empty'}
          onCreate={onCreate}
          onClearSearch={onClearSearch}
        />
      )}

      <NoteFormModal {...modalProps} />
    </div>
  )
}

export default NotesPage
