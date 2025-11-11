var input=document.querySelector(".input")
var button=document.getElementById("btn")
var alertmsg=document.querySelector(".alert-msg")

var task=document.querySelector(".task")
//progress div variables
var progressmotivtext=document.querySelector(".progress-motiv")
var progresscount=document.querySelector(".progress-bar")
var rewardimg=document.querySelector(".img1")
var flagman=document.querySelector(".img2")


function progressUpdate(){
    var total=task.children.length
    var completed=document.querySelectorAll(".task li input:checked").length

    if(total===0){
        progressmotivtext.textContent="Add tasks to start 🚩"
        progresscount.innerHTML=`You have<b> 0 </b>task`
        rewardimg.style.display="inline"
        flagman.style.display="none"
    }
    else if(completed===total){
        progressmotivtext.textContent="Task Completed 🎉"
        progresscount.innerHTML=`All task completed`
        rewardimg.style.display="none"
        flagman.style.display="inline"
    }
    else{
        progressmotivtext.textContent="Almost there..."
        progresscount.innerHTML=`You have<b> ${total-completed} </b>more task to complete`
        rewardimg.style.display="inline"
        flagman.style.display="none" 
    }
}

function addTask(){
    if(input.value.trim()===''){
        alertmsg.style.display="inline"
    }
    else{
        alertmsg.style.display="none"
        //creating li
        var list=document.createElement("li")
        //creting checkbox
        var checkbox=document.createElement("input")
        checkbox.type="checkbox"
        //text
        var text=document.createElement("span")
        text.textContent=input.value

        //edit icon
        var editbtn=document.createElement("button")
        var editimg=document.createElement("img")
        editimg.src="edit.png"
        editimg.style.width="25px"
        editbtn.appendChild(editimg)

        //deleteicon
        var deletebtn=document.createElement("button")
        var deleteimg=document.createElement("img")
        deleteimg.src="delete.png"
        deleteimg.style.width="25px"
        deletebtn.appendChild(deleteimg)

        list.appendChild(checkbox)
        list.appendChild(text)
        list.appendChild(editbtn)
        list.appendChild(deletebtn)

        task.appendChild(list)

        //delete task
        deletebtn.addEventListener("click",function(){
            list.remove()
            progressUpdate()
        })

        // edit task
        editbtn.addEventListener("click", function(){
            let edited = prompt("Edit task:", text.textContent);
            if(edited !== null && edited.trim() !== ""){
                text.textContent = edited;
            }
        });

        //strikeout  when checked
        checkbox.addEventListener("change",function(){
            if(checkbox.checked){
                text.style.textDecoration="line-through"
                text.style.opacity="0.6"
            }
            else{
               text.style.textDecoration="none" 
               text.style.opacity="1"
            }
            progressUpdate()
        })

  

        input.value=""
        progressUpdate()
    }
}
button.addEventListener("click",function(e){
    e.preventDefault()
    addTask()
})
input.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    e.preventDefault();
    addTask()
  }
})
progressUpdate()