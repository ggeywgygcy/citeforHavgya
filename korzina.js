const rep2 = document.getElementById("rep2")
const zakIzKor = document.getElementById("korz")
const z = document.getElementById("z")
const loc = localStorage.length

if (loc > 0){

    console.log("234")

    rep2.innerHTML = `
                
            <table class="table">
                <tbody>
                    <tr class="tr">
                        <th scope="col">артикул товара, добавленного в корзину</th>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td id="art">${localStorage.getItem("num1")}</td>
                    </tr>
                </tbody>
            </table>`
} 

zakIzKor.onclick = function(){
    localStorage.removeItem("num1")

    alert("Спасибо за заказ! Скоро ваш товар приедет к вам!")

    rep2.innerHTML = `
            <p>Корзина пуста</p>    
            `

    z.innerHTML = ` `
}