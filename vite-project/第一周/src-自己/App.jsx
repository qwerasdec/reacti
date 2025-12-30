import {useState,useEffect,useRef} from "react"

function TodoApp(){
  const [tasks,setTasks] = useState([

  ]);
  const [inputText,setInputText] = useState('');

  const [editingId,setEditingId]=useState(null);
  const [editText,setEditText]=useState('')
  const inputRef=useRef(null);
  const editRef=useRef(null);

  const todoCount=tasks.filter(task=>!task.completed).length;

  const [showAddBtn,setShowAddBtn]=useState(false);

  const handleAddTask=()=>{
      if(inputText.trim()){
        const newTask={
          id:Date.now(),
          text:inputText.trim(),
          completed:false
        };
        setTasks([...tasks,newTask]);
        setInputText('')
      }
  }
  const toddleTask=(id)=>{
    setTasks(tasks.map(task=>
      task.id===id?{...task,completed:!task.completed}:task
    ))
  };
  const startEdit=(task)=>{
    setEditingId(task.id);
    setEditText(task.text);
    useEffect(()=>{
      if(editRef.current){
        const input=editRef.current;
        input.focus();
        input.setSelectionRange(input.value.length,input.value.length);
      }

    },[editingId]);
  }
  const finishEdit=(id)=>{
    if(editText.trim()){
      setTasks(tasks.map(task=>
        task.id===id?{...task,text:editText.trim()}:task
      ));
      setEditingId(null);
    }
  };
  const deleteTask=(id)=>{
    setTasks(tasks.filter(task=>task.id!==id));
  };
  return(
    <div>
      <h2>待办事项{todoCount>0&&`(${todoCount})`}</h2>
    <div>
      <input type="text"
        ref={inputRef}
        placeholder="你想做点什么"
        value={inputText}
        onChange={(e)=>setInputText(e.target.value)}
        onFocus={()=>setShowAddBtn(true)}
      />
      {showAddBtn&&(
        <button
          onClick={handleAddTask}
          disabled={!inputText.trim()}
        >添加</button>
      )}
    </div>
    <div>
      {tasks.filter(task=>!task.completed).map(task=>(
        <div key={task.id}
          onMouseEnter={(e)=>e.currentTarget.classList.add('hover')}
          onMouseLeave={(e)=>e.currentTarget.classList.remove('hover')}
        >
          <input type="checkbox"
          checked={task.completed}
          onChange={()=>toddleTask(task.id)}
        />
        {editingId===task.id?(
          <input
            ref={editRef}
            type="text"
            value={editText}
            onChange={(e)=>setEditText(e.target.value)}
            onBlur={()=>finishEdit(task.id)}
            onKeyDown={(e)=>e.key==='Enter'&& finishEdit(task.id)}
          />
        ):(
          <span onClick={()=>startEdit(task)}>{task.text}</span>
        )}
        <button onClick={()=>deleteTask(task.id)}>删除</button>
        </div>
      ))}
    </div>
    {tasks.some(task=>task.completed)&&(
      <div key="completed">
        <h3>已完成</h3>
        <div>
          {tasks.filter(task=>task.completed).map(task=>(
            <div key={task.id}>
              <input type="checkbox" checked={task.completed} onChange={()=>toddleTask(task.id)} />
              <span>{task.text}</span>
            </div>
          ))}
        </div>
      </div>
    )}
    </div>
  )
}
export default TodoApp;