import { useState, useEffect } from "react";
import type { KanbanTask, KanbanPriority } from "./KanbanBoard.types";
import { Modal } from "../primitives/Modal";
import { Button } from "../primitives/Button";

interface TaskModalProps {
  isOpen: boolean;
  columnId: string;
  initialTask?: KanbanTask;
  onClose: () => void;
  onSave: (task: Partial<KanbanTask>) => void;
  onDelete?: () => void;
}

export const TaskModal = ({
  isOpen,
  columnId,
  initialTask,
  onClose,
  onSave,
  onDelete,
}: TaskModalProps) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<KanbanPriority | "">("");
  const [assignee, setAssignee] = useState("");
  const [tags, setTags] = useState("");

  useEffect(() => {
    if (initialTask) {
      setTitle(initialTask.title);
      setDescription(initialTask.description ?? "");
      setPriority(initialTask.priority ?? "");
      setAssignee(initialTask.assignee ?? "");
      setTags(initialTask.tags?.join(", ") ?? "");
    } else {
      setTitle("");
      setDescription("");
      setPriority("");
      setAssignee("");
      setTags("");
    }
  }, [initialTask, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onSave({
      title: title.trim(),
      description: description.trim() || undefined,
      priority: (priority || undefined) as KanbanPriority | undefined,
      assignee: assignee.trim() || undefined,
      tags: tags
        .split(",")
        .map(t => t.trim())
        .filter(Boolean),
      status: initialTask?.status ?? columnId,
    });
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={initialTask ? "Edit Task" : "New Task"}>
      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label className="block text-sm font-medium text-neutral-700 mb-1">
            Title
          </label>
          <input
            className="w-full border border-neutral-200 rounded-md px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            value={title}
            onChange={e => setTitle(e.target.value)}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-neutral-700 mb-1">
            Description
          </label>
          <textarea
            className="w-full border border-neutral-200 rounded-md px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            rows={3}
            value={description}
            onChange={e => setDescription(e.target.value)}
          />
        </div>

        <div className="flex gap-2">
          <div className="flex-1">
            <label className="block text-sm font-medium text-neutral-700 mb-1">
              Priority
            </label>
            <select
              className="w-full border border-neutral-200 rounded-md px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              value={priority}
              onChange={e => setPriority(e.target.value as KanbanPriority | "")}
            >
              <option value="">None</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="urgent">Urgent</option>
            </select>
          </div>
          <div className="flex-1">
            <label className="block text-sm font-medium text-neutral-700 mb-1">
              Assignee
            </label>
            <input
              className="w-full border border-neutral-200 rounded-md px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              value={assignee}
              onChange={e => setAssignee(e.target.value)}
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-neutral-700 mb-1">
            Tags (comma separated)
          </label>
          <input
            className="w-full border border-neutral-200 rounded-md px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            value={tags}
            onChange={e => setTags(e.target.value)}
          />
        </div>

        <div className="flex justify-between items-center pt-2">
          {initialTask && onDelete && (
            <button
              type="button"
              onClick={onDelete}
              className="text-sm text-error-500 hover:text-error-700"
            >
              Delete
            </button>
          )}
          <div className="ml-auto flex gap-2">
            <Button type="button" variant="ghost" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">Save</Button>
          </div>
        </div>
      </form>
    </Modal>
  );
};
