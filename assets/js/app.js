const cl=console.log;

const listItem=document.getElementById("listItem");
const todoItem=document.getElementById("todoItem");
const inputdata=document.getElementById("inputdata");

let todoarr=[
    {
        todoItem:"css",
        todoId:"123"
    },
    {
        todoItem:"js",
        todoId:"321"
    }
]

function createList(ele){
    let result=`<ul class="list-group">`

    ele.forEach(ele=>{
    result+=` <li class="list-group-item d-flex justify-content-between">
                                <strong>${ele.todoItem}</strong>
                                <div>
                            <i class="fa-solid fa-pen-to-square fa-2x text-primary"></i>
                            <i class="fa-solid fa-trash-can fa-2x text-danger"></i>
                        </div> 
                        </li>`
})
 result+=`</ul>`
 listItem.innerHTML=result;
}


//create
const uuid = () => {
  return String('xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx').replace(
    /[xy]/g,
    character => {
      const random = (Math.random() * 16) | 0
      const value = character === 'x' ? random : (random & 0x3) | 0x8
      return value.toString(16)
    }
  )
}

   function onsubmitbtn(eve){
    eve.preventDefault();
    const todoObj={
        todoItem: inputdata.value,
        todoId: uuid()
    }
// cl(todoObj)
todoItem.reset()
// todoarr.push(todoObj)
// createList(todoarr)

let li=document.createElement(`li`);
li.className=`list-group-item d-flex justify-content-between`;
li.innerHTML=`
               <strong>${todoObj.todoItem}</strong>
                                <div>
                            <i class="fa-solid fa-pen-to-square fa-2x text-primary"></i>
                            <i class="fa-solid fa-trash-can fa-2x text-danger"></i>
                        </div>`
 
let ul=document.querySelector(`#listItem ul`)
ul.prepend(li);
 }


 //remove or delete

function onremove(eve){
    let REMOVE_ID=Event.closest(`li`);
    cl(REMOVE_ID)
}
createList(todoarr)
todoItem.addEventListener('submit',onsubmitbtn)
