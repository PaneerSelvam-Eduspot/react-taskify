import React from 'react'
import type { Todo } from '../model';
import SingleTodo from './SingleTodo';
import './TodoList.css';
import { Droppable } from '@hello-pangea/dnd';

interface Props {
  todos: Todo[];
  setTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
  completedTodos: Todo[];
  setCompletedTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
}

const TodoList: React.FC<Props> = ({ todos, setTodos, completedTodos, setCompletedTodos }) => {
  return (
    <div className='container'>
      <Droppable droppableId="TodosList">
        {(provided, snapshot) => (
          <div
            className={`todos ${snapshot.isDraggingOver ? 'todos--dragging-over' : ''}`}
            ref={provided.innerRef}
            {...provided.droppableProps}
          >
            <span className='todos__heading'>Active Tasks</span>
            {todos.map((todo, index) => (
              <SingleTodo key={todo.id} index={index} todo={todo} todos={todos} setTodos={setTodos} />
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>

      <Droppable droppableId='CompletedList'>
        {(provided, snapshot) => (
          <div
            className={`todos-remove ${snapshot.isDraggingOver ? 'todos-remove--dragging-over' : ''}`}
            ref={provided.innerRef}
            {...provided.droppableProps}
          >
            <span className='todos__heading'>Completed Task</span>
            {completedTodos.map((todo, index) => (
              <SingleTodo key={todo.id} index={index} todo={todo} todos={completedTodos} setTodos={setCompletedTodos} />
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  )
}

export default TodoList
