import React, { useEffect, useState } from 'react'
import InputField from './components/InputField'
import './App.css'
import type { Todo } from './model';
import TodoList from './components/TodoList';
import { DragDropContext, type DropResult } from '@hello-pangea/dnd';

const App: React.FC = () => {
   const [ todo , setTodo ] = useState<string>("");
   const [todos, setTodos] = useState<Todo[]>(
    () => {
      try {
        const raw = localStorage.getItem("todos");
        return raw ? JSON.parse(raw) as Todo[] : [];
      } catch {
        return [];
      }
    });
   const [completedTodos, setCompletedTodos] = useState<Todo[]>(
    () => {
      try {
        const raw = localStorage.getItem("completedTodos");
        return raw ? JSON.parse(raw) as Todo[] : [];
      } catch {
        return [];
      }
    });

    const [darkMode, setDarkMode] = useState<boolean>(
      () => {
        try {
          const raw = localStorage.getItem("darkMode");
          return raw ? JSON.parse(raw) as boolean : false;
        } catch {
          return false;
        }
      });


    useEffect(() => {
      try {
        localStorage.setItem('todos', JSON.stringify(todos));
        localStorage.setItem('completedTodos', JSON.stringify(completedTodos));
      } catch (error) {
        console.error('Error saving todos:', error);
      }
    }, [todos, completedTodos]);


    useEffect(() => {
      try {
        localStorage.setItem('darkMode', JSON.stringify(darkMode));
      } catch (error) {
        console.error('Error saving darkMode:', error);
      }
    }, [darkMode]);


   const handleAdd = (e:React.FormEvent) => {
    e.preventDefault();
     
    if(todo){
      setTodos([...todos, {id: Date.now(), title: todo, completed: false}]);
      setTodo("");
    }
   }

    const handleDragEnd = (result: DropResult) => {
      const { destination, source } = result;
      if (!destination) return;
      
      if (
        destination.droppableId === source.droppableId &&
        destination.index === source.index
      )
       return;
       
      let add: Todo | undefined;
      const active = Array.from(todos);
      const complete = Array.from(completedTodos);

      if (source.droppableId === 'TodosList') {
        add = active[source.index];
        active.splice(source.index, 1);
      } else if (source.droppableId === 'CompletedList') {
        add = complete[source.index];
        complete.splice(source.index, 1);
      }

      if (!add) return;

       if (destination.droppableId === 'TodosList') {
        active.splice(destination.index, 0, add);
      } else {
        complete.splice(destination.index, 0, add);
      }

      setTodos(active);
      setCompletedTodos(complete);
    };

  return (
      <DragDropContext onDragEnd={handleDragEnd}>
       <div className={`App ${darkMode ? 'dark' : 'light'}`}>
        <div className="appHeader">
      <span className='heading'>Taskify</span>
      <button 
      className='theme-toggle'
      onClick={() => setDarkMode(!darkMode)}
      aria-label='Toggle theme'
      title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
      >{darkMode ? '☀️' : '🌙'}
      </button>
      </div>
      
      <InputField todo={todo} setTodo={setTodo} handleAdd={handleAdd} />
      <TodoList 
      todos={todos} 
      setTodos={setTodos} 
      completedTodos={completedTodos}
      setCompletedTodos={setCompletedTodos}
      />
    </div>
   </DragDropContext>
   
  )
}

export default App

