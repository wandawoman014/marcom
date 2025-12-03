import React from 'react';
import { Calendar, Clock, ArrowRight, BarChart2, CheckCircle, AlertTriangle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import Avatar from '../components/ui/Avatar';
import { Link } from '../components/ui/Link';
import { briefs, tasks, campaigns, users } from '../data/mockData';
import { FileText } from 'lucide-react';

const Dashboard = () => {
  // Get active briefs
  const activeBriefs = briefs.filter(brief => 
    brief.status === 'in_progress' || brief.status === 'review'
  );
  
  // Get active campaigns
  const activeCampaign = campaigns[0]; // For demo, using the first campaign
  
  // Get tasks grouped by status
  const tasksByStatus = tasks.reduce((acc, task) => {
    acc[task.status] = (acc[task.status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  
  // Get high priority tasks
  const highPriorityTasks = tasks.filter(task => task.priority === 'high');
  
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Marketing Operations Dashboard</h1>
          <p className="text-gray-500 mt-1">Your centralized workspace for campaigns, briefs, and creative assets.</p>
        </div>
        <Button icon={<Calendar size={16} />}>Calendar View</Button>
      </div>
      
      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 rounded-lg bg-red-100 flex items-center justify-center text-red-600 mr-4">
                <FileText size={24} />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Active Briefs</p>
                <h3 className="text-2xl font-bold text-gray-900">{activeBriefs.length}</h3>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center text-green-600 mr-4">
                <CheckCircle size={24} />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Completed Tasks</p>
                <h3 className="text-2xl font-bold text-gray-900">{tasksByStatus.done || 0}</h3>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 rounded-lg bg-yellow-100 flex items-center justify-center text-yellow-600 mr-4">
                <AlertTriangle size={24} />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">High Priority</p>
                <h3 className="text-2xl font-bold text-gray-900">{highPriorityTasks.length}</h3>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600 mr-4">
                <BarChart2 size={24} />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Active Campaigns</p>
                <h3 className="text-2xl font-bold text-gray-900">{campaigns.filter(c => c.status === 'in_progress').length}</h3>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Recent Activity & Priority Tasks */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Active Campaign Performance</CardTitle>
          </CardHeader>
          <CardContent>
            {activeCampaign && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium text-gray-900">{activeCampaign.name}</h4>
                  <Badge variant={activeCampaign.status === 'in_progress' ? 'primary' : 'default'}>
                    {activeCampaign.status === 'in_progress' ? 'Active' : 'Planned'}
                  </Badge>
                </div>
                
                <div className="flex items-center text-sm text-gray-500 space-x-4">
                  <span className="flex items-center">
                    <Calendar size={14} className="mr-1" />
                    {activeCampaign.startDate} - {activeCampaign.endDate}
                  </span>
                </div>
                
                <div className="space-y-3">
                  {activeCampaign.channels.map(channel => (
                    <div key={channel.id} className="bg-gray-50 p-3 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-gray-900">{channel.name}</span>
                        <Badge variant="secondary">{channel.type}</Badge>
                      </div>
                      {channel.metrics && (
                        <div className="grid grid-cols-3 gap-2 text-sm">
                          {channel.metrics.impressions && (
                            <div>
                              <p className="text-gray-500">Impressions</p>
                              <p className="font-semibold">{channel.metrics.impressions.toLocaleString()}</p>
                            </div>
                          )}
                          {channel.metrics.clicks && (
                            <div>
                              <p className="text-gray-500">Clicks</p>
                              <p className="font-semibold">{channel.metrics.clicks.toLocaleString()}</p>
                            </div>
                          )}
                          {channel.metrics.roi && (
                            <div>
                              <p className="text-gray-500">ROI</p>
                              <p className="font-semibold">{channel.metrics.roi.toFixed(1)}x</p>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                
                <div className="pt-2">
                  <Link href="/analytics" className="flex items-center text-sm">
                    View detailed analytics <ArrowRight size={14} className="ml-1" />
                  </Link>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Priority Tasks</CardTitle>
            <Link href="/tasks">View all tasks</Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {highPriorityTasks.slice(0, 3).map(task => (
                <div key={task.id} className="flex items-start p-3 border border-gray-100 rounded-lg hover:bg-gray-50">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="text-sm font-medium text-gray-900 truncate">{task.title}</h4>
                      <Badge variant={task.priority === 'high' ? 'danger' : 'default'}>
                        {task.priority}
                      </Badge>
                    </div>
                    <p className="text-xs text-gray-500 truncate mb-2">{task.description}</p>
                    <div className="flex items-center text-xs text-gray-500">
                      <Clock size={12} className="mr-1" />
                      <span>Due {new Date(task.dueDate).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="ml-4 whitespace-nowrap"
                  >
                    Start Task
                  </Button>
                </div>
              ))}
              
              {highPriorityTasks.length === 0 && (
                <div className="text-center py-4 text-gray-500">
                  No high priority tasks at the moment
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Recent Briefs */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Recent Briefs</h2>
          <Button variant="outline" icon={<ArrowRight size={16} />}>View All Briefs</Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {briefs.slice(0, 3).map(brief => (
            <Card key={brief.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-base font-medium text-gray-900">{brief.title}</h3>
                  <Badge 
                    variant={brief.status === 'approved' ? 'success' : 
                            brief.status === 'review' ? 'warning' : 
                            brief.status === 'in_progress' ? 'primary' : 'default'}
                  >
                    {brief.status.replace('_', ' ')}
                  </Badge>
                </div>
                
                <p className="text-sm text-gray-500 mb-3 line-clamp-2">{brief.description}</p>
                
                <div className="flex items-center text-xs text-gray-500 mb-4">
                  <Calendar size={12} className="mr-1" />
                  <span>{brief.timeline.startDate} - {brief.timeline.endDate}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex -space-x-2">
                    {brief.assignedTo.slice(0, 3).map((userId, i) => {
                      const user = users.find(u => u.id === userId);
                      return user ? (
                        <Avatar
                          key={i}
                          src={user.avatar}
                          alt={user.name}
                          size="xs"
                          className="border-2 border-white"
                        />
                      ) : null;
                    })}
                    {brief.assignedTo.length > 3 && (
                      <div className="flex items-center justify-center h-6 w-6 rounded-full bg-gray-200 text-xs font-medium border-2 border-white">
                        +{brief.assignedTo.length - 3}
                      </div>
                    )}
                  </div>
                  <Button variant="ghost" size="sm">View Details</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;