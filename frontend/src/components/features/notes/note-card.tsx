import { Card, CardBody, CardFooter, CardHeader, Button, Dropdown, DropdownTrigger, DropdownMenu, DropdownItem, Tooltip } from '@heroui/react'
import { MoreVertical, Edit2, Trash2, Calendar, Clock } from 'lucide-react'
import { format } from 'date-fns'
import { motion } from 'framer-motion'
import type { Note } from '@/types/note'

interface NoteCardProps {
  note: Note
  onEdit: (note: Note) => void
  onDelete: (id: number) => void
  onView: (note: Note) => void
}

export function NoteCard({ note, onEdit, onDelete, onView }: NoteCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
    >
      <Card
        isPressable
        onPress={() => onView(note)}
        className="h-full min-h-[160px] border-none bg-white dark:bg-content1 shadow-sm hover:shadow-md transition-shadow group"
      >
        <CardHeader className="flex justify-between items-start pb-1">
          <div className="flex flex-col gap-1">
            <h3 className="font-semibold text-lg text-default-800 line-clamp-1 group-hover:text-primary transition-colors">
              {note.title}
            </h3>
            <div className="flex items-center gap-2 text-default-400">
              <Calendar size={12} />
              <span className="text-xs">{format(new Date(note.createdAt), 'MMM dd, yyyy')}</span>
            </div>
          </div>
          
          <Dropdown>
            <DropdownTrigger>
              <Button
                isIconOnly
                variant="light"
                radius="full"
                size="sm"
                className="text-default-400"
                onClick={(e) => e.stopPropagation()}
              >
                <MoreVertical size={16} />
              </Button>
            </DropdownTrigger>
            <DropdownMenu aria-label="Note actions">
              <DropdownItem
                key="edit"
                startContent={<Edit2 size={14} />}
                onPress={() => onEdit(note)}
              >
                Edit Note
              </DropdownItem>
              <DropdownItem
                key="delete"
                className="text-danger"
                color="danger"
                startContent={<Trash2 size={14} />}
                onPress={() => onDelete(note.id)}
              >
                Delete Note
              </DropdownItem>
            </DropdownMenu>
          </Dropdown>
        </CardHeader>
        
        <CardBody className="py-2">
          <p className="text-default-500 text-sm line-clamp-4 leading-relaxed whitespace-pre-wrap">
            {note.content || <span className="italic text-default-300">No content provided</span>}
          </p>
        </CardBody>
        
        <CardFooter className="pt-4 border-t border-default-50 flex justify-between items-center">
           <div className="flex items-center gap-1.5 text-default-400">
            <Clock size={12} />
            <span className="text-[10px] font-medium uppercase tracking-wider">
              Updated {format(new Date(note.updatedAt), 'HH:mm')}
            </span>
          </div>
          
          <Tooltip content="Quick Edit" delay={1000}>
            <Button
              isIconOnly
              variant="flat"
              radius="full"
              size="sm"
              className="opacity-0 group-hover:opacity-100 transition-opacity"
              onPress={() => onEdit(note)}
            >
              <Edit2 size={12} />
            </Button>
          </Tooltip>
        </CardFooter>
      </Card>
    </motion.div>
  )
}
