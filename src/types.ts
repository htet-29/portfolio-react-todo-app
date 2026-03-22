export interface todo {
  id: string;
  task: string;
  completed: boolean;
  createdAt: string;
  priority: 'low' | 'medium' | 'high';
}
