import type { PaginatedData } from '@/types/api'
import type { Note } from '@/types/note'
import { apiDelete, apiGet, apiPatch, apiPost } from '@/lib/api'

export interface CreateNoteData {
  title: string
  content?: string
}

export const getNotes = (params?: {
  page?: number
  limit?: number
  search?: string
  sort?: string
  direction?: string
  paginated?: boolean
}) => {
  return apiGet<PaginatedData<Note> | Array<Note>>('/api/notes', { params })
}

export const createNote = (data: CreateNoteData) => {
  return apiPost<Note>('/api/notes', data)
}

export const updateNote = (id: number, data: Partial<CreateNoteData>) => {
  return apiPatch<Note>(`/api/notes/${id}`, data)
}

export const deleteNote = (id: number) => {
  return apiDelete<void>(`/api/notes/${id}`)
}
