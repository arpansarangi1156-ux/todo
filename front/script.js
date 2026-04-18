const API="/todos";

async function loadTasks(){
    const res=await fetch(API);
    const data=await res.json();
    const list=document.getElementById("list");
    list.innerHTML="";
    

    data.forEach((task,id)=>{
        const li=document.createElement("li");
        li.innerHTML=`
        
            <b>|| ${task.text}</b> 
            ${task.date || "NO SPECIFIC DATE"}

          <span class="${task.completed ? "done" : "pending"}">
            ${task.completed ? "✅ Done" : "❌ Pending"}
            </span>

            <button onclick="toggleTask(${task.id})">Toggle</button>
            <button onclick="deleteTask(${task.id})">X</button>
        `;
        list.appendChild(li);
    });

};



async function addTask(){
    const input=document.getElementById("taskInput");
    const date=document.getElementById("dateInput");
    if(input.value.trim()==="")return;
    await fetch(API,{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({text:input.value,
            date:date.value
        })
    });

    input.value="";
    date.value="";
 loadTasks();
}
async function deleteTask(id){
    await fetch(`${API}/${id}`,{method:"POST"});
 loadTasks();
}
async function toggleTask(id){
    await fetch(`${API}/${id}`,{method:"PUT"});
     loadTasks();
}
loadTasks();
