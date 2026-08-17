import { TaskForm } from '@/components/TaskForm';

export default function EditTaskPage() {
  return (
    <TaskForm
      initialData={{
        title: 'Bio reading',
        subject: 'Biology',
        dueDate: new Date().toISOString().split('T')[0]
      }}
      isEdit
    />
  );
}
