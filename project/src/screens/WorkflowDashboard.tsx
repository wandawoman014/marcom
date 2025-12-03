import React, { useState } from 'react';
import { 
  Calendar, 
  List, 
  Grid, 
  ChevronDown, 
  Filter, 
  User, 
  Clock, 
  Plus, 
  ArrowUpRight,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import Avatar from '../components/ui/Avatar';
import { tasks, users } from '../data/mockData';

const WorkflowDashboard = () => {
  const [viewMode, setViewMode] = useState<'board' | 'list'>('board');
  
  const taskColumns = {
    'to_do': {
      title: 'To Do',
      tasks: tasks.filter(task => task.status === 'to_do'),
      icon: <List className="text-gray-500" size={16} />,
    },
    'in_progress': {
      title: 'In Progress',
      tasks: tasks.filter(task => task.status === 'in_progress'),
      icon: <ArrowUpRight className="text-blue-500" size={16} />,
    },
    'review': {
      title: 'Review',
      tasks: tasks.filter(task => task.status === 'review'),
      icon: <AlertCircle className="text-yellow-500" size={16} />,
    },
    'done': {
      title: 'Done',
      tasks: tasks.filter(task => task.status === 'done'),
      icon: <CheckCircle className="text-green-500" size={16} />,
    },
  };
  
  const getUser = (userId: string) => {
    return users.find(user => user.id === userId);
  };
  
  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'high':
        return <Badge variant="danger">High</Badge>;
      case 'medium':
        return <Badge variant="warning">Medium</Badge>;
      case 'low':
        return <Badge variant="default">Low</Badge>;
      default:
        return null;
    }
  };
  
  const getTaskTypeBadge = (type: string) => {
    switch (type) {
      case 'copy':
        return <Badge variant="info">Copy</Badge>;
      case 'design':
        return <Badge variant="primary">Design</Badge>;
      case 'approval':
        return <Badge variant="secondary">Approval</Badge>;
      case 'technical':
        return <Badge variant="success">Technical</Badge>;
      default:
        return <Badge>Other</Badge>;
    }
  };
  
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Workflow Dashboard</h1>
          <p className="text-gray-500 mt-1">Manage tasks and track progress across all campaigns</p>
        </div>
        
        <div className="flex items-center space-x-3">
          <div className="flex items-center border border-gray-300 rounded-md p-1">
            <button 
              className={`p-1.5 rounded ${viewMode === 'board' ? 'bg-gray-100' : ''}`}
              onClick={() => setViewMode('board')}
            >
              <Grid size={16} />
            </button>
            <button 
              className={`p-1.5 rounded ${viewMode === 'list' ? 'bg-gray-100' : ''}`}
              onClick={() => setViewMode('list')}
            >
              <List size={16} />
            </button>
          </div>
          
          <Button 
            variant="outline" 
            icon={<Calendar size={16} />}
          >
            Calendar View
          </Button>
          
          <Button 
            variant="outline" 
            icon={<Filter size={16} />}
          >
            Filter
          </Button>
          
          <Button 
            variant="primary" 
            icon={<Plus size={16} />}
          >
            New Task
          </Button>
        </div>
      </div>
      
      {/* Quick Filters */}
      <div className="flex items-center space-x-3">
        <Button variant="outline" size="sm" icon={<User size={14} />}>
          My Tasks
        </Button>
        <Button variant="outline" size="sm" icon={<Clock size={14} />}>
          Due This Week
        </Button>
        <Button variant="outline" size="sm">All Campaigns</Button>
        <Button variant="outline" size="sm">All Task Types</Button>
      </div>
      
      {/* Board View */}
      {viewMode === 'board' && (
        <div className="grid grid-cols-4 gap-5">
          {Object.entries(taskColumns).map(([status, column]) => (
            <div key={status} className="flex flex-col">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  {column.icon}
                  <h3 className="text-sm font-medium text-gray-900">{column.title}</h3>
                  <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
                    {column.tasks.length}
                  </span>
                </div>
                <button className="text-gray-400 hover:text-gray-600">
                  <ChevronDown size={14} />
                </button>
              </div>
              
              <div className="space-y-3 flex-1">
                {column.tasks.map(task => {
                  const assignedUser = getUser(task.assignedTo);
                  
                  return (
                    <Card key={task.id} className="bg-white shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex space-x-2 mb-1">
                            {getTaskTypeBadge(task.type)}
                            {getPriorityBadge(task.priority)}
                          </div>
                        </div>
                        
                        <h4 className="text-sm font-medium text-gray-900 mb-1">{task.title}</h4>
                        <p className="text-xs text-gray-500 mb-3 line-clamp-2">{task.description}</p>
                        
                        <div className="flex items-center justify-between">
                          {assignedUser && (
                            <Avatar 
                              src={assignedUser.avatar} 
                              alt={assignedUser.name}
                              size="xs"
                            />
                          )}
                          
                          <div className="flex items-center text-xs text-gray-500">
                            <Clock size={12} className="mr-1" />
                            <span>{new Date(task.dueDate).toLocaleDateString()}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
                
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="border border-dashed border-gray-300 w-full text-gray-500"
                  icon={<Plus size={14} />}
                >
                  Add Task
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
      
      {/* List View */}
      {viewMode === 'list' && (
        <Card>
          <CardHeader>
            <CardTitle>All Tasks</CardTitle>
          </CardHeader>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-xs font-medium text-gray-500 bg-gray-50 border-b border-gray-200">
                  <th className="px-4 py-3 text-left">Task</th>
                  <th className="px-4 py-3 text-left">Type</th>
                  <th className="px-4 py-3 text-left">Assigned To</th>
                  <th className="px-4 py-3 text-left">Due Date</th>
                  <th className="px-4 py-3 text-left">Priority</th>
                  <th className="px-4 py-3 text-left">Status</th>
                  <th className="px-4 py-3 text-left">Campaign</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {tasks.map(task => {
                  const assignedUser = getUser(task.assignedTo);
                  
                  return (
                    <tr key={task.id} className="hover:bg-gray-50 cursor-pointer">
                      <td className="px-4 py-3">
                        <div>
                          <p className="text-sm font-medium text-gray-900">{task.title}</p>
                          <p className="text-xs text-gray-500 truncate max-w-xs">{task.description}</p>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        {getTaskTypeBadge(task.type)}
                      </td>
                      <td className="px-4 py-3">
                        {assignedUser && (
                          <div className="flex items-center space-x-2">
                            <Avatar 
                              src={assignedUser.avatar} 
                              alt={assignedUser.name}
                              size="xs"
                            />
                            <span className="text-sm text-gray-900">{assignedUser.name}</span>
                          </div>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center text-sm text-gray-500">
                          <Clock size={14} className="mr-1" />
                          <span>{new Date(task.dueDate).toLocaleDateString()}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        {getPriorityBadge(task.priority)}
                      </td>
                      <td className="px-4 py-3">
                        <Badge variant={
                          task.status === 'done' ? 'success' :
                          task.status === 'review' ? 'warning' :
                          task.status === 'in_progress' ? 'info' : 'default'
                        }>
                          {task.status.replace('_', ' ')}
                        </Badge>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-sm text-gray-900">Back to School 2025</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
};

export default WorkflowDashboard;