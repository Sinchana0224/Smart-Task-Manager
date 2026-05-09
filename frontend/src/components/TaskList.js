import React, { useState, useEffect } from 'react';
import axios from 'axios';

const TaskList = ({ tasks, setTasks }) => {
  const [filterStatus, setFilterStatus] = useState('');
  const [filterPriority, setFilterPriority] = useState('');

  useEffect(() => {
    fetchTasks();
  }, [filterStatus, filterPriority]);

  const fetchTasks = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5001/api/tasks/filter?status=${filterStatus}&priority=${filterPriority}`
      );
      setTasks(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const deleteTask = async (id) => {
    try {
      await axios.delete(`http://localhost:5001/api/tasks/${id}`);
      setTasks(tasks.filter((task) => task._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const updateTask = async (id, updates) => {
    try {
      const res = await axios.put(
        `http://localhost:5001/api/tasks/${id}`,
        updates
      );
      setTasks(tasks.map((task) => (task._id === id ? res.data : task)));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ marginTop: '30px' }}>
      <h2>Tasks</h2>

      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '20px',
          marginBottom: '25px',
          flexWrap: 'wrap',
        }}
      >
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
        >
          <option value="">All Status</option>
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>

        <select
          value={filterPriority}
          onChange={(e) => setFilterPriority(e.target.value)}
        >
          <option value="">All Priority</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table
          style={{
            width: '100%',
            borderCollapse: 'collapse',
            backgroundColor: 'white',
            borderRadius: '12px',
            overflow: 'hidden',
            boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
          }}
        >
          <thead>
            <tr style={{ backgroundColor: '#4f46e5', color: 'white' }}>
              <th style={thStyle}>No</th>
              <th style={thStyle}>Task</th>
              <th style={thStyle}>Description</th>
              <th style={thStyle}>Status</th>
              <th style={thStyle}>Priority</th>
              <th style={thStyle}>Actions</th>
            </tr>
          </thead>

          <tbody>
            {tasks.map((task, index) => (
              <tr key={task._id} style={{ textAlign: 'center' }}>
                <td style={tdStyle}>{index + 1}</td>
                <td style={tdStyle}><b>{task.title}</b></td>
                <td style={tdStyle}>{task.description}</td>

                <td style={tdStyle}>
                  <select
                    value={task.status}
                    onChange={(e) =>
                      updateTask(task._id, { status: e.target.value })
                    }
                  >
                    <option value="pending">Pending</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                  </select>
                </td>

                <td style={tdStyle}>
                  <select
                    value={task.priority}
                    onChange={(e) =>
                      updateTask(task._id, { priority: e.target.value })
                    }
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </td>

                <td style={tdStyle}>
                  <button
                    onClick={() => deleteTask(task._id)}
                    style={{
                      backgroundColor: '#dc2626',
                      color: 'white',
                      border: 'none',
                      padding: '8px 14px',
                      borderRadius: '8px',
                      cursor: 'pointer',
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const thStyle = {
  padding: '14px',
  fontSize: '16px',
};

const tdStyle = {
  padding: '14px',
  borderBottom: '1px solid #e5e7eb',
};

export default TaskList;