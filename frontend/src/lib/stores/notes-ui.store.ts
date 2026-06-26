import { createCrudModalStore } from './create-crud-modal-store'
import type { Note } from '@/types/note'

export const useNotesUiStore = createCrudModalStore<Note>(['form'])
