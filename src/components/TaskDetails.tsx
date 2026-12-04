
import { useState, type FormEvent } from "react";
import { Trash2 } from "lucide-react";

interface Comment {
  id: number;
  text: string;
  author: string;
  createdAt: string;
}

interface Task {
  id: number;
  title: string;
  description: string;
  priority: "Low" | "Medium" | "High";
  status: "To Do" | "In Progress" | "Completed";
  dueDate: string;
  project: string;
  comments: Comment[];
}

interface TaskDetailsProps {
  task: Task;
  onBack: () => void;
  onEdit: () => void;
  onAddComment: (commentText: string) => void;
  onDeleteComment: (commentId: number) => void;
}

function TaskDetails({
  task,
  onBack,
  onEdit,
  onAddComment,
  onDeleteComment,
}: TaskDetailsProps) {
  const [commentText, setCommentText] = useState("");

  const handleSubmitComment = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!commentText.trim()) return;

    onAddComment(commentText);
    setCommentText("");
  };

  return (
    <div className="p-6">
      <button
        onClick={onBack}
        className="mb-6 text-sm font-medium text-indigo-600 hover:underline"
      >
        Back to Tasks
      </button>

      {/* Task Information */}
      <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">{task.title}</h1>

          <button
            onClick={onEdit}
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
          >
            Edit Task
          </button>
        </div>

        <p className="mt-4 text-gray-600">{task.description}</p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div>
            <p className="text-sm text-gray-500">Priority</p>
            <p className="mt-1 font-semibold">{task.priority}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Status</p>
            <p className="mt-1 font-semibold">{task.status}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Due Date</p>
            <p className="mt-1 font-semibold">{task.dueDate}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Project</p>
            <p className="mt-1 font-semibold">{task.project}</p>
          </div>
        </div>
      </div>

      {/* Comments Section */}
      <div className="mt-8 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold text-gray-900">
          Comments ({task.comments.length})
        </h2>

        {/* Add Comment Form */}
        <form onSubmit={handleSubmitComment} className="mb-6">
          <textarea
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            placeholder="Write a comment..."
            rows={3}
            className="w-full rounded-lg border border-gray-200 p-3 text-sm outline-none focus:border-indigo-500"
          />

          <button
            type="submit"
            disabled={!commentText.trim()}
            className="mt-3 rounded-lg bg-indigo-600 px-5 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Add Comment
          </button>
        </form>

        {/* Display Comments */}
        {task.comments.length === 0 ? (
          <p className="text-sm text-gray-500">
            No comments yet. Start the conversation.
          </p>
        ) : (
          <div className="space-y-4">
            {task.comments.map((comment) => (
              <div
                key={comment.id}
                className="rounded-lg bg-gray-50 p-4"
              >
                <div className="mb-2 flex items-center justify-between">
                  <span className="font-medium text-gray-900">
                    {comment.author}
                  </span>

                  <div className="flex items-center gap-3">
                    <span className="text-xs text-gray-500">
                      {new Date(comment.createdAt).toLocaleString()}
                    </span>

                    <button
                      onClick={() => {
                        const confirmed = window.confirm(
                          "Are you sure you want to delete this comment?"
                        );

                        if (confirmed) {
                          onDeleteComment(comment.id);
                        }
                      }}
                      className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                      title="Delete Comment"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                <p className="text-sm text-gray-700">{comment.text}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default TaskDetails;
