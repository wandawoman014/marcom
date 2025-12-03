export interface User {
  id: string;
  name: string;
  role: 'brand_manager' | 'designer' | 'copywriter' | 'analyst' | 'store_ops';
  avatar: string;
}

export interface Brief {
  id: string;
  title: string;
  description: string;
  campaignGoals: string;
  targetAudience: string;
  timeline: {
    startDate: string;
    endDate: string;
  };
  status: 'draft' | 'in_progress' | 'review' | 'approved' | 'launched';
  createdBy: string;
  assignedTo: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Task {
  id: string;
  briefId: string;
  title: string;
  description: string;
  assignedTo: string;
  dueDate: string;
  status: 'to_do' | 'in_progress' | 'review' | 'done';
  priority: 'low' | 'medium' | 'high';
  type: 'copy' | 'design' | 'approval' | 'technical' | 'other';
}

export interface Creative {
  id: string;
  briefId: string;
  title: string;
  type: 'copy' | 'image' | 'video' | 'social' | 'email' | 'print';
  content: string;
  previewUrl?: string;
  status: 'draft' | 'review' | 'approved' | 'rejected';
  feedback: Feedback[];
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface Feedback {
  id: string;
  userId: string;
  comment: string;
  timestamp: string;
}

export interface Campaign {
  id: string;
  name: string;
  briefId: string;
  channels: Channel[];
  status: 'planning' | 'in_progress' | 'live' | 'completed';
  startDate: string;
  endDate: string;
}

export interface Channel {
  id: string;
  name: string;
  type: 'social' | 'email' | 'print' | 'digital' | 'instore';
  metrics?: Metrics;
}

export interface Metrics {
  impressions?: number;
  clicks?: number;
  conversions?: number;
  engagement?: number;
  roi?: number;
}