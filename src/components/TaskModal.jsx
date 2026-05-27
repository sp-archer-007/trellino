import React, { useState, useEffect, useRef } from 'react'
import { X, Trash2, Calendar, User, Tag, Flag, AlignLeft, ArrowRight } from 'lucide-react'
import {
  PRIORITIES, LABELS, ASSIGNEES,
  PRIORITY_CONFIG, LABEL_CONFIG, ASSIGNEE_CONFIG
} from '../data/initialTasks.js'

function FieldLabel({ icon: Icon, children }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: '6px',
      fontSize: '11px', fontWeight: '600',
      color: '#5a5a72',
      textTransform: 'uppercase', letterSpacing: '0.06em',
      marginBottom: '6px',
    }}>
      <Icon size={11} />
      {children}
    </div>
  )
}

function SelectBadge({ value, config, placeholder, onChange, options }) {
  return (
    <div style={{ position: 'relative' }}>
      <select
        value={value || ''}
        onChange={e => onChange(e.target.value)}
        style={{
          background: value ? (config[value]?.bg || '#252535') : '#1e1e2c',
          border: `1px solid ${value ? (config[value]?.color + '40' || '#3a3a50') : '#2a2a3a'}`,
          borderRadius: '7px',
          color: value ? (config[value]?.color || '#e8e8f0') : '#5a5a72',
          fontSize: '13px',
          fontWeight: '600',
          padding: '7px 12px',
          width: '100%',
          cursor: 'pointer',
          appearance: 'none',
          WebkitAppearance: 'none',
          outline: 'none',
          fontFamily: 'inherit',
          transition: 'all 0.15s ease',
        }}
      >
        <option value="">{placeholder}</option>
        {options.map(opt => (
          <option key={opt} value={opt}>{opt}</option>
        ))}
      </select>
    </div>
  )
}

export default function TaskModal({ task, onUpdate, onDelete, onClose, columns }) {
  const [form, setForm] = useState({ ...task })
  const [confirmDelete, setConfirmDelete] = useState(false)
  const panelRef = useRef(null)

  useEffect(() => {
    setForm({ ...task })
    setConfirmDelete(false)
  }, [task])

  const handleChange = (field, value) => {
    setForm(prev => {
      const updated = { ...prev, [field]: value }
      onUpdate(updated)
      return updated
    })
  }

  const handleDelete = () => {
    if (confirmDelete) {
      onDelete(task.id)
    } else {
      setConfirmDelete(true)
    }
  }

  // Close on backdrop click
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose()
  }

  // Close on Escape
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  const formatDate = (iso) => {
    try {
      return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    } catch { return '' }
  }

  const assigneeCfg = ASSIGNEE_CONFIG[form.assignee] || null

  return (
    <div
      onClick={handleBackdropClick}
      style={{
        position: 'fixed', inset: 0,
        background: 'rgba(0,0,0,0.6)',
        backdropFilter: 'blur(4px)',
        zIndex: 1000,
        display: 'flex',
        justifyContent: 'flex-end',
        animation: 'backdropFadeIn 0.2s ease',
      }}
    >
      <div
        ref={panelRef}
        style={{
          width: '420px',
          maxWidth: '100vw',
          height: '100%',
          background: '#13131b',
          borderLeft: '1px solid #2a2a3a',
          display: 'flex',
          flexDirection: 'column',
          animation: 'slideInRight 0.25s ease',
          overflow: 'hidden',
        }}
      >
        {/* Panel header */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '16px 20px',
          borderBottom: '1px solid #1e1e2a',
          flexShrink: 0,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            {/* Column indicator */}
            {columns && (
              <div style={{
                display: 'flex', alignItems: 'center', gap: '5px',
                padding: '3px 10px',
                background: '#1a1a24',
                border: '1px solid #2a2a3a',
                borderRadius: '6px',
                fontSize: '11px',
                fontWeight: '600',
                color: '#9090a8',
              }}>
                {columns.find(c => c.id === form.columnId)?.label || 'Unknown'}
              </div>
            )}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {/* Delete button */}
            <button
              onClick={handleDelete}
              style={{
                display: 'flex', alignItems: 'center', gap: '5px',
                padding: '6px 10px',
                background: confirmDelete ? '#3f1212' : 'transparent',
                border: `1px solid ${confirmDelete ? '#ef4444' : '#2a2a3a'}`,
                borderRadius: '7px',
                color: confirmDelete ? '#ef4444' : '#5a5a72',
                fontSize: '12px',
                cursor: 'pointer',
                transition: 'all 0.15s ease',
              }}
              onMouseEnter={e => {
                if (!confirmDelete) {
                  e.currentTarget.style.background = 'rgba(239,68,68,0.08)'
                  e.currentTarget.style.borderColor = 'rgba(239,68,68,0.4)'
                  e.currentTarget.style.color = '#ef4444'
                }
              }}
              onMouseLeave={e => {
                if (!confirmDelete) {
                  e.currentTarget.style.background = 'transparent'
                  e.currentTarget.style.borderColor = '#2a2a3a'
                  e.currentTarget.style.color = '#5a5a72'
                }
              }}
            >
              <Trash2 size={12} />
              {confirmDelete ? 'Confirm delete?' : 'Delete'}
            </button>

            {confirmDelete && (
              <button
                onClick={() => setConfirmDelete(false)}
                style={{
                  padding: '6px 10px',
                  background: 'transparent',
                  border: '1px solid #2a2a3a',
                  borderRadius: '7px',
                  color: '#9090a8',
                  fontSize: '12px',
                  cursor: 'pointer',
                }}
              >
                Cancel
              </button>
            )}

            <button
              onClick={onClose}
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                width: 30, height: 30,
                background: 'transparent',
                border: '1px solid #2a2a3a',
                borderRadius: '7px',
                color: '#5a5a72',
                cursor: 'pointer',
                transition: 'all 0.15s ease',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = '#252535'; e.currentTarget.style.color = '#e8e8f0' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#5a5a72' }}
            >
              <X size={14} />
            </button>
          </div>
        </div>

        {/* Scrollable body */}
        <div style={{
          flex: 1, overflow: 'auto',
          padding: '20px',
          display: 'flex', flexDirection: 'column', gap: '20px',
        }}>
          {/* Title */}
          <div>
            <textarea
              value={form.title}
              onChange={e => handleChange('title', e.target.value)}
              placeholder="Task title..."
              rows={2}
              style={{
                fontSize: '18px',
                fontWeight: '600',
                letterSpacing: '-0.02em',
                background: 'transparent',
                border: 'none',
                boxShadow: 'none',
                color: '#e8e8f0',
                padding: '0',
                resize: 'none',
                lineHeight: '1.4',
                minHeight: 'unset',
              }}
            />
          </div>

          {/* Description */}
          <div>
            <FieldLabel icon={AlignLeft}>Description</FieldLabel>
            <textarea
              value={form.description || ''}
              onChange={e => handleChange('description', e.target.value)}
              placeholder="Add a description..."
              rows={4}
              style={{
                fontSize: '13px',
                lineHeight: '1.6',
                color: '#9090a8',
                background: '#1a1a24',
              }}
            />
          </div>

          {/* Two-column grid for metadata */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            {/* Priority */}
            <div>
              <FieldLabel icon={Flag}>Priority</FieldLabel>
              <SelectBadge
                value={form.priority}
                config={PRIORITY_CONFIG}
                placeholder="Set priority"
                onChange={v => handleChange('priority', v)}
                options={PRIORITIES}
              />
            </div>

            {/* Label */}
            <div>
              <FieldLabel icon={Tag}>Label</FieldLabel>
              <SelectBadge
                value={form.label}
                config={LABEL_CONFIG}
                placeholder="Set label"
                onChange={v => handleChange('label', v)}
                options={LABELS}
              />
            </div>
          </div>

          {/* Assignee */}
          <div>
            <FieldLabel icon={User}>Assignee</FieldLabel>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {ASSIGNEES.map(name => {
                const cfg = ASSIGNEE_CONFIG[name]
                const selected = form.assignee === name
                return (
                  <button
                    key={name}
                    onClick={() => handleChange('assignee', selected ? '' : name)}
                    style={{
                      display: 'flex', alignItems: 'center', gap: '7px',
                      padding: '6px 12px',
                      background: selected ? (cfg.bg || 'rgba(124,58,237,0.15)') : '#1a1a24',
                      border: `1px solid ${selected ? (cfg.color + '60') : '#2a2a3a'}`,
                      borderRadius: '7px',
                      color: selected ? cfg.color : '#9090a8',
                      fontSize: '13px',
                      fontWeight: selected ? '600' : '400',
                      cursor: 'pointer',
                      transition: 'all 0.15s ease',
                    }}
                    onMouseEnter={e => {
                      if (!selected) {
                        e.currentTarget.style.background = cfg.bg || 'rgba(124,58,237,0.08)'
                        e.currentTarget.style.borderColor = cfg.color + '40'
                        e.currentTarget.style.color = cfg.color
                      }
                    }}
                    onMouseLeave={e => {
                      if (!selected) {
                        e.currentTarget.style.background = '#1a1a24'
                        e.currentTarget.style.borderColor = '#2a2a3a'
                        e.currentTarget.style.color = '#9090a8'
                      }
                    }}
                  >
                    <div style={{
                      width: 20, height: 20, borderRadius: '50%',
                      background: selected ? cfg.bg : '#252535',
                      border: `1.5px solid ${cfg.color}60`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '9px', fontWeight: '700', color: cfg.color,
                    }}>
                      {name.slice(0, 2).toUpperCase()}
                    </div>
                    {name}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Move to column */}
          <div>
            <FieldLabel icon={ArrowRight}>Move to Column</FieldLabel>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {columns && columns.map(col => {
                const selected = form.columnId === col.id
                return (
                  <button
                    key={col.id}
                    onClick={() => handleChange('columnId', col.id)}
                    style={{
                      padding: '5px 12px',
                      background: selected ? 'rgba(124,58,237,0.15)' : '#1a1a24',
                      border: `1px solid ${selected ? 'rgba(124,58,237,0.5)' : '#2a2a3a'}`,
                      borderRadius: '6px',
                      color: selected ? '#a78bfa' : '#9090a8',
                      fontSize: '12px',
                      fontWeight: selected ? '600' : '400',
                      cursor: 'pointer',
                      transition: 'all 0.15s ease',
                    }}
                    onMouseEnter={e => {
                      if (!selected) {
                        e.currentTarget.style.background = 'rgba(124,58,237,0.08)'
                        e.currentTarget.style.borderColor = 'rgba(124,58,237,0.3)'
                        e.currentTarget.style.color = '#a78bfa'
                      }
                    }}
                    onMouseLeave={e => {
                      if (!selected) {
                        e.currentTarget.style.background = '#1a1a24'
                        e.currentTarget.style.borderColor = '#2a2a3a'
                        e.currentTarget.style.color = '#9090a8'
                      }
                    }}
                  >
                    {col.label}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Created at */}
          {form.createdAt && (
            <div style={{
              display: 'flex', alignItems: 'center', gap: '6px',
              padding: '10px 12px',
              background: '#1a1a24',
              border: '1px solid #1e1e2a',
              borderRadius: '8px',
            }}>
              <Calendar size={12} color="#5a5a72" />
              <span style={{ fontSize: '12px', color: '#5a5a72' }}>
                Created {formatDate(form.createdAt)}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
