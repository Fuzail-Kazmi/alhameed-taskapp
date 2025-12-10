'use client'
import React, { useState, useEffect } from 'react';
import { Plus, X, Edit2, Trash2, User, Calendar, CheckCircle, Circle, FileText, Package, ArrowRight, Search, Filter, Menu } from 'lucide-react';

const TaskInventoryApp = () => {
  const [activeTab, setActiveTab] = useState('tasks');
  const [tasks, setTasks] = useState([]);
  const [notes, setNotes] = useState([]);
  const [inventory, setInventory] = useState([]);
  const [users, setUsers] = useState([
    { id: 1, name: 'Admin', email: 'admin@alhameed.com', role: 'admin' },
    { id: 2, name: 'Ali Hassan', email: 'ali@alhameed.com', role: 'user' },
    { id: 3, name: 'Sara Ahmed', email: 'sara@alhameed.com', role: 'user' }
  ]);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('');
  const [currentUser] = useState(users[0]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Form states
  const [taskForm, setTaskForm] = useState({
    title: '', description: '', assignedTo: [], priority: 'medium', 
    status: 'todo', dueDate: ''
  });
  const [noteForm, setNoteForm] = useState({ title: '', content: '', category: 'general' });
  const [inventoryForm, setInventoryForm] = useState({
    itemName: '', quantity: '', from: 'office', to: 'shop', date: '', notes: ''
  });

  useEffect(() => {
    setTasks([
      { id: 1, title: 'Setup new computer systems', description: 'Install Windows and software', assignedTo: [2], priority: 'high', status: 'inprogress', dueDate: '2024-12-15', createdBy: 1 },
      { id: 2, title: 'Update inventory database', description: 'Add new items to system', assignedTo: [3], priority: 'medium', status: 'todo', dueDate: '2024-12-20', createdBy: 1 }
    ]);
    setNotes([
      { id: 1, title: 'Shop Opening Hours', content: '9 AM - 9 PM daily', category: 'business', createdAt: '2024-12-10' }
    ]);
    setInventory([
      { id: 1, itemName: 'HP Laptops', quantity: 5, from: 'office', to: 'shop', date: '2024-12-10', status: 'completed', notes: 'Batch 1' }
    ]);
  }, []);

  const openModal = (type, item = null) => {
    setModalType(type);
    if (type === 'task') {
      setTaskForm(item || { title: '', description: '', assignedTo: [], priority: 'medium', status: 'todo', dueDate: '' });
    } else if (type === 'note') {
      setNoteForm(item || { title: '', content: '', category: 'general' });
    } else if (type === 'inventory') {
      setInventoryForm(item || { itemName: '', quantity: '', from: 'office', to: 'shop', date: '', notes: '' });
    }
    setShowModal(true);
  };

  const handleSubmit = () => {
    if (modalType === 'task') {
      if (taskForm.id) {
        setTasks(tasks.map(t => t.id === taskForm.id ? taskForm : t));
      } else {
        setTasks([...tasks, { ...taskForm, id: Date.now(), createdBy: currentUser.id }]);
      }
    } else if (modalType === 'note') {
      if (noteForm.id) {
        setNotes(notes.map(n => n.id === noteForm.id ? noteForm : n));
      } else {
        setNotes([...notes, { ...noteForm, id: Date.now(), createdAt: new Date().toISOString().split('T')[0] }]);
      }
    } else if (modalType === 'inventory') {
      if (inventoryForm.id) {
        setInventory(inventory.map(i => i.id === inventoryForm.id ? inventoryForm : i));
      } else {
        setInventory([...inventory, { ...inventoryForm, id: Date.now(), status: 'pending' }]);
      }
    }
    setShowModal(false);
  };

  const deleteItem = (id, type) => {
    if (type === 'task') setTasks(tasks.filter(t => t.id !== id));
    if (type === 'note') setNotes(notes.filter(n => n.id !== id));
    if (type === 'inventory') setInventory(inventory.filter(i => i.id !== id));
  };

  const updateTaskStatus = (id, status) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, status } : t));
  };

  const updateInventoryStatus = (id, status) => {
    setInventory(inventory.map(i => i.id === id ? { ...i, status } : i));
  };

  const getPriorityColor = (priority) => {
    const colors = { high: 'bg-red-100 text-red-700', medium: 'bg-yellow-100 text-yellow-700', low: 'bg-green-100 text-green-700' };
    return colors[priority] || colors.medium;
  };

  const getStatusColor = (status) => {
    const colors = { todo: 'bg-gray-100 text-gray-700', inprogress: 'bg-blue-100 text-blue-700', done: 'bg-green-100 text-green-700', pending: 'bg-yellow-100 text-yellow-700', completed: 'bg-green-100 text-green-700' };
    return colors[status] || colors.todo;
  };

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || task.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden p-2 hover:bg-blue-700 rounded">
              <Menu size={24} />
            </button>
            <div>
              <h1 className="text-2xl font-bold">Al-Hameed Computers</h1>
              <p className="text-blue-100 text-sm">1st Floor - Task & Inventory Management</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden md:block text-right">
              <p className="font-semibold">{currentUser.name}</p>
              <p className="text-xs text-blue-100">{currentUser.role}</p>
            </div>
            <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
              {currentUser.name[0]}
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Navigation Tabs */}
        <div className="bg-white rounded-lg shadow-sm mb-6 overflow-x-auto">
          <div className="flex border-b">
            {['tasks', 'notes', 'inventory'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 font-medium transition-colors capitalize ${
                  activeTab === tab ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Tasks Section */}
        {activeTab === 'tasks' && (
          <div>
            <div className="bg-white rounded-lg shadow-sm p-4 mb-4">
              <div className="flex flex-col md:flex-row gap-3">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-3 text-gray-400" size={20} />
                  <input
                    type="text"
                    placeholder="Search tasks..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Status</option>
                  <option value="todo">To Do</option>
                  <option value="inprogress">In Progress</option>
                  <option value="done">Done</option>
                </select>
                <button
                  onClick={() => openModal('task')}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2 whitespace-nowrap"
                >
                  <Plus size={20} /> Add Task
                </button>
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredTasks.map(task => (
                <div key={task.id} className="bg-white rounded-lg shadow-sm p-4 hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="font-semibold text-gray-800 flex-1">{task.title}</h3>
                    <div className="flex gap-2">
                      <button onClick={() => openModal('task', task)} className="text-blue-600 hover:bg-blue-50 p-1 rounded">
                        <Edit2 size={16} />
                      </button>
                      <button onClick={() => deleteItem(task.id, 'task')} className="text-red-600 hover:bg-red-50 p-1 rounded">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm mb-3">{task.description}</p>
                  <div className="flex flex-wrap gap-2 mb-3">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${getPriorityColor(task.priority)}`}>
                      {task.priority}
                    </span>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(task.status)}`}>
                      {task.status}
                    </span>
                  </div>
                  <div className="text-sm text-gray-600 space-y-1">
                    <div className="flex items-center gap-2">
                      <User size={14} />
                      <span>{task.assignedTo.map(id => users.find(u => u.id === id)?.name).join(', ')}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar size={14} />
                      <span>{task.dueDate}</span>
                    </div>
                  </div>
                  <div className="flex gap-2 mt-3">
                    {task.status !== 'done' && (
                      <button
                        onClick={() => updateTaskStatus(task.id, task.status === 'todo' ? 'inprogress' : 'done')}
                        className="flex-1 px-3 py-1 bg-blue-50 text-blue-600 rounded text-sm hover:bg-blue-100"
                      >
                        {task.status === 'todo' ? 'Start' : 'Complete'}
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Notes Section */}
        {activeTab === 'notes' && (
          <div>
            <div className="flex justify-end mb-4">
              <button
                onClick={() => openModal('note')}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2"
              >
                <Plus size={20} /> Add Note
              </button>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {notes.map(note => (
                <div key={note.id} className="bg-white rounded-lg shadow-sm p-4 hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold text-gray-800">{note.title}</h3>
                    <div className="flex gap-2">
                      <button onClick={() => openModal('note', note)} className="text-blue-600 hover:bg-blue-50 p-1 rounded">
                        <Edit2 size={16} />
                      </button>
                      <button onClick={() => deleteItem(note.id, 'note')} className="text-red-600 hover:bg-red-50 p-1 rounded">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm mb-3 whitespace-pre-wrap">{note.content}</p>
                  <div className="flex justify-between items-center text-xs text-gray-500">
                    <span className="px-2 py-1 bg-gray-100 rounded">{note.category}</span>
                    <span>{note.createdAt}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Inventory Section */}
        {activeTab === 'inventory' && (
          <div>
            <div className="flex justify-end mb-4">
              <button
                onClick={() => openModal('inventory')}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2"
              >
                <Plus size={20} /> Add Movement
              </button>
            </div>
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Item Name</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Quantity</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Route</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Date</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {inventory.map(item => (
                      <tr key={item.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3 text-sm font-medium">{item.itemName}</td>
                        <td className="px-4 py-3 text-sm">{item.quantity}</td>
                        <td className="px-4 py-3 text-sm">
                          <div className="flex items-center gap-2">
                            <span className="capitalize">{item.from}</span>
                            <ArrowRight size={16} className="text-gray-400" />
                            <span className="capitalize">{item.to}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-sm">{item.date}</td>
                        <td className="px-4 py-3">
                          <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(item.status)}`}>
                            {item.status}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex gap-2">
                            {item.status === 'pending' && (
                              <button
                                onClick={() => updateInventoryStatus(item.id, 'completed')}
                                className="text-green-600 hover:bg-green-50 p-1 rounded"
                              >
                                <CheckCircle size={16} />
                              </button>
                            )}
                            <button onClick={() => openModal('inventory', item)} className="text-blue-600 hover:bg-blue-50 p-1 rounded">
                              <Edit2 size={16} />
                            </button>
                            <button onClick={() => deleteItem(item.id, 'inventory')} className="text-red-600 hover:bg-red-50 p-1 rounded">
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold capitalize">
                  {taskForm.id || noteForm.id || inventoryForm.id ? 'Edit' : 'Add'} {modalType}
                </h2>
                <button onClick={() => setShowModal(false)} className="text-gray-500 hover:text-gray-700">
                  <X size={24} />
                </button>
              </div>

              {modalType === 'task' && (
                <div className="space-y-4">
                  <input
                    type="text"
                    placeholder="Task Title"
                    value={taskForm.title}
                    onChange={(e) => setTaskForm({ ...taskForm, title: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                  <textarea
                    placeholder="Description"
                    value={taskForm.description}
                    onChange={(e) => setTaskForm({ ...taskForm, description: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    rows="3"
                  />
                  <div className="grid md:grid-cols-2 gap-4">
                    <select
                      value={taskForm.priority}
                      onChange={(e) => setTaskForm({ ...taskForm, priority: e.target.value })}
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="low">Low Priority</option>
                      <option value="medium">Medium Priority</option>
                      <option value="high">High Priority</option>
                    </select>
                    <select
                      value={taskForm.status}
                      onChange={(e) => setTaskForm({ ...taskForm, status: e.target.value })}
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="todo">To Do</option>
                      <option value="inprogress">In Progress</option>
                      <option value="done">Done</option>
                    </select>
                  </div>
                  <input
                    type="date"
                    value={taskForm.dueDate}
                    onChange={(e) => setTaskForm({ ...taskForm, dueDate: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Assign To:</label>
                    {users.filter(u => u.role === 'user').map(user => (
                      <label key={user.id} className="flex items-center gap-2 mb-2">
                        <input
                          type="checkbox"
                          checked={taskForm.assignedTo.includes(user.id)}
                          onChange={(e) => {
                            const newAssigned = e.target.checked
                              ? [...taskForm.assignedTo, user.id]
                              : taskForm.assignedTo.filter(id => id !== user.id);
                            setTaskForm({ ...taskForm, assignedTo: newAssigned });
                          }}
                          className="rounded"
                        />
                        <span>{user.name}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {modalType === 'note' && (
                <div className="space-y-4">
                  <input
                    type="text"
                    placeholder="Note Title"
                    value={noteForm.title}
                    onChange={(e) => setNoteForm({ ...noteForm, title: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                  <textarea
                    placeholder="Note Content"
                    value={noteForm.content}
                    onChange={(e) => setNoteForm({ ...noteForm, content: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    rows="6"
                  />
                  <select
                    value={noteForm.category}
                    onChange={(e) => setNoteForm({ ...noteForm, category: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="general">General</option>
                    <option value="business">Business</option>
                    <option value="technical">Technical</option>
                    <option value="personal">Personal</option>
                  </select>
                </div>
              )}

              {modalType === 'inventory' && (
                <div className="space-y-4">
                  <input
                    type="text"
                    placeholder="Item Name"
                    value={inventoryForm.itemName}
                    onChange={(e) => setInventoryForm({ ...inventoryForm, itemName: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    type="number"
                    placeholder="Quantity"
                    value={inventoryForm.quantity}
                    onChange={(e) => setInventoryForm({ ...inventoryForm, quantity: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                  <div className="grid md:grid-cols-2 gap-4">
                    <select
                      value={inventoryForm.from}
                      onChange={(e) => setInventoryForm({ ...inventoryForm, from: e.target.value })}
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="office">Office (1st Floor)</option>
                      <option value="shop">Shop</option>
                    </select>
                    <select
                      value={inventoryForm.to}
                      onChange={(e) => setInventoryForm({ ...inventoryForm, to: e.target.value })}
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="shop">Shop</option>
                      <option value="office">Office (1st Floor)</option>
                    </select>
                  </div>
                  <input
                    type="date"
                    value={inventoryForm.date}
                    onChange={(e) => setInventoryForm({ ...inventoryForm, date: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                  <textarea
                    placeholder="Additional Notes"
                    value={inventoryForm.notes}
                    onChange={(e) => setInventoryForm({ ...inventoryForm, notes: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    rows="3"
                  />
                </div>
              )}

              <div className="flex gap-3 mt-6">
                <button
                  onClick={handleSubmit}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Save
                </button>
                <button
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskInventoryApp;