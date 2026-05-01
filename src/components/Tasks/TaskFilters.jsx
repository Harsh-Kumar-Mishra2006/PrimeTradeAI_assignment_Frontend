import React from 'react';
import '../../styles/tasks.css';

const TaskFilters = ({ filters, onFilterChange }) => {
  const statuses = ['all', 'pending', 'in-progress', 'completed'];
  const priorities = ['all', 'low', 'medium', 'high'];

  const handleFilterChange = (type, value) => {
    const newFilters = { ...filters };
    if (value === 'all') {
      delete newFilters[type];
    } else {
      newFilters[type] = value;
    }
    onFilterChange(newFilters);
  };

  return (
    <div className="filters">
      <div>
        <strong>Status: </strong>
        {statuses.map(status => (
          <button
            key={status}
            className={`filter-btn ${!filters.status && status === 'all' ? 'active' : filters.status === status ? 'active' : ''}`}
            onClick={() => handleFilterChange('status', status)}
          >
            {status}
          </button>
        ))}
      </div>
      <div>
        <strong>Priority: </strong>
        {priorities.map(priority => (
          <button
            key={priority}
            className={`filter-btn ${!filters.priority && priority === 'all' ? 'active' : filters.priority === priority ? 'active' : ''}`}
            onClick={() => handleFilterChange('priority', priority)}
          >
            {priority}
          </button>
        ))}
      </div>
    </div>
  );
};

export default TaskFilters;