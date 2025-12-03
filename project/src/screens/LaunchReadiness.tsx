import React, { useState } from 'react';
import { 
  Rocket, 
  Calendar, 
  Clock, 
  CheckCircle, 
  AlertCircle, 
  XCircle, 
  CheckSquare,
  AlertTriangle,
  ExternalLink,
  Eye,
  Download,
  Share2
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '../components/ui/Card';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import Avatar from '../components/ui/Avatar';
import { Link } from '../components/ui/Link';
import { users } from '../data/mockData';

const LaunchReadiness = () => {
  const [activeTab, setActiveTab] = useState('checklist');
  
  // Mock data for checklist items
  const checklistItems = [
    { id: 1, category: 'Content', title: 'Creative assets approved by brand team', status: 'complete', assignedTo: 'u1' },
    { id: 2, category: 'Content', title: 'All copy reviewed and finalized', status: 'complete', assignedTo: 'u3' },
    { id: 3, category: 'Content', title: 'Legal disclaimer text approved', status: 'warning', assignedTo: 'u1', note: 'Awaiting final legal sign-off' },
    { id: 4, category: 'Technical', title: 'UTM parameters added to all links', status: 'complete', assignedTo: 'u4' },
    { id: 5, category: 'Technical', title: 'Landing pages load tested', status: 'incomplete', assignedTo: 'u2' },
    { id: 6, category: 'Distribution', title: 'Social media posting schedule confirmed', status: 'complete', assignedTo: 'u3' },
    { id: 7, category: 'Distribution', title: 'Email distribution lists updated', status: 'warning', assignedTo: 'u4', note: 'Missing segment for loyalty members' },
    { id: 8, category: 'Tracking', title: 'Analytics tracking codes implemented', status: 'complete', assignedTo: 'u4' },
    { id: 9, category: 'Tracking', title: 'Conversion events configured', status: 'complete', assignedTo: 'u4' },
    { id: 10, category: 'Approvals', title: 'Final campaign budget approved', status: 'complete', assignedTo: 'u1' },
    { id: 11, category: 'Approvals', title: 'Executive team sign-off received', status: 'incomplete', assignedTo: 'u1' },
  ];
  
  // Group checklist items by category
  const checklistByCategory = checklistItems.reduce((acc, item) => {
    acc[item.category] = acc[item.category] || [];
    acc[item.category].push(item);
    return acc;
  }, {} as Record<string, typeof checklistItems>);
  
  // Calculate completion percentage
  const completedItems = checklistItems.filter(item => item.status === 'complete').length;
  const completionPercentage = Math.round((completedItems / checklistItems.length) * 100);
  
  // Mock data for distribution channels
  const distributionChannels = [
    { id: 1, name: 'Instagram', type: 'social', status: 'ready', scheduledTime: '2025-07-15T09:00:00Z' },
    { id: 2, name: 'Facebook', type: 'social', status: 'ready', scheduledTime: '2025-07-15T10:00:00Z' },
    { id: 3, name: 'Email Newsletter', type: 'email', status: 'warning', scheduledTime: '2025-07-16T08:00:00Z', issue: 'Missing segment for loyalty members' },
    { id: 4, name: 'Website Banner', type: 'digital', status: 'ready', scheduledTime: '2025-07-15T00:00:00Z' },
    { id: 5, name: 'In-store Display Materials', type: 'print', status: 'incomplete', scheduledTime: '2025-07-18T00:00:00Z', issue: 'Awaiting delivery from printer' },
  ];
  
  // Mock data for creative assets
  const creativeAssets = [
    { id: 1, name: 'Instagram Post - Tech Supplies', type: 'social', format: 'Image', status: 'approved', previewUrl: 'https://images.pexels.com/photos/4226140/pexels-photo-4226140.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940' },
    { id: 2, name: 'Facebook Banner', type: 'social', format: 'Image', status: 'approved', previewUrl: 'https://images.pexels.com/photos/5428011/pexels-photo-5428011.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940' },
    { id: 3, name: 'Email Header', type: 'email', format: 'Image', status: 'approved', previewUrl: 'https://images.pexels.com/photos/4439901/pexels-photo-4439901.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940' },
    { id: 4, name: 'Product Feature Video', type: 'video', format: 'MP4', status: 'approved', previewUrl: 'https://images.pexels.com/photos/4144101/pexels-photo-4144101.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940' },
    { id: 5, name: 'Store Display Mockup', type: 'print', format: 'PDF', status: 'pending', previewUrl: 'https://images.pexels.com/photos/7679663/pexels-photo-7679663.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940' },
  ];
  
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Campaign Launch Readiness</h1>
          <p className="text-gray-500 mt-1">Back to School Campaign 2025 · Launch Date: July 15, 2025</p>
        </div>
        
        <div className="flex items-center space-x-3">
          <Button 
            variant="outline" 
            icon={<Calendar size={16} />}
          >
            Reschedule
          </Button>
          
          <Button 
            variant="primary" 
            icon={<Rocket size={16} />}
          >
            Launch Campaign
          </Button>
        </div>
      </div>
      
      {/* Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-500">Launch Status</h3>
              <Badge variant="warning">Pending</Badge>
            </div>
            <div className="flex items-center space-x-2">
              <AlertTriangle size={18} className="text-yellow-500" />
              <span className="text-base font-medium">2 action items pending</span>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-500">Checklist Completion</h3>
              <span className="text-sm font-medium">{completionPercentage}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2.5">
              <div 
                className={`h-2.5 rounded-full ${
                  completionPercentage >= 80 ? 'bg-green-600' : 
                  completionPercentage >= 50 ? 'bg-yellow-500' : 
                  'bg-red-600'
                }`} 
                style={{ width: `${completionPercentage}%` }}
              ></div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-500">Time to Launch</h3>
            </div>
            <div className="flex items-center space-x-2">
              <Clock size={18} className="text-gray-500" />
              <span className="text-base font-medium">2 days, 8 hours</span>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-500">Distribution Channels</h3>
            </div>
            <div className="flex items-center space-x-2">
              <div className="relative">
                <div className="flex items-center justify-center w-6 h-6 rounded-full bg-green-100 text-green-600">
                  <CheckCircle size={14} />
                </div>
                <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-green-500 border-2 border-white"></span>
              </div>
              <span className="text-base font-medium">3 of 5 channels ready</span>
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="flex space-x-8">
          <button
            onClick={() => setActiveTab('checklist')}
            className={`
              py-4 px-1 inline-flex items-center border-b-2 text-sm font-medium
              ${activeTab === 'checklist'
                ? 'border-red-600 text-red-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }
            `}
          >
            <CheckSquare size={16} className="mr-2" />
            Launch Checklist
          </button>
          <button
            onClick={() => setActiveTab('distribution')}
            className={`
              py-4 px-1 inline-flex items-center border-b-2 text-sm font-medium
              ${activeTab === 'distribution'
                ? 'border-red-600 text-red-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }
            `}
          >
            <Share2 size={16} className="mr-2" />
            Distribution Plan
          </button>
          <button
            onClick={() => setActiveTab('assets')}
            className={`
              py-4 px-1 inline-flex items-center border-b-2 text-sm font-medium
              ${activeTab === 'assets'
                ? 'border-red-600 text-red-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }
            `}
          >
            <Eye size={16} className="mr-2" />
            Final Assets Review
          </button>
        </nav>
      </div>
      
      {/* Tab Content */}
      {activeTab === 'checklist' && (
        <div className="space-y-6">
          {Object.entries(checklistByCategory).map(([category, items]) => (
            <Card key={category}>
              <CardHeader>
                <CardTitle>{category}</CardTitle>
                <CardDescription>
                  {items.filter(item => item.status === 'complete').length} of {items.length} items complete
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {items.map(item => {
                    const assignedUser = users.find(user => user.id === item.assignedTo);
                    
                    return (
                      <div key={item.id} className={`flex items-start p-3 rounded-lg ${
                        item.status === 'warning' ? 'bg-yellow-50' : 
                        item.status === 'incomplete' ? 'bg-gray-50' : 
                        'bg-green-50'
                      }`}>
                        <div className="mr-3 mt-0.5">
                          {item.status === 'complete' ? (
                            <CheckCircle size={18} className="text-green-500" />
                          ) : item.status === 'warning' ? (
                            <AlertCircle size={18} className="text-yellow-500" />
                          ) : (
                            <XCircle size={18} className="text-gray-400" />
                          )}
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <h4 className="text-sm font-medium text-gray-900">{item.title}</h4>
                            {assignedUser && (
                              <div className="flex items-center space-x-1">
                                <span className="text-xs text-gray-500">Assigned to:</span>
                                <Avatar 
                                  src={assignedUser.avatar} 
                                  alt={assignedUser.name}
                                  size="xs"
                                />
                              </div>
                            )}
                          </div>
                          
                          {item.note && (
                            <p className="text-xs text-gray-500 mb-1">{item.note}</p>
                          )}
                          
                          {item.status !== 'complete' && (
                            <div className="mt-2">
                              <Button 
                                variant="outline" 
                                size="sm" 
                                className="text-xs"
                              >
                                {item.status === 'warning' ? 'Resolve Issue' : 'Complete Task'}
                              </Button>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
      
      {activeTab === 'distribution' && (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Distribution Channels</CardTitle>
              <CardDescription>Status of each launch platform</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {distributionChannels.map(channel => (
                  <div 
                    key={channel.id} 
                    className={`border rounded-lg p-4 ${
                      channel.status === 'ready' ? 'border-green-200 bg-green-50' :
                      channel.status === 'warning' ? 'border-yellow-200 bg-yellow-50' :
                      'border-gray-200 bg-gray-50'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center space-x-2 mb-1">
                          <h3 className="text-base font-medium text-gray-900">{channel.name}</h3>
                          <Badge variant={
                            channel.type === 'social' ? 'primary' :
                            channel.type === 'email' ? 'info' :
                            channel.type === 'digital' ? 'secondary' :
                            'default'
                          }>
                            {channel.type}
                          </Badge>
                        </div>
                        
                        <div className="flex items-center text-sm text-gray-500 mb-2">
                          <Calendar size={14} className="mr-1" />
                          <span>
                            Scheduled for {new Date(channel.scheduledTime).toLocaleDateString()} at {new Date(channel.scheduledTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                        
                        {channel.issue && (
                          <div className="flex items-center text-sm text-yellow-600 mb-2">
                            <AlertTriangle size={14} className="mr-1" />
                            <span>{channel.issue}</span>
                          </div>
                        )}
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        {channel.status === 'ready' ? (
                          <Badge variant="success" className="flex items-center">
                            <CheckCircle size={12} className="mr-1" />
                            Ready
                          </Badge>
                        ) : channel.status === 'warning' ? (
                          <Badge variant="warning" className="flex items-center">
                            <AlertCircle size={12} className="mr-1" />
                            Action Needed
                          </Badge>
                        ) : (
                          <Badge variant="default" className="flex items-center">
                            <XCircle size={12} className="mr-1" />
                            Not Ready
                          </Badge>
                        )}
                      </div>
                    </div>
                    
                    <div className="mt-3 flex items-center space-x-2">
                      <Button 
                        variant="outline" 
                        size="sm"
                        icon={<Calendar size={14} />}
                      >
                        Schedule
                      </Button>
                      
                      <Button 
                        variant="outline" 
                        size="sm"
                        icon={<Eye size={14} />}
                      >
                        Preview
                      </Button>
                      
                      {channel.status === 'ready' && (
                        <Button 
                          variant="outline" 
                          size="sm"
                          icon={<ExternalLink size={14} />}
                        >
                          Publish Now
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
            <CardFooter className="flex justify-between border-t border-gray-100 px-6 py-4">
              <Button variant="outline">Edit Distribution Plan</Button>
              <Button variant="primary">Review All Channels</Button>
            </CardFooter>
          </Card>
        </div>
      )}
      
      {activeTab === 'assets' && (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Final Creative Assets</CardTitle>
              <CardDescription>Review all campaign assets before launch</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {creativeAssets.map(asset => (
                  <div key={asset.id} className="border border-gray-200 rounded-lg overflow-hidden">
                    <div className="h-48 bg-gray-100 relative">
                      {asset.previewUrl && (
                        <img 
                          src={asset.previewUrl} 
                          alt={asset.name}
                          className="w-full h-full object-cover"
                        />
                      )}
                      <div className="absolute top-2 right-2">
                        <Badge variant={
                          asset.status === 'approved' ? 'success' :
                          asset.status === 'pending' ? 'warning' :
                          'default'
                        }>
                          {asset.status}
                        </Badge>
                      </div>
                    </div>
                    
                    <div className="p-3">
                      <h3 className="text-sm font-medium text-gray-900 mb-1">{asset.name}</h3>
                      
                      <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                        <span>{asset.type}</span>
                        <span>{asset.format}</span>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="flex-1 text-xs"
                          icon={<Eye size={12} />}
                        >
                          Preview
                        </Button>
                        
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="flex-1 text-xs"
                          icon={<Download size={12} />}
                        >
                          Download
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          
          <div className="flex justify-between">
            <Button variant="outline" icon={<Eye size={16} />}>
              Preview Full Campaign
            </Button>
            
            <div className="flex items-center space-x-3">
              <Button variant="outline">Export Package</Button>
              <Button variant="primary" icon={<Rocket size={16} />}>
                Launch Campaign
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LaunchReadiness;