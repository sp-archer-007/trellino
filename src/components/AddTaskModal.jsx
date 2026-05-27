import React, { useState, useEffect } from 'react'
import { X, Plus, ChevronDown } from 'lucide-react'
import {
  PRIORITIES, LABELS, ASSIGNEES,
  PRIORITY_CONFIG, LABEL_CONFIG, ASSIGNEE_CONFIG
} from '../data/initialTasks.js'

export default function AddTaskModal({ columns, onAdd, onClose }) {
  const [form, setForm] = useState({
    title: '',
    description: '',
    priority: 'Medium',
    label: '',
    assignee: '',
    columnId: columns[1]?.id || columns[0]?.id || '',
  })
  const [errors, setErrors] = useState({})

  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  const set = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }))
    setErrors(prev => ({ ...prev, [field]: '' }))
  }

  const validate = () => {
    const errs = {}
    if (!form.title.trim()) errs.title = 'Title is required'
    return errs
  }

  const handleSubmit = () => {
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    onAdd({ ...form, title: form.title.trim() })
    onClose()
  }

  const handleKey = (e) => {
    if (e.key === 'Enter' && e.metaKey) handleSubmit()
  }

  const labelStyle = {
    fontSize: '11px', fontWeight: '600',
    color: '#5a5a72', textTransform: 'uppercase',
    letterSpacing: '0.06em', marginBottom: '6px', display: 'block',
  }

  const inputStyle = {
    background: '#1a1a24',
    border: '1px solid #2a2a3a',
    borderRadius: '8px',
    color: '#e8e8f0',
    fontSize: '13px',
    padding: '8px 12px',
    width: '100%',
    outline: 'none',
    transition: 'border-color 0.15s ease, box-shadow 0.15s ease',
    fontFamily: 'inherit',
  }

  const selectWrapStyle = { position: 'relative' }

  const selectStyle = (value, cfg) => ({
    ...inputStyle,
    color: value ? (cfg?.[value]?.color || '#e8e8f0') : '#5a5a72',
    background: value ? (cfg?.[value]?.bg || '#1a1a24') : '#1a1a24',
    borderColor: value ? (cfg?.[value]?.color + '40' || '#2a2a3a') : '#2a2a3a',
    cursor: 'pointer',
    appearance: 'none',
    WebkitAppearance: 'none',
    paddingRight: '28px',
  })

  return (
    <div
      onClick={e => e.target === e.currentTarget && onClose()}
      style={{
        position: 'fixed', inset: 0,
        background: 'rgba(0,0,0,0.7)',
        backdropFilter: 'blur(6px)',
        zIndex: 1000,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '20px',
        animation: 'backdropFadeIn 0.2s ease',
      }}
    >
      <div
        onKeyDown={handleKey}
        style={{
          width: '480px',
          maxWidth: '100%',
          background: '#13131b',
          border: '1px solid #2a2a3a',
          borderRadius: '16px',
          overflow: 'hidden',
          boxShadow: '0 24px 80px rgba(0,0,0,0.8), 0 0 0 1px rgba(124,58,237,0.1)',
          animation: 'scaleIn 0.2s ease',
        }}
      >
        {/* Header */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '18px 20px',
          borderBottom: '1px solid #1e1e2a',
        }}>
          <div>
            <div style={{ fontSize: '15px', fontWeight: '700', color: '#e8e8f0', letterSpacing: '-0.01em' }}>
              Create New Task
            </div>
            <div style={{ fontSize: '12px', color: '#5a5a72', marginTop: '2px' }}>
              Press ⌘↵ to save quickly
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              width: 30, height: 30,
              background: 'transparent',
              border: '1px solid #2a2a3a',
              borderRadius: '8px',
              color: '#5a5a72', cursor: 'pointer',
              transition: 'all 0.15s ease',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = '#252535'; e.currentTarget.style.color = '#e8e8f0' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#5a5a72' }}
          >
            <X size={14} />
          </button>
        </div>

        {/* Form body */}
        <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* Title */}
          <div>
            <label style={labelStyle}>Title *</label>
            <input
              autoFocus
              value={form.title}
              onChange={e => set('title', e.target.value)}
              placeholder="What needs to be done?"
              style={{
                ...inputStyle,
                fontSize: '14px',
                fontWeight: '500',
                borderColor: errors.title ? '#ef4444' : '#2a2a3a',
              }}
            />
            {errors.title && (
              <div style={{ fontSize: '11px', color: '#ef4444', marginTop: '4px' }}>
                {errors.title}
              </div>
            )}
          </div>

          {/* Description */}
          <div>
            <label style={labelStyle}>Description</label>
            <textarea
              value={form.description}
              onChange={e => set('description', e.target.value)}
              placeholder="Optional description..."
              rows={3}
              style={{ ...inputStyle, resize: 'none', minHeight: 'unset', lineHeight: '1.5' }}
            />
          </div>

          {/* Row: Priority + Label */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <label style={labelStyle}>Priority</label>
              <div style={selectWrapStyle}>
                <select
                  value={form.priority}
                  onChange={e => set('priority', e.target.value)}
                  style={selectStyle(form.priority, PRIORITY_CONFIG)}
                >
                  {PRIORITIES.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
                <ChevronDown size={12} style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: '#5a5a72' }} />
              </div>
            </div>
            <div>
              <label style={labelStyle}>Label</label>
              <div style={selectWrapStyle}>
                <select
                  value={form.label}
                  onChange={e => set('label', e.target.value)}
                  style={selectStyle(form.label, LABEL_CONFIG)}
                >
                  <option value="">No label</option>
                  {LABELS.map(l => <option key={l} value={l}>{l}</option>)}
                </select>
                <ChevronDown size={12} style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: '#5a5a72' }} />
              </div>
            </div>
          </div>

          {/* Column */}
          <div>
            <label style={labelStyle}>Column</label>
            <div style={selectWrapStyle}>
              <select
                value={form.columnId}
                onChange={e => set('columnId', e.target.value)}
                style={{ ...inputStyle, cursor: 'pointer', appearance: 'none', WebkitAppearance: 'none', paddingRight: '28px' }}
              >
                {columns.map(col => (
                  <option key={col.id} value={col.id}>{col.label}</option>
                ))}
              </select>
              <ChevronDown size={12} style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: '#5a5a72' }} />
            </div>
          </div>

          {/* Assignee */}
          <div>
            <label style={labelStyle}>Assignee</label>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {ASSIGNEES.map(name => {
                const cfg = ASSIGNEE_CONFIG[name]
                const selected = form.assignee === name
                return (
                  <button
                    key={name}
                    type="button"
                    onClick={() => set('assignee', selected ? '' : name)}
                    style={{
                      display: 'flex', alignItems: 'center', gap: '6px',
                      padding: '5px 10px',
                      background: selected ? cfg.bg : '#1a1a24',
                      border: `1px solid ${selected ? cfg.color + '60' : '#2a2a3a'}`,
                      borderRadius: '7px',
                      color: selected ? cfg.color : '#9090a8',
                      fontSize: '12px',
                      fontWeight: selected ? '600' : '400',
                      cursor: 'pointer',
                      transition: 'all 0.15s ease',
                    }}
                    onMouseEnter={e => {
                      if (!selected) {
                        e.currentTarget.style.background = cfg.bg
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
                      width: 18, height: 18, borderRadius: '50%',
                      background: selected ? cfg.bg : '#252535',
                      border: `1.5px solid ${cfg.color}60`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '8px', fontWeight: '700', color: cfg.color,
                    }}>
                      {name.slice(0, 2).toUpperCase()}
                    </div>
                    {name}
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div style={{
          display: 'flex', gap: '8px', justifyContent: 'flex-end',
          padding: '16px 20px',
          borderTop: '1px solid #1e1e2a',
          background: '#0f0f13',
        }}>
          <button
            onClick={onClose}
            style={{
              padding: '8px 16px',
              background: 'transparent',
              border: '1px solid #2a2a3a',
              borderRadius: '8px',
              color: '#9090a8',
              fontSize: '13px',
              cursor: 'pointer',
              transition: 'all 0.15s ease',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = '#1a1a24'; e.currentTarget.style.color = '#e8e8f0' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#9090a8' }}
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            style={{
              display: 'flex', alignItems: 'center', gap: '6px',
              padding: '8px 18px',
              background: 'linear-gradient(135deg, #7c3aed, #6d28d9)',
              border: '1px solid rgba(124,58,237,0.5)',
              borderRadius: '8px',
              color: '#fff',
              fontSize: '13px',
              fontWeight: '600',
              cursor: 'pointer',
              boxShadow: '0 2px 12px rgba(124,58,237,0.3)',
              transition: 'all 0.15s ease',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'translateY(-1px)'
              e.currentTarget.style.boxShadow = '0 4px 20px rgba(124,58,237,0.5)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.boxShadow = '0 2px 12px rgba(124,58,237,0.3)'
            }}
          >
            <Plus size={14} />
            Create Task
          </button>
        </div>
      </div>
    </div>
  )
}
