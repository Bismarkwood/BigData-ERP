export interface CalendarEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  color: string;
  description: string;
  attendees?: string[];
  recurring?: boolean;
}

export interface BoardItem {
  id: string;
  title: string;
  column: 'backlog' | 'todo' | 'in-progress' | 'done';
  assignee: string;
  dueDate: string;
  priority: 'low' | 'medium' | 'high';
  labels: string[];
}
