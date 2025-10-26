const inputBox=document.getElementById("input-box");

const listContainer =document.getElementById("list-container");

function addTask(){
    if (inputBox.value === ''){
        alert("You must write something!")
    }else{
        let li = document.createElement("li")
        li.innerHTML = inputBox.value
        listContainer.appendChild(li)
        let span=document.createElement("span")
        span.innerHTML="\u00d7"
        li.appendChild(span)
    }
    inputBox.value="";
    saveDate()   
}
listContainer.addEventListener("click",function(e){
    if(e.target.tagName ==="LI"){
        e.target.classList.toggle("checked");
        saveDate()
    }
    else if(e.target.tagName ==="SPAN"){
        e.target.parentElement.remove();
        saveDate()
    }
},false)
// الي جايا دي علشان انا لما بعمل reload للصفحة يعتبر بيمسح كل حاجة فا اي بقي عايزين نخزنهم

function saveDate(){
    localStorage.setItem("data",listContainer.innerHTML)// يبقي هنا انا كده هحفظ الحجات الي هتدخل ف ال list عندي  ك key
}
function showTask(){
listContainer.innerHTML = localStorage.getItem("data")
}
showTask()
