import React, { useState } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  ShoppingCart, 
  Eye, 
  MousePointer, 
  Activity, 
  Calendar, 
  Download, 
  Filter, 
  ArrowRight,
  Sparkles,
  ChevronDown
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import TabNavigation from '../components/ui/TabNavigation';
import { campaigns } from '../data/mockData';

// Mock chart component (in a real app, you'd use a library like Chart.js or Recharts)
const MockChart = ({ height = '200px', type = 'bar' }) => {
  return (
    <div 
      className={`w-full bg-gradient-to-r from-red-50 to-red-100 rounded-md flex items-center justify-center`}
      style={{ height }}
    >
      <div className="text-center">
        <div className="flex items-center justify-center mb-2">
          {type === 'bar' ? <BarChart3 size={24} className="text-red-500" /> : 
           type === 'line' ? <TrendingUp size={24} className="text-red-500" /> :
           <Activity size={24} className="text-red-500" />}
        </div>
        <span className="text-sm text-gray-500">[Chart visualization would appear here]</span>
      </div>
    </div>
  );
};

const Analytics = () => {
  const [activeTimeframe, setActiveTimeframe] = useState('90days');
  const [activeTab, setActiveTab] = useState('overview');
  
  const campaign = campaigns[0]; // Using the first campaign for demo purposes
  
  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'channels', label: 'Channels' },
    { id: 'audience', label: 'Audience' },
    { id: 'conversions', label: 'Conversions' },
    { id: 'creatives', label: 'Creative Performance' },
  ];
  
  const timeframeOptions = [
    { id: '7days', label: 'Last 7 days' },
    { id: '30days', label: 'Last 30 days' },
    { id: '90days', label: 'Last 90 days' },
    { id: 'ytd', label: 'Year to date' },
    { id: 'custom', label: 'Custom' },
  ];
  
  // Mock data for metrics
  const metricsData = {
    impressions: { value: 1250000, change: 12.5 },
    engagements: { value: 85000, change: 24.3 },
    clicks: { value: 63000, change: 8.7 },
    conversions: { value: 9500, change: 16.2 },
  };
  
  // Mock data for top performing assets
  const topAssets = [
    { id: 1, name: 'Back to School Email Banner', type: 'email', impressions: 125000, conversions: 3200, roi: 4.2 },
    { id: 2, name: 'Instagram Post - Tech Supplies', type: 'social', impressions: 95000, conversions: 1800, roi: 3.8 },
    { id: 3, name: 'In-store Display Design', type: 'print', impressions: 75000, conversions: 2400, roi: 3.5 },
  ];
  
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Campaign Analytics</h1>
          <p className="text-gray-500 mt-1">Track performance and insights across all marketing channels</p>
        </div>
        
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <Button 
              variant="outline" 
              size="sm" 
              icon={<Calendar size={16} />}
            >
              {timeframeOptions.find(option => option.id === activeTimeframe)?.label}
              <ChevronDown size={16} className="ml-1" />
            </Button>
          </div>
          
          <Button 
            variant="outline" 
            icon={<Download size={16} />}
          >
            Export
          </Button>
          
          <Button 
            variant="primary" 
            icon={<Sparkles size={16} />}
          >
            AI Insights
          </Button>
        </div>
      </div>
      
      <Card className="bg-gradient-to-r from-red-600 to-red-700 text-white">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold">{campaign.name}</h2>
              <p className="text-red-100">{campaign.startDate} - {campaign.endDate}</p>
            </div>
            <Badge className="bg-white text-red-700">
              {campaign.status === 'in_progress' ? 'Active Campaign' : campaign.status}
            </Badge>
          </div>
          
          <div className="grid grid-cols-4 gap-4 mt-6">
            <div className="bg-white/10 rounded-lg p-4">
              <div className="flex items-center text-red-100 mb-2">
                <Eye size={16} className="mr-1" />
                <span className="text-sm">Impressions</span>
              </div>
              <div className="text-2xl font-bold">1.25M</div>
              <div className="text-xs flex items-center mt-1 text-green-300">
                <TrendingUp size={12} className="mr-1" />
                <span>12.5% vs previous</span>
              </div>
            </div>
            
            <div className="bg-white/10 rounded-lg p-4">
              <div className="flex items-center text-red-100 mb-2">
                <MousePointer size={16} className="mr-1" />
                <span className="text-sm">Clicks</span>
              </div>
              <div className="text-2xl font-bold">63K</div>
              <div className="text-xs flex items-center mt-1 text-green-300">
                <TrendingUp size={12} className="mr-1" />
                <span>8.7% vs previous</span>
              </div>
            </div>
            
            <div className="bg-white/10 rounded-lg p-4">
              <div className="flex items-center text-red-100 mb-2">
                <ShoppingCart size={16} className="mr-1" />
                <span className="text-sm">Conversions</span>
              </div>
              <div className="text-2xl font-bold">9.5K</div>
              <div className="text-xs flex items-center mt-1 text-green-300">
                <TrendingUp size={12} className="mr-1" />
                <span>16.2% vs previous</span>
              </div>
            </div>
            
            <div className="bg-white/10 rounded-lg p-4">
              <div className="flex items-center text-red-100 mb-2">
                <Activity size={16} className="mr-1" />
                <span className="text-sm">ROI</span>
              </div>
              <div className="text-2xl font-bold">3.8x</div>
              <div className="text-xs flex items-center mt-1 text-green-300">
                <TrendingUp size={12} className="mr-1" />
                <span>5.2% vs previous</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <TabNavigation 
        tabs={tabs} 
        activeTab={activeTab} 
        onChange={setActiveTab} 
      />
      
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Performance Over Time</CardTitle>
                <CardDescription>Track key metrics over the campaign period</CardDescription>
              </CardHeader>
              <CardContent>
                <MockChart height="300px" type="line" />
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Channel Breakdown</CardTitle>
                <CardDescription>Performance by marketing channel</CardDescription>
              </CardHeader>
              <CardContent>
                <MockChart height="300px" />
                
                <div className="mt-4 space-y-2">
                  {campaign.channels.map(channel => (
                    <div key={channel.id} className="flex items-center justify-between text-sm">
                      <div className="flex items-center">
                        <span 
                          className={`w-3 h-3 rounded-full mr-2 ${
                            channel.type === 'social' ? 'bg-blue-500' :
                            channel.type === 'email' ? 'bg-green-500' :
                            'bg-purple-500'
                          }`}
                        />
                        <span>{channel.name}</span>
                      </div>
                      <span className="font-medium">
                        {channel.metrics?.conversions ? 
                          ((channel.metrics.conversions / 9500) * 100).toFixed(1) + '%' : 
                          '0%'}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Audience Demographics</CardTitle>
                <CardDescription>Who's engaging with your campaign</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-2">Age Groups</h4>
                    <MockChart height="140px" />
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-2">Device Usage</h4>
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span>Mobile</span>
                      <span className="font-medium">65%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-red-600 h-2 rounded-full" style={{ width: '65%' }}></div>
                    </div>
                    
                    <div className="flex items-center justify-between text-sm mb-1 mt-2">
                      <span>Desktop</span>
                      <span className="font-medium">30%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-red-600 h-2 rounded-full" style={{ width: '30%' }}></div>
                    </div>
                    
                    <div className="flex items-center justify-between text-sm mb-1 mt-2">
                      <span>Tablet</span>
                      <span className="font-medium">5%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-red-600 h-2 rounded-full" style={{ width: '5%' }}></div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="lg:col-span-2">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Top Performing Assets</CardTitle>
                  <CardDescription>Creative assets with highest ROI</CardDescription>
                </div>
                <Button variant="outline" size="sm" icon={<Filter size={14} />}>
                  Filter
                </Button>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="text-xs font-medium text-gray-500 border-b">
                        <th className="text-left pb-2 pl-1">Asset Name</th>
                        <th className="text-left pb-2">Type</th>
                        <th className="text-right pb-2">Impressions</th>
                        <th className="text-right pb-2">Conversions</th>
                        <th className="text-right pb-2 pr-1">ROI</th>
                      </tr>
                    </thead>
                    <tbody>
                      {topAssets.map(asset => (
                        <tr key={asset.id} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="py-3 pl-1">
                            <div className="font-medium text-sm">{asset.name}</div>
                          </td>
                          <td className="py-3">
                            <Badge variant={
                              asset.type === 'email' ? 'info' :
                              asset.type === 'social' ? 'primary' :
                              'secondary'
                            }>
                              {asset.type}
                            </Badge>
                          </td>
                          <td className="py-3 text-right">{asset.impressions.toLocaleString()}</td>
                          <td className="py-3 text-right">{asset.conversions.toLocaleString()}</td>
                          <td className="py-3 text-right pr-1 font-medium">{asset.roi}x</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                
                <div className="mt-4">
                  <Button variant="outline" size="sm" fullWidth icon={<ArrowRight size={14} className="ml-1" />}>
                    View all assets
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
          
          <Card className="bg-gradient-to-r from-purple-50 to-indigo-50 border-0">
            <CardContent className="p-6">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-purple-100 rounded-lg">
                  <Sparkles size={24} className="text-purple-600" />
                </div>
                
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-purple-800 mb-1">AI-Generated Campaign Insights</h3>
                  <p className="text-sm text-gray-700 mb-4">Our AI has analyzed your campaign performance and found these actionable insights:</p>
                  
                  <div className="space-y-3">
                    <div className="bg-white p-3 rounded-md shadow-sm">
                      <h4 className="text-sm font-medium text-gray-900 mb-1">Instagram Engagement Opportunity</h4>
                      <p className="text-xs text-gray-700">Posts with product demonstrations perform 42% better than static images. Consider creating short-form video content showcasing your products in use.</p>
                    </div>
                    
                    <div className="bg-white p-3 rounded-md shadow-sm">
                      <h4 className="text-sm font-medium text-gray-900 mb-1">Email Subject Line Performance</h4>
                      <p className="text-xs text-gray-700">Emails with personalized subject lines have a 28% higher open rate. Try "Sarah, Your Back to School Essentials Await" instead of generic messaging.</p>
                    </div>
                    
                    <div className="bg-white p-3 rounded-md shadow-sm">
                      <h4 className="text-sm font-medium text-gray-900 mb-1">Conversion Optimization</h4>
                      <p className="text-xs text-gray-700">Your mobile conversion rate (2.1%) is below industry average (3.4%). Simplifying the mobile checkout process could increase conversions by an estimated 15-20%.</p>
                    </div>
                  </div>
                  
                  <div className="mt-4 flex items-center space-x-3">
                    <Button 
                      variant="primary" 
                      className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700"
                    >
                      Apply Recommendations
                    </Button>
                    <Button variant="outline">Generate More Insights</Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default Analytics;