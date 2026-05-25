const TaskList = ({ tasks, onToggle, onDelete }) => {

  console.log("Data received by TaskList:", tasks);

  if (!Array.isArray(tasks) || tasks.length === 0) {
      return (
        <div className="text-center py-10 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200">
          <p className="text-gray-500 font-medium">No tasks found. Relax, or add a new one above!</p>
        </div>
      );
    }
  
  if (tasks.length === 0) {
    return (
      <div className="text-center py-10 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200">
        <p className="text-gray-500 font-medium">No tasks found. Relax, or add a new one above!</p>
      </div>
    );
  }

  const priorityColors = {
    low: 'bg-green-100 text-green-800 border-green-200',
    medium: 'bg-amber-100 text-amber-800 border-amber-200',
    high: 'bg-red-100 text-red-800 border-red-200'
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-800 mb-2">Your Tasks ({tasks.length})</h2>
      <ul className="space-y-3">
        {tasks.map((task) => (
          <li 
            key={task._id} 
            className={`bg-white border rounded-xl p-5 shadow-sm transition duration-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 ${
              task.completed ? 'border-gray-200 bg-gray-50/50 opacity-60' : 'border-gray-100 hover:shadow-md'
            }`}
          >
            <div className="space-y-1.5 flex-1">
              <div className="flex items-center gap-3">
                <h3 className={`text-lg font-medium text-gray-900 ${task.completed ? 'line-through text-gray-400' : ''}`}>
                  {task.title}
                </h3>
                <span className={`text-xs px-2.5 py-0.5 rounded-full font-semibold border capitalize ${priorityColors[task.priority]}`}>
                  {task.priority}
                </span>
              </div>
              
              {task.description && (
                <p className={`text-sm text-gray-600 ${task.completed ? 'line-through text-gray-400' : ''}`}>
                  {task.description}
                </p>
              )}
              
              {task.dueDate && (
                <div className="text-xs text-gray-500 flex items-center gap-1">
                  <span className="font-medium">Due:</span> {new Date(task.dueDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                </div>
              )}
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto justify-end border-t sm:border-none pt-3 sm:pt-0">
              <button 
                onClick={() => onToggle(task._id, task.completed)}
                className={`px-4 py-1.5 rounded-md text-sm font-medium transition ${
                  task.completed 
                    ? 'bg-gray-200 text-gray-700 hover:bg-gray-300' 
                    : 'bg-blue-50 text-blue-600 hover:bg-blue-100'
                }`}
              >
                {task.completed ? 'Undo' : 'Complete'}
              </button>
              <button 
                onClick={() => onDelete(task._id)}
                className="px-4 py-1.5 rounded-md text-sm font-medium bg-red-50 text-red-600 hover:bg-red-100 transition"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TaskList;