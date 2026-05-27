import React, { useState, useCallback } from 'react'
import { initialTasks, COLUMNS } from './data/initialTasks.js'
import Board from './components/Board.jsx'
import FilterBar from './components/FilterBar.jsx'
import AddTaskModal from './components/AddTaskModal.jsx'
import TaskModal from './components/TaskModal.jsx'
import { Zap, Plus } from 'lucide-react'

const CreateOSBadge = () => (
  <>
    <style>{`
      #createos-badge {
        position: fixed; bottom: 12px; right: 12px; z-index: 9999;
        display: flex; align-items: center; gap: 6px;
        padding: 6px 10px;
        background: rgba(255,255,255,0.92);
        backdrop-filter: blur(8px);
        border: 1px solid rgba(0,0,0,0.08);
        border-radius: 999px;
        box-shadow: 0 1px 4px rgba(0,0,0,0.10);
        font-size: 11px; font-weight: 500; color: #374151;
        text-decoration: none; font-family: system-ui, sans-serif;
      }
      #createos-badge:hover { box-shadow: 0 2px 8px rgba(0,0,0,0.15); }
      #createos-badge img { width: 14px; height: 14px; }
    `}</style>
    <a id="createos-badge" href="https://createos.sh/app" target="_blank" rel="noopener noreferrer">
      <img src="https://nodeops.network/SymbolBlack.svg" alt="" />
      Built with CreateOS
    </a>
  </>
)

export default function App() {
  const [tasks, setTasks] = useState(initialTasks)
  const [filters, setFilters] = useState({ priority: '', label: '' })
  const [addModalOpen, setAddModalOpen] = useState(false)
  const [editTask, setEditTask] = useState(null)

  const addTask = useCallback((taskData) => {
    const newTask = {
      id: 'task-' + crypto.randomUUID(),
      ...taskData,
      createdAt: new Date().toISOString(),
    }
    setTasks(prev => [...prev, newTask])
  }, [])

  const updateTask = useCallback((updatedTask) => {
    setTasks(prev => prev.map(t => t.id === updatedTask.id ? updatedTask : t))
  }, [])

  const deleteTask = useCallback((taskId) => {
    setTasks(prev => prev.filter(t => t.id !== taskId))
    setEditTask(null)
  }, [])

  const moveTask = useCallback((taskId, newColumnId, overTaskId) => {
    setTasks(prev => {
      const taskIndex = prev.findIndex(t => t.id === taskId)
      if (taskIndex === -1) return prev

      const task = { ...prev[taskIndex], columnId: newColumnId }
      const withoutTask = prev.filter(t => t.id !== taskId)

      if (!overTaskId || overTaskId === newColumnId) {
        // Drop at end of column
        const colTasks = withoutTask.filter(t => t.columnId === newColumnId)
        const otherTasks = withoutTask.filter(t => t.columnId !== newColumnId)
        return [...otherTasks, ...colTasks, task]
      }

      // Drop before overTaskId
      const overIndex = withoutTask.findIndex(t => t.id === overTaskId)
      if (overIndex === -1) return [...withoutTask, task]

      const result = [...withoutTask]
      result.splice(overIndex, 0, task)
      return result
    })
  }, [])

  const filteredTasks = tasks.filter(task => {
    if (filters.priority && task.priority !== filters.priority) return false
    if (filters.label && task.label !== filters.label) return false
    return true
  })

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
      {/* Header */}
      <header style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 24px',
        height: '56px',
        background: 'rgba(15,15,19,0.95)',
        borderBottom: '1px solid #2a2a3a',
        backdropFilter: 'blur(12px)',
        flexShrink: 0,
        zIndex: 100,
        position: 'relative',
      }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: 32, height: 32,
            borderRadius: '8px',
            background: 'linear-gradient(135deg, #7c3aed 0%, #a855f7 50%, #6366f1 100%)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 16px rgba(124,58,237,0.4)',
          }}>
            <Zap size={16} color="#fff" fill="#fff" />
          </div>
          <div>
            <div style={{
              fontSize: '16px',
              fontWeight: '700',
              letterSpacing: '-0.02em',
              background: 'linear-gradient(135deg, #e8e8f0 0%, #a78bfa 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              TaskFlow
            </div>
          </div>
        </div>

        {/* Center: project info */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: '6px',
          padding: '4px 12px',
          background: '#1a1a24',
          border: '1px solid #2a2a3a',
          borderRadius: '6px',
          color: '#9090a8',
          fontSize: '12px',
          fontWeight: '500',
        }}>
          <span style={{ color: '#5a5a72' }}>Project /</span>
          <span style={{ color: '#e8e8f0' }}>Main Board</span>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: '6px',
            padding: '0 12px',
            height: '32px',
            background: 'linear-gradient(135deg, #7c3aed, #6d28d9)',
            borderRadius: '7px',
            color: '#fff',
            fontSize: '13px',
            fontWeight: '600',
            cursor: 'pointer',
            boxShadow: '0 1px 8px rgba(124,58,237,0.35)',
            transition: 'all 0.15s ease',
            userSelect: 'none',
          }}
          onClick={() => setAddModalOpen(true)}
          onMouseEnter={e => {
            e.currentTarget.style.transform = 'translateY(-1px)'
            e.currentTarget.style.boxShadow = '0 4px 16px rgba(124,58,237,0.5)'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.transform = 'translateY(0)'
            e.currentTarget.style.boxShadow = '0 1px 8px rgba(124,58,237,0.35)'
          }}
          >
            <Plus size={14} />
            New Task
          </div>
        </div>
      </header>

      {/* Filter bar */}
      <FilterBar filters={filters} setFilters={setFilters} tasks={tasks} />

      {/* Board */}
      <div style={{ flex: 1, overflow: 'hidden', position: 'relative' }}>
        <Board
          tasks={filteredTasks}
          columns={COLUMNS}
          onMoveTask={moveTask}
          onEditTask={setEditTask}
          onAddTask={addTask}
        />
      </div>

      {/* Modals */}
      {addModalOpen && (
        <AddTaskModal
          columns={COLUMNS}
          onAdd={addTask}
          onClose={() => setAddModalOpen(false)}
        />
      )}

      {editTask && (
        <TaskModal
          task={editTask}
          onUpdate={updateTask}
          onDelete={deleteTask}
          onClose={() => setEditTask(null)}
          columns={COLUMNS}
        />
      )}

      <CreateOSBadge />
    </div>
  )
}
