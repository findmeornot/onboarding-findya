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
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
      className="cursor-pointer"
      onClick={() => onView(note)}
    >
      <Card
        className="border-none bg-white dark:bg-content1 shadow-sm hover:shadow-md transition-shadow group"
      >
        <CardHeader className="flex justify-between items-start pb-1 pt-3 px-3">
          <div className="flex flex-col gap-0">
            <h3 className="font-bold text-base text-default-800 line-clamp-1 group-hover:text-primary transition-colors">
              {note.title}
            </h3>
            <div className="flex items-center gap-1.5 text-default-400">
              <Calendar size={10} />
              <span className="text-[10px]">{format(new Date(note.createdAt), 'MMM dd, yyyy')}</span>
            </div>
          </div>
          
          <div onClick={(e) => e.stopPropagation()}>
            <Dropdown>
              <DropdownTrigger>
                <Button
                  isIconOnly
                  variant="light"
                  radius="full"
                  size="sm"
                  className="text-default-400 h-8 w-8 min-w-8"
                >
                  <MoreVertical size={14} />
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
          </div>
        </CardHeader>
        
        <CardBody className="py-1 px-3">
          <p className="text-default-500 text-xs line-clamp-3 leading-snug whitespace-pre-wrap">
            {note.content || <span className="italic text-default-300 font-light">No content provided</span>}
          </p>
        </CardBody>
        
        <CardFooter className="pt-2 pb-3 px-3 border-t border-default-50 flex justify-between items-center">
           <div className="flex items-center gap-1.5 text-default-400">
            <Clock size={10} />
            <span className="text-[9px] font-medium uppercase tracking-wider">
              {format(new Date(note.updatedAt), 'HH:mm')}
            </span>
          </div>
          
          <div onClick={(e) => e.stopPropagation()}>
            <Tooltip content="Quick Edit" delay={1000}>
              <Button
                isIconOnly
                variant="flat"
                radius="full"
                size="sm"
                className="opacity-0 group-hover:opacity-100 transition-opacity h-7 w-7 min-w-7"
                onPress={() => onEdit(note)}
              >
                <Edit2 size={12} />
              </Button>
            </Tooltip>
          </div>
        </CardFooter>
      </Card>
    </motion.div>
  )
}
