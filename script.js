function post() {

    var title = document.getElementById("title").value
    var dec = document.getElementById("description").value
    var box = document.getElementById("box")


box.innerHTML += `
    <div class="card" style="background-image: url('${slectedImg}'); background-size: cover; background-position: center; color: white; border-radius:10px; margin-bottom:10px;">
         <div class="card-header">Post</div>
        <div class="card-body" style="border-radius: 10px;">
            <h5 class="card-title">${title}</h5>
            <p class="card-text">${dec}</p>
            <div class="btns">
                <button class="btun btn1" onclick="edt()">Edit</button>
                <button class="btun btn2" onclick="dlt()">Delete</button>
            </div>
        </div>
    </div>`;

document.getElementById("title").value = ""
document.getElementById("description").value = ""
}

function dlt(){
 console.log(event.target.parentNode.parentNode)
 var card = event.target.parentNode.parentNode.parentNode
 card.remove()
}

function edt(){
    console.log(event.target.parentNode.parentNode.parentNode)
    var card = event.target.parentNode.parentNode.parentNode
    console.log(card.childNodes[3].childNodes)

    var title = card.childNodes[3].childNodes[1].innerHTML
    var dec =   card.childNodes[3].childNodes[3].innerHTML
    document.getElementById("title").value = title
    document.getElementById("description").value =dec
    card.remove()
}
   
var slectedImg = ""
function  scltImg(img){

 slectedImg = img.src   
 console.log(slectedImg)
 document.querySelectorAll(".bgimg").forEach(i => i.style.border = "none");
    img.style.border = "5px solid pink";



}