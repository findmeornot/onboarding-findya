import { useEffect } from 'react'
import {
  Button,
  Input,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  Textarea,
} from '@heroui/react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { format } from 'date-fns'
import { Calendar, FileText } from 'lucide-react'
import type { Note } from '@/types/note'
import type { NoteFormData } from '@/lib/schemas/notes'
import { noteSchema } from '@/lib/schemas/notes'

interface NoteFormModalProps {
  isOpen: boolean
  onOpenChange: (open: boolean) => void
  editingNote: Note | null
  onSubmit: (data: NoteFormData) => void
  isLoading?: boolean
  isReadOnly?: boolean
}

function DetailRow({ label, value }: { label: string; value?: string }) {
  return (
    <div className="flex flex-col gap-1 py-3 px-4 rounded-xl bg-default-50 border border-default-100">
      <span className="text-[10px] font-bold text-default-400 uppercase tracking-widest">{label}</span>
      <span className="text-sm font-medium text-default-700 whitespace-pre-wrap">{value || 'N/A'}</span>
    </div>
  )
}

export function NoteFormModal({
  isOpen,
  onOpenChange,
  editingNote,
  onSubmit,
  isLoading = false,
  isReadOnly = false,
}: NoteFormModalProps) {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<NoteFormData>({
    resolver: zodResolver(noteSchema),
    defaultValues: {
      title: '',
      content: '',
    },
  })

  const contentValue = watch('content') || ''
  const MAX_CHARS = 1000

  useEffect(() => {
    if (isOpen) {
      if (editingNote) {
        reset({ title: editingNote.title, content: editingNote.content || '' })
      } else {
        reset({ title: '', content: '' })
      }
    }
  }, [isOpen, editingNote, reset])

  return (
    <Modal
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      size="2xl"
      scrollBehavior="inside"
      backdrop="blur"
      classNames={{
        base: 'bg-white dark:bg-content1 rounded-3xl',
        header: 'border-b border-default-100 pb-4',
        footer: 'border-t border-default-100 pt-4',
      }}
    >
      <ModalContent>
        {(onClose) => (
          <>
            <ModalHeader className="flex gap-3 items-center">
              <div className="w-10 h-10 rounded-2xl bg-primary-50 dark:bg-primary-900/20 flex items-center justify-center text-primary">
                <FileText size={22} />
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-xl font-bold">
                  {isReadOnly ? 'Note Details' : editingNote ? 'Edit Note' : 'Create New Note'}
                </span>
                {!isReadOnly && (
                  <span className="text-xs text-default-400 font-normal">
                    {editingNote ? 'Make changes to your existing note.' : 'Capture your thoughts and ideas.'}
                  </span>
                )}
              </div>
            </ModalHeader>

            <ModalBody className="py-6">
              {isReadOnly ? (
                <div className="flex flex-col gap-6">
                  <div className="flex flex-col gap-2">
                    <h4 className="text-2xl font-bold text-default-800">{editingNote?.title}</h4>
                    <div className="flex items-center gap-4 text-xs text-default-400">
                      <div className="flex items-center gap-1">
                        <Calendar size={12} />
                        {editingNote && format(new Date(editingNote.createdAt), 'MMMM dd, yyyy')}
                      </div>
                    </div>
                  </div>
                  <div className="p-6 rounded-2xl bg-default-50 border border-default-100 min-h-[200px]">
                    <p className="text-default-700 leading-relaxed whitespace-pre-wrap">
                      {editingNote?.content || <span className="italic text-default-300">No content provided</span>}
                    </p>
                  </div>
                </div>
              ) : (
                <form id="note-form" onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
                  <Input
                    {...register('title')}
                    label="Title"
                    placeholder="Enter a descriptive title..."
                    variant="bordered"
                    labelPlacement="outside"
                    size="lg"
                    errorMessage={errors.title?.message}
                    isInvalid={!!errors.title}
                    classNames={{
                      label: 'font-semibold text-default-700 mb-1',
                      inputWrapper: 'rounded-2xl border-default-200 hover:border-primary focus-within:border-primary transition-colors',
                    }}
                  />
                  <div className="flex flex-col gap-1">
                    <Textarea
                      {...register('content')}
                      label="Content"
                      placeholder="Write your note content here..."
                      variant="bordered"
                      labelPlacement="outside"
                      minRows={8}
                      errorMessage={errors.content?.message}
                      isInvalid={!!errors.content}
                      classNames={{
                        label: 'font-semibold text-default-700 mb-1',
                        inputWrapper: 'rounded-2xl border-default-200 hover:border-primary focus-within:border-primary transition-colors py-3',
                      }}
                    />
                    <div className="flex justify-end pr-1">
                      <span className={`text-[10px] font-bold tracking-wider uppercase ${contentValue.length > MAX_CHARS ? 'text-danger' : 'text-default-400'}`}>
                        {contentValue.length} / {MAX_CHARS} Characters
                      </span>
                    </div>
                  </div>
                </form>
              )}
            </ModalBody>

            <ModalFooter>
              <Button variant="flat" onPress={onClose} className="font-semibold rounded-xl px-6">
                {isReadOnly ? 'Close' : 'Cancel'}
              </Button>
              {!isReadOnly && (
                <Button color="primary" type="submit" form="note-form" isLoading={isLoading} className="px-10 font-bold rounded-xl shadow-lg shadow-primary/20">
                  {editingNote ? 'Update Note' : 'Create Note'}
                </Button>
              )}
            </ModalFooter>
          </>
        )}
      </ModalContent>
    </Modal>
  )
}
