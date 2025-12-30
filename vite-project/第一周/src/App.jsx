import {useState,useEffect,useRef} from 'react'

function TodoApp(){
    const [tasks,setTasks]=useState([
        {id:1,text:'我要高新就业',completed:false}
    ]);
    const [inputText,setInputText]=useState('')

    const [editingId,setEditingId]=useState(null)
    const [editText,setEditText]=useState('')
    const inputRef=useRef(null)
    const editRef=useRef(null)


    const [showAddBtn,setShowAddBtn]=useState(false)

    const handleAddTask=()=>{
        if(inputText.trim()){
            const newTask={
                id:Date.now(),
                text:inputText.trim(),
                completed:false
            };
            setTasks([...tasks,newTask])
            setInputText('')
        }
    };
    const toggleTask=(id)=>{
        setTasks(tasks.map(task=>
            task.id===id?{...task,completed:!task.completed}:task
        ));
    };
    const startEdit=(task)=>{
        setEditingId(task.id)
        setEditText(task.text);
        useEffect(()=>{
            if(editRef.current){
                const input=editRef.current
                input.focus();
                input.setSelectionRange(input.value.length,input.value.length);

            }
        },[editingId])
    };
    const finishEdit=(id)=>{
        if(editText.trim()){
            setTasks(tasks.map(task=>
                task.id===id?{...task,text: editText.trim()}:task
            ))
            setEditingId(null)
        }
    }
    const deleteTask=(id)=>{
        setTasks(tasks.filter(task=>task.id!==id));
    }

    return(
        <div style={{width:"600px", margin:"0 auto"}}>
            <div style={{display:"flex",width:"100%", }}>
                <h2 >备忘录</h2>
                <input type="text" style={{width:"500px" ,marginLeft:"20px", marginTop:"30px",height:"15px",paddingTop:"10px"}}
                    ref={inputRef}
                    placeholder="添加一条备忘信息"
                    value={inputText}
                    onChange={(e)=>setInputText(e.target.value)}
                    onFocus={()=>setShowAddBtn(true)}
                    onKeyDown={(e)=>e.key==='Enter'&&handleAddTask()}
                />

                 </div>
                <div>
                    <h2>正在进行中</h2>
                    {tasks.filter(task=>!task.completed).map(task=>(
                        <div 
                            key={task.id}
                            onMouseEnter={(e)=>e.currentTarget.classList.add('hover')}
                             onMouseLeave={(e)=>e.currentTarget.classList.remove('hover')}>
                            <input type="checkbox"
                             checked={task.completed} onChange={()=>toggleTask(task.id)}
                              />
                              {editingId===task.id?(
                                <input 
                                    ref={editRef}
                                    value={editText}
                                    onChange={(e)=>setEditText(e.target.value)}
                                    onKeyDown={(e)=>e.key==='Enter'&&finishEdit(task.id)}
                                />
                              ):(
                                <span onClick={()=>startEdit(task)}>{task.text}</span>
                              )}
                              <button onClick={()=>deleteTask(task.id)} style={{marginLeft:"10px", border:"none" ,backgroundColor:"red", color:"white"}}>删除</button>

                        </div>
                    ))}
                </div>

                    {tasks.some(task=>task.completed)&&(
                        <div>
                            <h2>已经完成</h2>
                                <div>
                                    {tasks.filter(task=>task.completed).map(task=>(
                                        <div key={task.id}>
                                            <input type="checkbox" checked={task.completed} onChange={()=>toggleTask(task.id)} />
                                            <span>{task.text}</span>
                                        </div>
                                    ))}
                                </div>
                        </div>
                    )}
                    <span onClick={()=>setTasks([])} style={{marginLeft:"300px"}}>清空所有</span>
           
        </div>
    )
}
export default TodoApp