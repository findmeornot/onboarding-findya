# Features

This document tracks custom features added to the Nestplate boilerplate.

## Notes Feature

A simple CRUD feature for managing personal notes.

### Backend
- **Entity**: `Note` (`id`, `title`, `content`, `createdAt`, `updatedAt`, `deletedAt`)
- **Service**: `NotesService` (extends `BaseService<Note>`)
- **Permissions**:
  - `notes.create`: Create a new note
  - `notes.read`: View notes
  - `notes.update`: Edit notes
  - `notes.delete`: Soft-delete notes
  - `menu.notes`: Access the notes menu in the sidebar

### Frontend
- **Route**: `/notes`
- **Components**: Note grid, DataTable view, Creation/Edition modal.
- **State**: `useNotes` hook with TanStack Query.
