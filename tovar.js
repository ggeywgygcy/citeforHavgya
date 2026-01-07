const dobvKor = document.getElementById("korz")
const articTov = document.getElementById("art")

dobvKor.onclick = function(){

    localStorage.setItem("num1", articTov.textContent)
   
    alert("Товар добавлен в корзину!")
    
    
}
