rootEl = document.getElementById("root");
userValEl = document.getElementById("userVal");
errorMsgEl = document.getElementById("errorMsg");


function getData(){
    let localdata = localStorage.getItem("todolist");
    if(localdata===null){
        return[];
    }
    else{
        let parseData = JSON.parse(localdata);
        return parseData;
    }
}
let todolist = getData();

function   onStatusChange(tId,CheckId){

    let textId = document.getElementById(tId);
    let chechingId = document.getElementById(CheckId);
    let myId = parseInt(tId.slice(5));

    console.log(todolist);
    
    if(chechingId.checked===true){
        textId.style.textDecoration ="line-through";
    }
    else{
         textId.style.textDecoration ="none";
    }
    
    let index = todolist.findIndex(e=>e.id===myId);

    if(todolist[index].ischecked===true){
        todolist[index].ischecked=false;
    }
    else{
        todolist[index].ischecked=true;
    }

}

for( let each of todolist){
    createAndAppaendTodo(each);
}
function createAndAppaendTodo(todo){
     
    let checkboxId = "checkbox"+todo.id;
    let titleId ="title"+todo.id;
    let todoIds = "todo"+todo.id;



    let listitemEl = document.createElement("li");
    listitemEl.classList.add("list-cont");
    listitemEl.id = todoIds;
    rootEl.appendChild(listitemEl);

    let checkboxEl = document.createElement("input");
        checkboxEl.type = "checkbox";
        checkboxEl.id= checkboxId;
        if(todo.ischecked===true){
            checkboxEl.checked= true;
        }
        checkboxEl.onclick = function() {
            onStatusChange(titleId,checkboxId);
        }
        listitemEl.appendChild(checkboxEl);

    let labelEl = document.createElement("label");
        labelEl.classList.add("label-cont");
        labelEl.htmlFor = checkboxId;
        listitemEl.appendChild(labelEl);    

    let titleEl = document.createElement("h4");
        titleEl.textContent = todo.title;
        titleEl.id = titleId;
        if(todo.ischecked===true){
            titleEl.style.textDecoration ="line-through";
        }
        labelEl.appendChild(titleEl);
        
    let buttonEl = document.createElement("button");
        buttonEl.classList.add("mybtn");
        buttonEl.onclick = function(){
            onDelteEl(todoIds);
        }
        labelEl.appendChild(buttonEl);

    let deleteEl = document.createElement("i");
        deleteEl.classList.add("fa-solid","fa-trash","fa-beat");   
        buttonEl.appendChild( deleteEl);    
}

function addElement(){
   let userVal = userValEl.value;
   let uniqueId = todolist.length+1;

    if(userVal===""){
        errorMsgEl.textContent = "Please enter todo";
    }
    else{
        errorMsgEl.textContent ="";
        let newtodo={
            id:uniqueId,
            title:userVal,
            ischecked:false
        }
        createAndAppaendTodo(newtodo);
        todolist.push(newtodo);
    }

   userValEl.value="";
}
function  onDelteEl(todel){
    
    let mutodo = document.getElementById(todel);
    rootEl.removeChild(mutodo);
    let idToDelete = parseInt(todel.slice(4));

    // Remove the todo object from todolist array
    todolist = todolist.filter(todo => todo.id !== idToDelete);

    // Save updated list to localStorage
    savetodo();

    console.log(todolist);
    
  }

function savetodo(){
    let strTodoList = JSON.stringify(todolist);
    localStorage.setItem("todolist",strTodoList);
}  