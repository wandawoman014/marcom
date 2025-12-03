import React, { useState } from 'react';
import { 
  PenTool, 
  Image as ImageIcon, 
  Type, 
  Layout, 
  Sparkles, 
  ChevronDown, 
  Save, 
  Download, 
  Share2, 
  Eye, 
  Monitor, 
  Smartphone, 
  Tablet 
} from 'lucide-react';
import Button from '../components/ui/Button';
import { Card, CardContent } from '../components/ui/Card';
import Input from '../components/ui/Input';
import Textarea from '../components/ui/Textarea';
import Badge from '../components/ui/Badge';
import { creatives } from '../data/mockData';

const CreativeStudio = () => {
  const [activeDevice, setActiveDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [selectedCreative, setSelectedCreative] = useState(creatives[0]);
  
  const deviceButtonClass = (device: 'desktop' | 'tablet' | 'mobile') => {
    return `p-1.5 rounded ${activeDevice === device ? 'bg-gray-200' : 'hover:bg-gray-100'}`;
  };
  
  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Creative Studio</h1>
          <p className="text-gray-500 mt-1">Create, edit, and manage your marketing creative assets</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button 
            variant="outline" 
            icon={<PenTool size={16} />}
          >
            New Asset
          </Button>
          <Button 
            variant="primary" 
            icon={<Sparkles size={16} />}
          >
            AI Generate
          </Button>
        </div>
      </div>
      
      <div className="flex flex-1 space-x-5 h-full">
        {/* Creative Assets Sidebar */}
        <div className="w-64 flex-shrink-0 border-r border-gray-200 pr-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-medium text-gray-700">Creative Assets</h2>
            <button className="text-gray-500 hover:text-gray-700">
              <ChevronDown size={16} />
            </button>
          </div>
          
          <div className="space-y-2">
            {creatives.map((creative) => (
              <div 
                key={creative.id}
                onClick={() => setSelectedCreative(creative)}
                className={`p-2 rounded-md cursor-pointer border transition-colors ${
                  selectedCreative.id === creative.id 
                    ? 'border-red-500 bg-red-50' 
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <Badge 
                    variant={creative.type === 'social' ? 'primary' : creative.type === 'email' ? 'info' : 'secondary'}
                  >
                    {creative.type}
                  </Badge>
                  <Badge 
                    variant={
                      creative.status === 'approved' ? 'success' :
                      creative.status === 'review' ? 'warning' :
                      'default'
                    }
                  >
                    {creative.status}
                  </Badge>
                </div>
                <h3 className="text-sm font-medium text-gray-900 truncate">{creative.title}</h3>
                <p className="text-xs text-gray-500 mt-1 truncate">{creative.content}</p>
                
                {creative.previewUrl && (
                  <div className="mt-2 h-20 rounded-md overflow-hidden bg-gray-100">
                    <img 
                      src={creative.previewUrl} 
                      alt={creative.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
        
        {/* Creative Editor */}
        <div className="flex-1 flex flex-col">
          {/* Toolbar */}
          <div className="bg-white border border-gray-200 rounded-t-lg p-3 flex items-center justify-between">
            <div className="flex items-center space-x-1.5">
              <Button variant="ghost" size="sm">
                <Type size={16} />
              </Button>
              <Button variant="ghost" size="sm">
                <ImageIcon size={16} />
              </Button>
              <Button variant="ghost" size="sm">
                <Layout size={16} />
              </Button>
              <span className="mx-1 text-gray-300">|</span>
              <div className="flex items-center space-x-1">
                <button className={deviceButtonClass('desktop')} onClick={() => setActiveDevice('desktop')}>
                  <Monitor size={16} />
                </button>
                <button className={deviceButtonClass('tablet')} onClick={() => setActiveDevice('tablet')}>
                  <Tablet size={16} />
                </button>
                <button className={deviceButtonClass('mobile')} onClick={() => setActiveDevice('mobile')}>
                  <Smartphone size={16} />
                </button>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Button variant="ghost" size="sm" icon={<Save size={16} />}>
                Save
              </Button>
              <Button variant="ghost" size="sm" icon={<Download size={16} />}>
                Export
              </Button>
              <Button variant="ghost" size="sm" icon={<Eye size={16} />}>
                Preview
              </Button>
              <Button variant="primary" size="sm" icon={<Share2 size={16} />}>
                Share
              </Button>
            </div>
          </div>
          
          {/* Canvas Area */}
          <div className="flex-1 bg-gray-100 border-l border-r border-gray-200 p-8 overflow-auto flex items-center justify-center">
            <div className={`
              bg-white rounded-lg shadow-lg transition-all duration-300 overflow-hidden
              ${activeDevice === 'desktop' ? 'w-full max-w-4xl' : 
                activeDevice === 'tablet' ? 'w-[768px] h-[1024px]' : 
                'w-[375px] h-[667px]'}
            `}>
              {selectedCreative && (
                <div className="relative h-full">
                  {/* Creative preview */}
                  {selectedCreative.previewUrl && (
                    <div className="w-full aspect-[16/9]">
                      <img 
                        src={selectedCreative.previewUrl} 
                        alt={selectedCreative.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  
                  {/* Content area */}
                  <div className="p-6">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">{selectedCreative.title}</h2>
                    <p className="text-lg text-gray-800 mb-4">{selectedCreative.content}</p>
                    
                    {selectedCreative.type === 'social' && (
                      <div className="flex items-center space-x-3 mt-6">
                        <button className="px-4 py-2 bg-red-600 text-white rounded-md">Shop Now</button>
                        <button className="px-4 py-2 border border-gray-300 rounded-md">Learn More</button>
                      </div>
                    )}
                    
                    {selectedCreative.type === 'email' && (
                      <div className="mt-6">
                        <button className="px-6 py-3 bg-red-600 text-white rounded-md text-lg font-medium">Shop the Collection</button>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
          
          {/* Bottom Panel */}
          <div className="bg-white border border-gray-200 rounded-b-lg p-4">
            <div className="grid grid-cols-4 gap-4">
              <div className="col-span-3">
                <div className="mb-4">
                  <Input
                    label="Title"
                    value={selectedCreative?.title}
                    fullWidth
                  />
                </div>
                <div>
                  <Textarea
                    label="Content"
                    value={selectedCreative?.content}
                    rows={3}
                    fullWidth
                  />
                </div>
              </div>
              
              <div>
                <Card className="bg-gradient-to-br from-purple-50 to-blue-50 border-0 h-full">
                  <CardContent className="p-3">
                    <div className="flex items-center space-x-2 mb-2">
                      <Sparkles size={16} className="text-purple-600" />
                      <h4 className="text-sm font-medium text-purple-700">AI Suggestions</h4>
                    </div>
                    
                    <Textarea 
                      placeholder="What improvements would you like to make?" 
                      rows={2} 
                      className="text-xs border-purple-200 mb-2"
                    />
                    
                    <Button 
                      variant="primary" 
                      size="sm"
                      fullWidth
                      className="text-xs bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                      icon={<Sparkles size={14} />}
                    >
                      Generate Ideas
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreativeStudio;