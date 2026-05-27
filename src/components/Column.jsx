import React, { useState } from 'react'
import { useDroppable } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { Archive, Circle, Clock, Eye, CheckCircle, Plus, X, Check } from 'lucide-react'
import TaskCard from './TaskCard.jsx'

const ICONS = {
  'archive':      Archive,
  'circle':       Circle,
  'clock':        Clock,
  'eye':          Eye,
  'check-circle': CheckCircle,
}

const COLUMN_ACCENT = {
  'backlog':     { color: '#5a5a72', glow: 'rgba(90,90,114,0.15)' },
  'todo':        { color: '#6366f1', glow: 'rgba(99,102,241,0.15)' },
  'in-progress': { color: '#f97316', glow: 'rgba(249,115,22,0.15)' },
  'in-review':   { color: '#eab308', glow: 'rgba(234,179,8,0.15)' },
  'done':        { color: '#22c55e', glow: 'rgba(34,197,94,0.15)' },
}

function InlineAddForm({ onAdd, onCancel }) {
  const [title, setTitle] = useState('')

  const handleSubmit = () => {
    const trimmed = title.trim()
    if (!trimmed) return
    onAdd(trimmed)
    setTitle('')
  }

  const handleKey = (e) => {
    if (e.key === 'Enter') handleSubmit()
    if (e.key === 'Escape') onCancel()
  }

  return (
    <div style={{
      marginTop: '8px',
      background: '#1e1e2c',
      border: '1px solid rgba(124,58,237,0.3)',
      borderRadius: '8px',
      padding: '8px',
      animation: 'fadeIn 0.15s ease',
    }}>
      <input
        autoFocus
        value={title}
        onChange={e => setTitle(e.target.value)}
        onKeyDown={handleKey}
        placeholder="Task title..."
        style={{
          background: 'transparent',
          border: 'none',
          boxShadow: 'none',
          padding: '4px 0',
          fontSize: '13px',
          color: '#e8e8f0',
          width: '100%',
          outline: 'none',
        }}
      />
      <div style={{ display: 'flex', gap: '6px', marginTop: '8px', justifyContent: 'flex-end' }}>
        <button
          onClick={onCancel}
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            width: 26, height: 26,
            background: 'transparent',
            border: '1px solid #2a2a3a',
            borderRadius: '6px',
            color: '#5a5a72',
            cursor: 'pointer',
            transition: 'all 0.15s ease',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = '#2a2a3a'; e.currentTarget.style.color = '#e8e8f0' }}
          onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#5a5a72' }}
        >
          <X size={12} />
        </button>
        <button
          onClick={handleSubmit}
          disabled={!title.trim()}
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            width: 26, height: 26,
            background: title.trim() ? 'rgba(124,58,237,0.8)' : 'rgba(124,58,237,0.2)',
            border: '1px solid rgba(124,58,237,0.4)',
            borderRadius: '6px',
            color: title.trim() ? '#fff' : '#7c3aed',
            cursor: title.trim() ? 'pointer' : 'not-allowed',
            transition: 'all 0.15s ease',
          }}
        >
          <Check size={12} />
        </button>
      </div>
    </div>
  )
}

export default function Column({ column, tasks, onEditTask, onAddTask }) {
  const [adding, setAdding] = useState(false)
  const { setNodeRef, isOver } = useDroppable({ id: column.id })
  const accent = COLUMN_ACCENT[column.id] || { color: '#5a5a72', glow: 'rgba(90,90,114,0.15)' }
  const Icon = ICONS[column.icon] || Circle

  const handleAdd = (title) => {
    onAddTask({
      title,
      description: '',
      priority: 'Medium',
      label: '',
      assignee: '',
      columnId: column.id,
    })
    setAdding(false)
  }

  const taskIds = tasks.map(t => t.id)

  return (
    <div style={{
      width: '300px',
      flexShrink: 0,
      display: 'flex',
      flexDirection: 'column',
      maxHeight: '100%',
    }}>
      {/* Column header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        padding: '0 4px 10px 4px',
        flexShrink: 0,
      }}>
        <div style={{
          width: 28, height: 28,
          borderRadius: '7px',
          background: accent.glow,
          border: `1px solid ${accent.color}30`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0,
        }}>
          <Icon size={13} color={accent.color} />
        </div>
        <span style={{
          fontSize: '13px',
          fontWeight: '600',
          color: '#c8c8d8',
          letterSpacing: '-0.01em',
          flex: 1,
        }}>
          {column.label}
        </span>
        <div style={{
          minWidth: 20, height: 20,
          padding: '0 6px',
          borderRadius: '5px',
          background: '#252535',
          border: '1px solid #2a2a3a',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '11px',
          fontWeight: '600',
          color: tasks.length > 0 ? accent.color : '#5a5a72',
          transition: 'color 0.2s ease',
        }}>
          {tasks.length}
        </div>
      </div>

      {/* Drop zone */}
      <div
        ref={setNodeRef}
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
          padding: '8px',
          background: isOver ? 'rgba(124,58,237,0.04)' : '#13131b',
          border: `1px solid ${isOver ? 'rgba(124,58,237,0.25)' : '#1e1e2a'}`,
          borderRadius: '12px',
          overflowY: 'auto',
          minHeight: '80px',
          transition: 'background 0.15s ease, border-color 0.15s ease',
        }}
      >
        <SortableContext items={taskIds} strategy={verticalListSortingStrategy}>
          {tasks.map(task => (
            <TaskCard key={task.id} task={task} onEdit={onEditTask} />
          ))}
        </SortableContext>

        {tasks.length === 0 && !adding && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            height: '60px',
            color: '#3a3a50',
            fontSize: '12px',
            fontStyle: 'italic',
          }}>
            Drop tasks here
          </div>
        )}

        {/* Inline add form */}
        {adding && (
          <InlineAddForm
            onAdd={handleAdd}
            onCancel={() => setAdding(false)}
          />
        )}

        {/* Add task button */}
        {!adding && (
          <button
            onClick={() => setAdding(true)}
            style={{
              display: 'flex', alignItems: 'center', gap: '6px',
              padding: '7px 8px',
              background: 'transparent',
              border: '1px dashed #2a2a3a',
              borderRadius: '8px',
              color: '#5a5a72',
              fontSize: '12px',
              fontWeight: '500',
              cursor: 'pointer',
              transition: 'all 0.15s ease',
              width: '100%',
              justifyContent: 'center',
              marginTop: tasks.length > 0 ? '2px' : '0',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = 'rgba(124,58,237,0.06)'
              e.currentTarget.style.borderColor = 'rgba(124,58,237,0.3)'
              e.currentTarget.style.color = '#a78bfa'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'transparent'
              e.currentTarget.style.borderColor = '#2a2a3a'
              e.currentTarget.style.color = '#5a5a72'
            }}
          >
            <Plus size={12} />
            Add task
          </button>
        )}
      </div>
    </div>
  )
}
