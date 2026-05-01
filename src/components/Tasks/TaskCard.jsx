import React, { useState } from 'react';
import axiosInstance from '../../api/axiosConfig';
import '../../styles/tasks.css';

const TaskCard = ({ task, onUpdate, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTask, setEditedTask] = useState(task);

  const handleStatusChange = async (newStatus) => {
    try {
      await axiosInstance.put(`/tasks/${task._id}`, { status: newStatus });
      if (onUpdate) onUpdate();
    } catch (error) {
      console.error('Error updating task:', error);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await axiosInstance.delete(`/tasks/${task._id}`);
        if (onDelete) onDelete();
        if (onUpdate) onUpdate();
      } catch (error) {
        console.error('Error deleting task:', error);
      }
    }
  };

  const handleUpdate = async () => {
    try {
      await axiosInstance.put(`/tasks/${task._id}`, {
        title: editedTask.title,
        description: editedTask.description,
        priority: editedTask.priority
      });
      setIsEditing(false);
      if (onUpdate) onUpdate();
    } catch (error) {
      console.error('Error updating task:', error);
    }
  };

  if (isEditing) {
    return (
      <div className="task-card">
        <input
          type="text"
          value={editedTask.title}
          onChange={(e) => setEditedTask({ ...editedTask, title: e.target.value })}
          className="form-group"
          style={{ marginBottom: '0.5rem' }}
        />
        <textarea
          value={editedTask.description}
          onChange={(e) => setEditedTask({ ...editedTask, description: e.target.value })}
          className="form-group"
          rows="3"
        />
        <select
          value={editedTask.priority}
          onChange={(e) => setEditedTask({ ...editedTask, priority: e.target.value })}
          className="form-group"
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <div className="task-actions">
          <button onClick={handleUpdate} className="btn btn-success">Save</button>
          <button onClick={() => setIsEditing(false)} className="btn btn-outline">Cancel</button>
        </div>
      </div>
    );
  }

  return (
    <div className={`task-card priority-${task.priority}`}>
      <div className="task-title">{task.title}</div>
      {task.description && (
        <div className="task-description">{task.description}</div>
      )}
      <div className="task-meta">
        <span className={`badge badge-status-${task.status}`}>
          {task.status}
        </span>
        <span className={`badge badge-priority-${task.priority}`}>
          {task.priority}
        </span>
        <div className="task-actions">
          <select
            value={task.status}
            onChange={(e) => handleStatusChange(e.target.value)}
            className="btn-outline"
            style={{ padding: '0.25rem 0.5rem' }}
          >
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
          <button onClick={() => setIsEditing(true)} className="btn btn-primary">
            Edit
          </button>
          <button onClick={handleDelete} className="btn btn-danger">
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;