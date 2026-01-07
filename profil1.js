const inp1 = document.getElementById("inp1")
const inp2 = document.getElementById("inp2")
const inp3 = document.getElementById("inp3")
const but1 = document.getElementById("but1")
const but2 = document.getElementById("but2")
const but3 = document.getElementById("but3")
const udls = document.getElementById("udls")

//const zaklbut = document.getElementById("zaklbut")

but1.onclick = function(){
    localStorage.setItem("num2", inp1.value)
    alert("Хорошо, давайте дальше!")
}

but2.onclick = function(){
    localStorage.setItem("num3", inp2.value)
    alert("Хорошо, давайте дальше!")
}

but3.onclick = function(){
    localStorage.setItem("num4", inp3.value)
    alert("Хорошо, выкладываем!")
    alert("Ваш товар на главной странице")
//     zaklbut.insertAdjacentHTML('beforebegin', '<div class="continer"><button id="zb" type="button" class="btn btn-primary">Выложить!</button></div>')
}


udls.onclick = function(){
    localStorage.removeItem("num2")
    localStorage.removeItem("num3")
    localStorage.removeItem("num4")
}


// const zb = document.getElementById("zb")
// zb.onclick = function(){
//     alert("Товар на главной странице!")
// }
