import React, { useEffect, useRef } from 'react'
import type { Todo } from '../model'
import { AiFillDelete, AiFillEdit } from "react-icons/ai"
import { MdDone } from 'react-icons/md'
import './SingleTodo.css'
import { Draggable } from '@hello-pangea/dnd';
type Props = {
  todo: Todo;
  index: number;
  todos: Todo[];
  setTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
}

 
const SingleTodo: React.FC<Props> = ({ todo, index, todos, setTodos }: Props) => {

   const [edit, setEdit] = React.useState<boolean>(false);
   const [editTodo, setEditTodo] = React.useState<string>(todo.title);

   const handleDelete = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  }
  const handleDone = (id: number) => {
    setTodos(todos.map((todo) => todo.id === id ? { ...todo, completed: !todo.completed } : todo));
  }
 
  const handleEdit = (e: React.FormEvent, id: number) => {
    e.preventDefault();
    setTodos(todos.map((todo) => (todo.id === id ? { ...todo, title: editTodo } : todo)));
    setEdit(false);
  }

  const inputRef = useRef<HTMLInputElement>(null);      
  
  useEffect(() => {
    inputRef.current?.focus();
  }, [edit]);
 
  return (
      <Draggable  draggableId={todo.id.toString()} index={index}> 
        {(provided) => (
          <form className={`todos__single ${todo.completed ? 'todos__single--completed' : ''}`}
           onSubmit={(e) => handleEdit(e, todo.id)} {...provided.draggableProps} {...provided.dragHandleProps} ref={provided.innerRef}>
         {edit ? (
          <input type='text' value={editTodo} onChange={(e) => setEditTodo(e.target.value)} 
          className='todos__single--text' ref={inputRef} />
        ) : todo.completed ? ( 
          <s className='todos__single--text'>{todo.title}</s>
        ) : (
          <span className='todos__single--text'>{todo.title}</span>
        )}
        <div>
          <span className='icon' onClick={() => {
            if (!edit && !todo.completed) {
              setEdit(!edit);
              setEditTodo(todo.title);
            } else if (edit && !todo.completed) {
              setEdit(!edit);
              setEditTodo(todo.title);
            }
          }} >
            <AiFillEdit />
          </span>
          <span className='icon'>
            <AiFillDelete onClick={() => handleDelete(todo.id)} />
          </span>
          <span className='icon'>
            <MdDone onClick={() => handleDone(todo.id)} />
          </span>
        </div>
      </form>)}
    </Draggable>
  )
}

export default SingleTodo
