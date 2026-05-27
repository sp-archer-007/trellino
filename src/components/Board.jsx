import React, { useState } from 'react'
import {
  DndContext,
  DragOverlay,
  closestCorners,
  PointerSensor,
  useSensor,
  useSensors,
  defaultDropAnimationSideEffects,
} from '@dnd-kit/core'
import Column from './Column.jsx'
import TaskCard from './TaskCard.jsx'

const dropAnimation = {
  sideEffects: defaultDropAnimationSideEffects({
    styles: {
      active: { opacity: '0.5' },
    },
  }),
}

export default function Board({ tasks, columns, onMoveTask, onEditTask, onAddTask }) {
  const [activeTask, setActiveTask] = useState(null)

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 6,
      },
    })
  )

  const getTasksByColumn = (columnId) =>
    tasks.filter(t => t.columnId === columnId)

  const handleDragStart = ({ active }) => {
    const task = tasks.find(t => t.id === active.id)
    setActiveTask(task || null)
  }

  const handleDragEnd = ({ active, over }) => {
    setActiveTask(null)
    if (!over || active.id === over.id) return

    const activeTask = tasks.find(t => t.id === active.id)
    if (!activeTask) return

    // over.id could be a column id or a task id
    const isColumnDrop = columns.some(c => c.id === over.id)

    if (isColumnDrop) {
      // Dropped onto column directly
      if (activeTask.columnId !== over.id) {
        onMoveTask(active.id, over.id, null)
      }
    } else {
      // Dropped onto a task
      const overTask = tasks.find(t => t.id === over.id)
      if (!overTask) return
      const newColumnId = overTask.columnId
      onMoveTask(active.id, newColumnId, over.id)
    }
  }

  const handleDragOver = ({ active, over }) => {
    if (!over) return

    const activeTask = tasks.find(t => t.id === active.id)
    if (!activeTask) return

    const isColumnDrop = columns.some(c => c.id === over.id)

    if (isColumnDrop && activeTask.columnId !== over.id) {
      onMoveTask(active.id, over.id, null)
    } else if (!isColumnDrop) {
      const overTask = tasks.find(t => t.id === over.id)
      if (overTask && overTask.columnId !== activeTask.columnId) {
        onMoveTask(active.id, overTask.columnId, over.id)
      }
    }
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragOver={handleDragOver}
    >
      <div style={{
        display: 'flex',
        gap: '16px',
        padding: '20px 24px',
        overflowX: 'auto',
        overflowY: 'hidden',
        height: '100%',
        alignItems: 'flex-start',
      }}>
        {columns.map(column => (
          <Column
            key={column.id}
            column={column}
            tasks={getTasksByColumn(column.id)}
            onEditTask={onEditTask}
            onAddTask={onAddTask}
          />
        ))}
      </div>

      <DragOverlay dropAnimation={dropAnimation}>
        {activeTask ? (
          <div style={{
            transform: 'rotate(2deg)',
            filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.6))',
          }}>
            <TaskCard task={activeTask} onEdit={() => {}} />
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  )
}
