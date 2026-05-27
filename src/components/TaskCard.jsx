import React from 'react'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { GripVertical } from 'lucide-react'
import { PRIORITY_CONFIG, LABEL_CONFIG, ASSIGNEE_CONFIG } from '../data/initialTasks.js'

function PriorityDot({ priority }) {
  const cfg = PRIORITY_CONFIG[priority]
  if (!cfg) return null
  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center', gap: '4px',
      padding: '2px 7px',
      background: cfg.bg,
      borderRadius: '4px',
      border: `1px solid ${cfg.color}22`,
    }}>
      <div style={{
        width: 5, height: 5,
        borderRadius: '50%',
        background: cfg.color,
        boxShadow: `0 0 4px ${cfg.color}80`,
        flexShrink: 0,
      }} />
      <span style={{ fontSize: '10px', fontWeight: '600', color: cfg.color, letterSpacing: '0.02em' }}>
        {priority.toUpperCase()}
      </span>
    </div>
  )
}

function LabelTag({ label }) {
  if (!label) return null
  const cfg = LABEL_CONFIG[label]
  if (!cfg) return null
  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center',
      padding: '2px 7px',
      background: cfg.bg,
      borderRadius: '4px',
      fontSize: '10px',
      fontWeight: '600',
      color: cfg.color,
      letterSpacing: '0.02em',
    }}>
      {label}
    </div>
  )
}

function AssigneeAvatar({ assignee }) {
  if (!assignee) return null
  const cfg = ASSIGNEE_CONFIG[assignee] || { color: '#9090a8', bg: 'rgba(144,144,168,0.2)' }
  return (
    <div
      title={assignee}
      style={{
        width: 22, height: 22,
        borderRadius: '50%',
        background: cfg.bg,
        border: `1.5px solid ${cfg.color}60`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '9px', fontWeight: '700',
        color: cfg.color,
        flexShrink: 0,
        letterSpacing: '0.02em',
      }}
    >
      {assignee.slice(0, 2).toUpperCase()}
    </div>
  )
}

export default function TaskCard({ task, onEdit }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition: isDragging ? 'none' : transition,
  }

  return (
    <div
      ref={setNodeRef}
      style={{
        ...style,
        position: 'relative',
        background: isDragging ? '#252535' : '#1a1a24',
        border: `1px solid ${isDragging ? 'rgba(124,58,237,0.5)' : '#2a2a3a'}`,
        borderRadius: '10px',
        padding: '12px',
        cursor: isDragging ? 'grabbing' : 'pointer',
        opacity: isDragging ? 0.85 : 1,
        boxShadow: isDragging
          ? '0 16px 40px rgba(0,0,0,0.5), 0 0 0 2px rgba(124,58,237,0.3)'
          : '0 1px 3px rgba(0,0,0,0.3)',
        transition: 'box-shadow 0.15s ease, border-color 0.15s ease, background 0.15s ease',
        userSelect: 'none',
        animation: 'fadeIn 0.2s ease',
      }}
      onClick={() => !isDragging && onEdit(task)}
      onMouseEnter={e => {
        if (!isDragging) {
          e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.4), 0 0 0 1px rgba(124,58,237,0.2)'
          e.currentTarget.style.borderColor = '#3a3a50'
          e.currentTarget.style.background = '#1e1e2c'
        }
      }}
      onMouseLeave={e => {
        if (!isDragging) {
          e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.3)'
          e.currentTarget.style.borderColor = '#2a2a3a'
          e.currentTarget.style.background = '#1a1a24'
        }
      }}
    >
      {/* Drag handle */}
      <div
        {...attributes}
        {...listeners}
        onClick={e => e.stopPropagation()}
        style={{
          position: 'absolute',
          top: '8px',
          right: '8px',
          padding: '3px',
          borderRadius: '4px',
          color: '#3a3a50',
          cursor: 'grab',
          display: 'flex',
          alignItems: 'center',
          transition: 'color 0.15s ease',
        }}
        onMouseEnter={e => e.currentTarget.style.color = '#7c3aed'}
        onMouseLeave={e => e.currentTarget.style.color = '#3a3a50'}
      >
        <GripVertical size={12} />
      </div>

      {/* Title */}
      <div style={{
        fontSize: '13px',
        fontWeight: '500',
        color: '#e8e8f0',
        lineHeight: '1.4',
        marginBottom: '10px',
        paddingRight: '20px',
        letterSpacing: '-0.01em',
      }}>
        {task.title}
      </div>

      {/* Bottom row: badges + assignee */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '5px',
        flexWrap: 'wrap',
      }}>
        <PriorityDot priority={task.priority} />
        <LabelTag label={task.label} />
        <div style={{ marginLeft: 'auto' }}>
          <AssigneeAvatar assignee={task.assignee} />
        </div>
      </div>
    </div>
  )
}
