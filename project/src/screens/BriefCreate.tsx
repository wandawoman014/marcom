import React, { useState } from 'react';
import { Calendar, Users, Target, Clock, ChevronLeft, Sparkles } from 'lucide-react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Textarea from '../components/ui/Textarea';
import Avatar from '../components/ui/Avatar';
import { users } from '../data/mockData';
import TabNavigation from '../components/ui/TabNavigation';

const BriefCreate = () => {
  const [activeTab, setActiveTab] = useState('details');
  
  const tabs = [
    { id: 'details', label: 'Brief Details' },
    { id: 'team', label: 'Team & Approvals' },
    { id: 'assets', label: 'Creative Assets' },
    { id: 'timeline', label: 'Timeline & Deadlines' },
  ];
  
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <Button variant="ghost" size="sm" icon={<ChevronLeft size={16} />}>
            Back to Briefs
          </Button>
          <h1 className="text-2xl font-bold text-gray-900 ml-4">Create New Brief</h1>
        </div>
        
        <div className="flex items-center gap-3">
          <Button 
            variant="outline" 
            icon={<Sparkles size={16} className="text-purple-500" />}
          >
            AI Suggestions
          </Button>
          <Button variant="primary">Save as Draft</Button>
        </div>
      </div>
      
      <Card>
        <CardHeader>
          <TabNavigation 
            tabs={tabs} 
            activeTab={activeTab} 
            onChange={setActiveTab} 
            className="mb-0 -mx-6"
          />
        </CardHeader>
        
        {activeTab === 'details' && (
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input 
                label="Brief Title" 
                placeholder="e.g., Summer Campaign 2025" 
                fullWidth
                helperText="A clear and concise title for your marketing brief"
              />
              
              <div className="grid grid-cols-2 gap-4">
                <Input 
                  label="Start Date" 
                  type="date" 
                  fullWidth
                  icon={<Calendar size={16} />}
                />
                
                <Input 
                  label="End Date" 
                  type="date" 
                  fullWidth
                  icon={<Calendar size={16} />}
                />
              </div>
            </div>
            
            <Textarea 
              label="Brief Description" 
              placeholder="Provide a detailed description of this campaign brief..." 
              rows={4} 
              fullWidth
            />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Textarea 
                  label="Campaign Goals" 
                  placeholder="Describe the specific goals for this campaign..." 
                  rows={4} 
                  fullWidth
                  icon={<Target size={16} />}
                />
                <div className="mt-2 bg-blue-50 p-3 rounded-md">
                  <h4 className="flex items-center text-sm font-medium text-blue-800">
                    <Sparkles size={14} className="mr-1" /> AI Suggestions
                  </h4>
                  <p className="text-xs text-blue-700 mt-1">Consider including specific KPIs like conversion rate, revenue targets, or engagement metrics.</p>
                </div>
              </div>
              
              <Textarea 
                label="Target Audience" 
                placeholder="Describe your target audience in detail..." 
                rows={4} 
                fullWidth
                icon={<Users size={16} />}
              />
            </div>
            
            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-3">Campaign Channels</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                {['Social Media', 'Email', 'Website', 'In-store', 'Print'].map((channel, index) => (
                  <div key={index} className="relative">
                    <input 
                      type="checkbox" 
                      id={`channel-${index}`} 
                      className="peer absolute h-full w-full opacity-0 cursor-pointer z-10"
                    />
                    <label 
                      htmlFor={`channel-${index}`} 
                      className="flex items-center justify-center h-10 px-4 text-sm text-gray-700 border border-gray-300 rounded-md peer-checked:border-red-500 peer-checked:bg-red-50 peer-checked:text-red-700 hover:bg-gray-50 peer-checked:hover:bg-red-50 transition-colors"
                    >
                      {channel}
                    </label>
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-3">Budget & Resources</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Input 
                  label="Budget" 
                  type="number" 
                  placeholder="$" 
                  fullWidth
                />
                
                <Input 
                  label="Creative Resources Needed" 
                  placeholder="e.g., Photography, Copywriting" 
                  fullWidth
                />
                
                <Input 
                  label="Expected Timeline" 
                  placeholder="e.g., 3 weeks" 
                  fullWidth
                  icon={<Clock size={16} />}
                />
              </div>
            </div>
          </CardContent>
        )}
        
        {activeTab === 'team' && (
          <CardContent className="space-y-6">
            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-3">Assign Team Members</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {users.map((user) => (
                  <div key={user.id} className="relative bg-white border border-gray-200 rounded-lg overflow-hidden hover:border-red-500">
                    <input 
                      type="checkbox" 
                      id={`user-${user.id}`} 
                      className="peer absolute h-full w-full opacity-0 cursor-pointer z-10"
                    />
                    <label 
                      htmlFor={`user-${user.id}`} 
                      className="block p-3 peer-checked:bg-red-50"
                    >
                      <div className="flex items-center space-x-3">
                        <Avatar src={user.avatar} alt={user.name} size="sm" />
                        <div>
                          <h4 className="text-sm font-medium text-gray-900">{user.name}</h4>
                          <p className="text-xs text-gray-500 capitalize">{user.role.replace('_', ' ')}</p>
                        </div>
                      </div>
                    </label>
                    <div className="absolute top-2 right-2 h-4 w-4 rounded-full border-2 border-gray-200 peer-checked:border-red-500 peer-checked:bg-red-500"></div>
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-3">Approval Workflow</h3>
              <Card className="bg-gray-50 border-dashed">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between py-2 border-b border-gray-200">
                    <div className="flex items-center">
                      <span className="flex items-center justify-center w-6 h-6 rounded-full bg-red-100 text-red-700 text-xs font-medium mr-3">1</span>
                      <span className="text-sm font-medium">Creative Review</span>
                    </div>
                    <div className="flex items-center">
                      <Avatar src={users[0].avatar} alt={users[0].name} size="xs" className="mr-2" />
                      <span className="text-xs text-gray-500">Sarah Johnson</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between py-2 border-b border-gray-200">
                    <div className="flex items-center">
                      <span className="flex items-center justify-center w-6 h-6 rounded-full bg-red-100 text-red-700 text-xs font-medium mr-3">2</span>
                      <span className="text-sm font-medium">Brand Approval</span>
                    </div>
                    <div className="flex items-center">
                      <Avatar src={users[1].avatar} alt={users[1].name} size="xs" className="mr-2" />
                      <span className="text-xs text-gray-500">David Chen</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between py-2">
                    <div className="flex items-center">
                      <span className="flex items-center justify-center w-6 h-6 rounded-full bg-red-100 text-red-700 text-xs font-medium mr-3">3</span>
                      <span className="text-sm font-medium">Legal Review</span>
                    </div>
                    <div className="flex items-center">
                      <Button variant="outline" size="sm" className="text-xs">
                        Assign Reviewer
                      </Button>
                    </div>
                  </div>
                  
                  <div className="mt-4 flex justify-center">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="text-sm"
                      icon={<span className="text-xl">+</span>}
                    >
                      Add Approval Step
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </CardContent>
        )}
        
        {activeTab === 'assets' && (
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="md:col-span-2">
                <h3 className="text-sm font-medium text-gray-700 mb-3">Required Creative Assets</h3>
                <div className="space-y-3">
                  <div className="p-4 border border-gray-200 rounded-lg bg-white">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-sm font-medium text-gray-900">Social Media Graphics</h4>
                      <span className="text-xs bg-blue-100 text-blue-800 py-1 px-2 rounded">Design</span>
                    </div>
                    <p className="text-xs text-gray-500 mb-3">Instagram and Facebook posts following brand guidelines</p>
                    <div className="flex items-center text-xs text-gray-500">
                      <span>Dimensions: 1080 x 1080px, 1200 x 628px</span>
                    </div>
                  </div>
                  
                  <div className="p-4 border border-gray-200 rounded-lg bg-white">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-sm font-medium text-gray-900">Email Newsletter Content</h4>
                      <span className="text-xs bg-green-100 text-green-800 py-1 px-2 rounded">Copy</span>
                    </div>
                    <p className="text-xs text-gray-500 mb-3">Engaging email copy with clear CTAs</p>
                    <div className="flex items-center text-xs text-gray-500">
                      <span>Word count: 150-200 words</span>
                    </div>
                  </div>
                  
                  <div className="p-4 border border-gray-200 rounded-lg bg-white">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-sm font-medium text-gray-900">In-store Display Materials</h4>
                      <span className="text-xs bg-purple-100 text-purple-800 py-1 px-2 rounded">Print</span>
                    </div>
                    <p className="text-xs text-gray-500 mb-3">Signage and promotional materials for retail locations</p>
                    <div className="flex items-center text-xs text-gray-500">
                      <span>Various sizes needed</span>
                    </div>
                  </div>
                  
                  <Button 
                    variant="outline" 
                    fullWidth 
                    className="mt-2"
                    icon={<span className="text-xl">+</span>}
                  >
                    Add Creative Asset
                  </Button>
                </div>
              </div>
              
              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-3">AI Creative Tools</h3>
                <Card className="bg-gradient-to-br from-purple-50 to-blue-50 border-0">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-2 mb-3">
                      <Sparkles size={18} className="text-purple-600" />
                      <h4 className="text-sm font-medium text-purple-700">AI Assistance</h4>
                    </div>
                    
                    <p className="text-xs text-gray-600 mb-4">Generate creative ideas, copy suggestions, and visual concepts with AI.</p>
                    
                    <div className="space-y-2">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        fullWidth 
                        className="justify-start text-left border-purple-200 text-purple-700 hover:bg-purple-50"
                      >
                        Generate tagline options
                      </Button>
                      
                      <Button 
                        variant="outline" 
                        size="sm" 
                        fullWidth 
                        className="justify-start text-left border-purple-200 text-purple-700 hover:bg-purple-50"
                      >
                        Suggest color palettes
                      </Button>
                      
                      <Button 
                        variant="outline" 
                        size="sm" 
                        fullWidth 
                        className="justify-start text-left border-purple-200 text-purple-700 hover:bg-purple-50"
                      >
                        Recommend image styles
                      </Button>
                      
                      <Textarea 
                        placeholder="Describe what you'd like the AI to create..." 
                        rows={3} 
                        className="mt-3 border-purple-200 focus:border-purple-300 focus:ring-purple-200"
                      />
                      
                      <Button 
                        variant="primary" 
                        fullWidth
                        className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                        icon={<Sparkles size={16} />}
                      >
                        Generate Ideas
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </CardContent>
        )}
        
        {activeTab === 'timeline' && (
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-3">Campaign Timeline</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <Input 
                      label="Brief Approval Date" 
                      type="date" 
                      fullWidth
                    />
                    <Input 
                      label="Creative Development Start" 
                      type="date" 
                      fullWidth
                    />
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <Input 
                      label="Creative Approval Date" 
                      type="date" 
                      fullWidth
                    />
                    <Input 
                      label="Campaign Launch Date" 
                      type="date" 
                      fullWidth
                    />
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <Input 
                      label="Campaign End Date" 
                      type="date" 
                      fullWidth
                    />
                    <Input 
                      label="Post-Campaign Analysis Date" 
                      type="date" 
                      fullWidth
                    />
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-3">Milestone Notifications</h3>
                <Card className="bg-gray-50 border-dashed">
                  <CardContent className="p-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <input 
                            type="checkbox" 
                            id="notify-start" 
                            className="h-4 w-4 text-red-600 rounded border-gray-300 focus:ring-red-500"
                            defaultChecked
                          />
                          <label 
                            htmlFor="notify-start" 
                            className="ml-2 text-sm text-gray-700"
                          >
                            Campaign kick-off reminder
                          </label>
                        </div>
                        <select className="text-xs border-gray-300 rounded py-1">
                          <option>1 day before</option>
                          <option>3 days before</option>
                          <option>1 week before</option>
                        </select>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <input 
                            type="checkbox" 
                            id="notify-approval" 
                            className="h-4 w-4 text-red-600 rounded border-gray-300 focus:ring-red-500"
                            defaultChecked
                          />
                          <label 
                            htmlFor="notify-approval" 
                            className="ml-2 text-sm text-gray-700"
                          >
                            Creative approval deadline
                          </label>
                        </div>
                        <select className="text-xs border-gray-300 rounded py-1">
                          <option>1 day before</option>
                          <option>3 days before</option>
                          <option>1 week before</option>
                        </select>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <input 
                            type="checkbox" 
                            id="notify-launch" 
                            className="h-4 w-4 text-red-600 rounded border-gray-300 focus:ring-red-500"
                            defaultChecked
                          />
                          <label 
                            htmlFor="notify-launch" 
                            className="ml-2 text-sm text-gray-700"
                          >
                            Campaign launch alert
                          </label>
                        </div>
                        <select className="text-xs border-gray-300 rounded py-1">
                          <option>Day of launch</option>
                          <option>1 day before</option>
                          <option>3 days before</option>
                        </select>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <input 
                            type="checkbox" 
                            id="notify-performance" 
                            className="h-4 w-4 text-red-600 rounded border-gray-300 focus:ring-red-500"
                          />
                          <label 
                            htmlFor="notify-performance" 
                            className="ml-2 text-sm text-gray-700"
                          >
                            Performance review reminder
                          </label>
                        </div>
                        <select className="text-xs border-gray-300 rounded py-1">
                          <option>Weekly</option>
                          <option>Bi-weekly</option>
                          <option>Monthly</option>
                        </select>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <input 
                            type="checkbox" 
                            id="notify-end" 
                            className="h-4 w-4 text-red-600 rounded border-gray-300 focus:ring-red-500"
                          />
                          <label 
                            htmlFor="notify-end" 
                            className="ml-2 text-sm text-gray-700"
                          >
                            Campaign end notification
                          </label>
                        </div>
                        <select className="text-xs border-gray-300 rounded py-1">
                          <option>Day of end</option>
                          <option>1 day before</option>
                          <option>3 days before</option>
                        </select>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </CardContent>
        )}
        
        <CardFooter className="flex justify-between border-t border-gray-200 px-6 py-4">
          <Button variant="outline">Cancel</Button>
          
          <div className="flex items-center space-x-3">
            <Button variant="outline">Save as Template</Button>
            <Button variant="primary">Create Brief</Button>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
};

export default BriefCreate;