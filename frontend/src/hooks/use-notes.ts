import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { useShallow } from 'zustand/react/shallow'
import { getRouteApi } from '@tanstack/react-router'
import { useAppMutation } from './use-mutations'
import type { PaginatedData } from '@/types/api'
import type { Note } from '@/types/note'
import type { CreateNoteData } from '@/lib/services/note.service'
import type { NoteFormData } from '@/lib/schemas/notes'
import { useDataTable } from '@/components/templates/datatable'
import { createNote, deleteNote, getNotes, updateNote } from '@/lib/services/note.service'
import { useConfirmation } from '@/hooks/use-confirmation'
import { useUserPermission } from '@/hooks/use-permissions'
import { useNotesUiStore } from '@/lib/stores/notes-ui.store'

const routeApi = getRouteApi('/(notes)/notes')

export const useNotes = () => {
  const { page, limit, search, sort, direction } = routeApi.useSearch()

  return useQuery({
    queryKey: ['notes', { page, limit, search, sort, direction }],
    queryFn: () =>
      getNotes({
        page: page || 1,
        limit: limit || 10,
        search: search || '',
        sort: sort || 'createdAt',
        direction: direction || 'desc',
        paginated: true,
      }) as Promise<PaginatedData<Note>>,
    placeholderData: keepPreviousData,
  })
}

export const useNotePage = () => {
  const tableState = useDataTable(routeApi)
  const { data, isLoading } = useNotes()
  const { hasPermission } = useUserPermission()
  const { confirm } = useConfirmation()

  const ui = useNotesUiStore(
    useShallow((s) => ({
      open: s.open,
      close: s.close,
      onOpenChange: s.onOpenChange,
      isReadOnly: s.isReadOnly,
      formOpen: s.modals.form.isOpen,
      formEntity: s.modals.form.entity,
    })),
  )

  const editingNote = ui.formEntity

  const createMutation = useAppMutation({
    mutationFn: createNote,
    invalidateKeys: ['notes'],
    successMessage: 'Note created successfully',
    onSuccess: () => ui.close('form'),
  })

  const updateMutation = useAppMutation({
    mutationFn: ({ id, ...data }: { id: number } & Partial<CreateNoteData>) =>
      updateNote(id, data),
    invalidateKeys: ['notes'],
    successMessage: 'Note updated successfully',
    onSuccess: () => ui.close('form'),
  })

  const deleteMutation = useAppMutation({
    mutationFn: deleteNote,
    invalidateKeys: ['notes'],
    successMessage: 'Note deleted successfully',
  })

  const handleCreate = () => ui.open('form', null)
  const handleView = (note: Note) => ui.open('form', note, { readOnly: true })
  const handleEdit = (note: Note) => ui.open('form', note)
  const handleDelete = async (id: number) => {
    const isConfirmed = await confirm({
      title: 'Delete Note',
      message: 'Are you sure you want to delete this note?',
      color: 'danger',
    })
    if (isConfirmed) deleteMutation.mutate(id)
  }

  const onSubmit = (data: NoteFormData) => {
    if (editingNote) {
      updateMutation.mutate({ id: editingNote.id, ...data })
    } else {
      createMutation.mutate(data)
    }
  }

  return {
    notes: data?.data || [],
    meta: data?.meta,
    isLoading,
    search: tableState.search,
    onSearch: tableState.onSearch,
    onPageChange: tableState.onPageChange,
    onClearSearch: () => tableState.onSearch(''),
    onCreate: handleCreate,
    onView: handleView,
    onEdit: handleEdit,
    onDelete: handleDelete,
    modalProps: {
      isOpen: ui.formOpen,
      onOpenChange: ui.onOpenChange('form'),
      editingNote,
      onSubmit,
      isLoading: createMutation.isPending || updateMutation.isPending,
      isReadOnly: ui.isReadOnly,
    },
  }
}
