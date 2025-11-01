import { useState, useEffect } from 'react';
import { motion, AnimatePresence, Reorder, useSpring } from 'framer-motion';

const logoContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const logoItemVariants = {
  hidden: { y: -20, opacity: 0 },
  visible: { y: 0, opacity: 1 },
};




function ConfirmationModal({ onConfirm, onCancel }) {
  return (
    <motion.div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <motion.div className="w-[90%] max-w-md rounded-2xl bg-white/[.05] p-6 text-center backdrop-blur-sm sm:p-8" initial={{ scale: 0.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.7, opacity: 0 }}>
        <h3 className="text-xl font-bold">Are you sure?</h3>
        <p className="mt-2 text-white/80">Do you really want to delete this task?</p>
        <div className="mt-5 flex justify-center gap-4">
          <button onClick={onConfirm} className="cursor-pointer rounded-md border-none bg-red-500 px-4 py-2 text-white transition-colors hover:bg-red-600">Delete</button>
          <button onClick={onCancel} className="cursor-pointer rounded-md border-none bg-gray-500 px-4 py-2 text-white transition-colors hover:bg-gray-600">Cancel</button>
        </div>
      </motion.div>
    </motion.div>
  );
}



export default function ToDoList() {
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) {
      return JSON.parse(savedTodos);
    } else {
      return [];
    }
  });
  const [inputValue, setInputValue] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState('');
  const [filter, setFilter] = useState('all'); // 'all', 'active', 'completed'
  const [inputError, setInputError] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [todoToDelete, setTodoToDelete] = useState(null);

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const handleAddTodo = () => {
    if (inputValue.trim()) {
      setTodos([...todos, { id: Date.now(), text: inputValue, completed: false }]);
      setInputValue('');
    } else {
      // Trigger shake animation
      setInputError(true);
      setTimeout(() => setInputError(false), 400);
    }
  };

  const handleToggleTodo = (id) => {
    setTodos(todos.map(todo => (todo.id === id ? { ...todo, completed: !todo.completed } : todo)));
  };

  const handleDeleteClick = (id) => {
    setTodoToDelete(id);
    setIsModalOpen(true);
  };

  const cancelDelete = () => {
    setIsModalOpen(false);
    setTodoToDelete(null);
  };

  const confirmDelete = () => {
    if (todoToDelete) {
      setTodos(todos.filter(todo => todo.id !== todoToDelete));
      cancelDelete();
    }
  };

  const handleEdit = (todo) => {
    setEditingId(todo.id);
    setEditingText(todo.text);
  };


  const handleSave = (id) => {
    setTodos(todos.map(todo => (todo.id === id ? { ...todo, text: editingText } : todo)));
    setEditingId(null);
    setEditingText('');
  };
  const handleCancelEdit = () => {
    setEditingId(null);
  };

  const handleClearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed));
  };

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') {
      return !todo.completed;
    }
    if (filter === 'completed') {
      return todo.completed;
    }
    return true;
  });

  const handleReorder = (newFilteredOrder) => {
    if (filter === 'all') {
      setTodos(newFilteredOrder);
      return;
    }

    const newTodos = [...todos];
    const filteredIds = newFilteredOrder.map(item => item.id);
    const nonFilteredTodos = todos.filter(todo => !filteredIds.includes(todo.id));

    const reorderedTodos = newFilteredOrder.concat(nonFilteredTodos);
    setTodos(reorderedTodos);
  };

  const activeTodosCount = todos.filter(todo => !todo.completed).length;
  const completedCount = todos.length - activeTodosCount;
  const progress = todos.length > 0 ? (completedCount / todos.length) * 100 : 0;

  // Animated progress bar
  const animatedProgress = useSpring(progress, { stiffness: 100, damping: 30 });
  useEffect(() => { animatedProgress.set(progress) }, [progress, animatedProgress]);

  const shakeVariants = {
    shake: {
      x: [0, -8, 8, -8, 8, 0],
      transition: { duration: 0.4 }
    },
    initial: { x: 0 }
  };

  return (
    <div className="pointer-events-auto w-full max-w-md rounded-2xl bg-white/[.05] p-4 shadow-lg backdrop-blur-sm sm:p-6 md:p-8">
      <motion.div
        className="mb-5 flex items-center justify-center gap-4"
        variants={logoContainerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1 className="whitespace-nowrap bg-gradient-to-r from-[#8A2BE2] to-[#4169E1] bg-clip-text px-2.5 text-center font-sans text-3xl font-bold text-transparent [text-shadow:1px_1px_3px_rgba(0,0,0,0.2)] sm:text-4xl md:text-5xl" variants={logoItemVariants}>Ganesh's ToDo</motion.h1>
        <motion.svg
          variants={logoItemVariants}
          xmlns="http://www.w3.org/2000/svg"
          className="h-8 w-8 flex-shrink-0 sm:h-10 sm:w-10 md:h-11 md:w-11"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#4169E1" // RoyalBlue
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        ><motion.path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" /><motion.polyline points="9 11 12 14 22 4" /></motion.svg>
      </motion.div>
      <motion.div 
        className="flex gap-2.5"
        variants={shakeVariants}
        animate={inputError ? "shake" : "initial"}
      >
        <div className="flex-grow rounded-md bg-gradient-to-r from-[#8A2BE2] to-[#4169E1] p-[2px] transition-all duration-300 focus-within:ring-2 focus-within:ring-[#5c67f2]/50">
          <input type="text" value={inputValue} onChange={(e) => setInputValue(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && handleAddTodo()} className="w-full rounded-[5px] border-none bg-gray-800 p-2.5 text-white placeholder:text-gray-400 focus:outline-none" placeholder="Add a new task..." />
        </div>
        <button onClick={handleAddTodo} className="flex flex-shrink-0 cursor-pointer items-center justify-center gap-2 rounded-md border-none bg-[#5c67f2] px-3 py-2.5 text-white transition-colors hover:bg-[#4a54d1] sm:px-4">
          <span>Add</span>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="h-5 w-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
        </button>
      </motion.div>

      {todos.length > 0 ? (
        <>
          <div className="mt-5 h-2 w-full overflow-hidden rounded-full bg-black/30">
            <motion.div className="h-full rounded-full bg-green-400" style={{ width: `${progress}%` }} />
          </div>
          <div className="my-2.5 flex flex-wrap justify-center gap-2 py-2.5 sm:gap-2.5">
            <button onClick={() => setFilter('all')} className={`cursor-pointer rounded-md border-none px-3 py-2 text-sm text-white transition-colors sm:px-4 sm:py-2.5 ${filter === 'all' ? 'bg-[#5c67f2] opacity-100 hover:bg-[#4a54d1]' : 'bg-gray-600 opacity-70 hover:bg-gray-500'}`}>All</button>
            <button onClick={() => setFilter('active')} className={`cursor-pointer rounded-md border-none px-3 py-2 text-sm text-white transition-colors sm:px-4 sm:py-2.5 ${filter === 'active' ? 'bg-[#5c67f2] opacity-100 hover:bg-[#4a54d1]' : 'bg-gray-600 opacity-70 hover:bg-gray-500'}`}>Active</button>
            <button onClick={() => setFilter('completed')} className={`cursor-pointer rounded-md border-none px-3 py-2 text-sm text-white transition-colors sm:px-4 sm:py-2.5 ${filter === 'completed' ? 'bg-[#5c67f2] opacity-100 hover:bg-[#4a54d1]' : 'bg-gray-600 opacity-70 hover:bg-gray-500'}`}>Completed</button>
          </div>
          <Reorder.Group as="ul" axis="y" values={filteredTodos} onReorder={handleReorder} className="mt-5 list-none p-0">
            <AnimatePresence>
              {filteredTodos.map(todo => (
                <Reorder.Item
                  key={todo.id}
                  value={todo}
                  className="flex items-center justify-between border-b border-white/10 py-3"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -100, transition: { duration: 0.2 } }}
                  whileDrag={{ backgroundColor: 'rgba(255, 255, 255, 0.2)' }}
                >
                  {editingId === todo.id ? (
                    <>
                      <input type="text" value={editingText} onChange={(e) => setEditingText(e.target.value)} className="w-full flex-grow rounded-md border-none bg-black/20 p-2.5 text-white focus:outline-none focus:ring-2 focus:ring-[#5c67f2]/50" autoFocus />
                      <div className="flex flex-shrink-0 items-center">
                        <button onClick={() => handleSave(todo.id)} className="group relative ml-2.5 cursor-pointer rounded-full border-none bg-green-500 p-2 text-white transition-colors hover:bg-green-600">
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-5 w-5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                          </svg>
                          <span className="absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-md bg-black px-2 py-1 text-xs text-white opacity-0 transition-opacity group-hover:opacity-100">Save</span>
                        </button>
                        <button onClick={handleCancelEdit} className="group relative ml-1 cursor-pointer rounded-full border-none bg-gray-600 p-2 text-white transition-colors hover:bg-gray-500">
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-5 w-5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                          </svg>
                          <span className="absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-md bg-black px-2 py-1 text-xs text-white opacity-0 transition-opacity group-hover:opacity-100">Cancel</span>
                        </button>
                      </div>
                    </>
                  ) : (
                    <>
                      <label htmlFor={`todo-${todo.id}`} className="flex flex-grow cursor-pointer items-center text-left">
                        <div className="relative">
                          <input
                            id={`todo-${todo.id}`}
                            type="checkbox"
                            className="peer h-5 w-5 cursor-pointer appearance-none rounded-md border-2 border-gray-500 bg-transparent transition-colors checked:border-[#5c67f2] checked:bg-[#5c67f2] focus:outline-none"
                            checked={todo.completed}
                            onChange={() => handleToggleTodo(todo.id)}
                          />
                          <svg
                            className="pointer-events-none absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 text-white opacity-0 transition-opacity peer-checked:opacity-100"
                            xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="3" stroke="currentColor"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                          </svg>
                        </div>
                        <span className={`ml-4 ${todo.completed ? 'line-through opacity-50' : 'opacity-100'}`}>
                          {todo.text}
                        </span>
                      </label>
                      <div className="flex flex-shrink-0 items-center">
                        <button onClick={() => handleEdit(todo)} className="group relative ml-2.5 cursor-pointer rounded-full border-none bg-yellow-500 p-2 text-white transition-colors hover:bg-yellow-600">
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-5 w-5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
                          </svg>
                          <span className="absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-md bg-black px-2 py-1 text-xs text-white opacity-0 transition-opacity group-hover:opacity-100">Edit</span>
                        </button>
                        <button onClick={() => handleDeleteClick(todo.id)} className="group relative ml-1 cursor-pointer rounded-full border-none bg-red-500 p-2 text-white transition-colors hover:bg-red-600">
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-5 w-5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.134-2.036-2.134H8.718c-1.126 0-2.037.955-2.037 2.134v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                          </svg>
                          <span className="absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-md bg-black px-2 py-1 text-xs text-white opacity-0 transition-opacity group-hover:opacity-100">Delete</span>
                        </button>
                      </div>
                    </>
                  )}
                </Reorder.Item>
              ))}
            </AnimatePresence>
          </Reorder.Group>
          <div className="mt-5 flex items-center justify-between pt-2.5">
            <span>{activeTodosCount} {activeTodosCount === 1 ? 'item' : 'items'} left</span>
            {todos.some(todo => todo.completed) && (
              <button onClick={handleClearCompleted} className="cursor-pointer rounded-md border-none bg-gray-600 px-4 py-2.5 text-white transition-colors hover:bg-gray-500">
                Clear Completed
              </button>
            )}
          </div>
        </>
      ) : (
        <div className="p-10 text-center text-white/70">
          <h2 className="mb-2.5 text-xl">It's a fresh start!</h2>
          <p>Add your first task to get started.</p>
        </div>
      )}

      <AnimatePresence>
        {isModalOpen && (
          <ConfirmationModal onConfirm={confirmDelete} onCancel={cancelDelete} />
          )}
      </AnimatePresence>
    </div>
  );
}
