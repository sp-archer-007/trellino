import React from 'react'
import { Filter, X, ChevronDown } from 'lucide-react'
import { PRIORITIES, LABELS, PRIORITY_CONFIG, LABEL_CONFIG } from '../data/initialTasks.js'

export default function FilterBar({ filters, setFilters, tasks }) {
  const hasFilters = filters.priority || filters.label
  const totalVisible = tasks.length

  const clearFilters = () => setFilters({ priority: '', label: '' })

  const selectStyle = {
    background: '#1a1a24',
    border: '1px solid #2a2a3a',
    borderRadius: '7px',
    color: '#9090a8',
    fontSize: '12px',
    fontWeight: '500',
    padding: '5px 28px 5px 10px',
    height: '30px',
    cursor: 'pointer',
    appearance: 'none',
    WebkitAppearance: 'none',
    width: 'auto',
    minWidth: '110px',
    outline: 'none',
    transition: 'border-color 0.15s ease',
  }

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      padding: '8px 24px',
      background: '#0f0f13',
      borderBottom: '1px solid #1e1e2a',
      flexShrink: 0,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#5a5a72' }}>
        <Filter size={13} />
        <span style={{ fontSize: '12px', fontWeight: '500', color: '#5a5a72' }}>Filter</span>
      </div>

      {/* Priority filter */}
      <div style={{ position: 'relative' }}>
        <select
          style={{
            ...selectStyle,
            color: filters.priority ? PRIORITY_CONFIG[filters.priority]?.color : '#9090a8',
            borderColor: filters.priority ? 'rgba(124,58,237,0.4)' : '#2a2a3a',
          }}
          value={filters.priority}
          onChange={e => setFilters(f => ({ ...f, priority: e.target.value }))}
        >
          <option value="">Priority</option>
          {PRIORITIES.map(p => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
        <ChevronDown size={12} style={{
          position: 'absolute', right: '8px', top: '50%',
          transform: 'translateY(-50%)', pointerEvents: 'none',
          color: '#5a5a72',
        }} />
      </div>

      {/* Label filter */}
      <div style={{ position: 'relative' }}>
        <select
          style={{
            ...selectStyle,
            color: filters.label ? LABEL_CONFIG[filters.label]?.color : '#9090a8',
            borderColor: filters.label ? 'rgba(124,58,237,0.4)' : '#2a2a3a',
          }}
          value={filters.label}
          onChange={e => setFilters(f => ({ ...f, label: e.target.value }))}
        >
          <option value="">Label</option>
          {LABELS.map(l => (
            <option key={l} value={l}>{l}</option>
          ))}
        </select>
        <ChevronDown size={12} style={{
          position: 'absolute', right: '8px', top: '50%',
          transform: 'translateY(-50%)', pointerEvents: 'none',
          color: '#5a5a72',
        }} />
      </div>

      {/* Clear filters */}
      {hasFilters && (
        <button
          onClick={clearFilters}
          style={{
            display: 'flex', alignItems: 'center', gap: '4px',
            padding: '4px 10px',
            background: 'rgba(124,58,237,0.12)',
            border: '1px solid rgba(124,58,237,0.3)',
            borderRadius: '6px',
            color: '#a78bfa',
            fontSize: '12px',
            fontWeight: '500',
            cursor: 'pointer',
            transition: 'all 0.15s ease',
          }}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(124,58,237,0.2)'}
          onMouseLeave={e => e.currentTarget.style.background = 'rgba(124,58,237,0.12)'}
        >
          <X size={11} />
          Clear
        </button>
      )}

      <div style={{ marginLeft: 'auto', color: '#5a5a72', fontSize: '12px' }}>
        {hasFilters ? (
          <span>
            <span style={{ color: '#a78bfa', fontWeight: '600' }}>{totalVisible}</span>
            {' '}tasks match
          </span>
        ) : (
          <span>
            <span style={{ color: '#9090a8', fontWeight: '600' }}>{totalVisible}</span>
            {' '}tasks total
          </span>
        )}
      </div>
    </div>
  )
}
