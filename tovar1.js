const bd = document.getElementById("bd")
const tb = document.getElementById("tb")

bd.onclick = function(){
    tb.innerHTML = `
        <table class="table">
  <tbody>
    <tr class="tr">
      <th scope="col">артикул</th>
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
      <td id="art">${localStorage.getItem("num2")}</td>
    </tr>
    <tr class="tr">
      <th scope="col">количество</th>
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
      <td>${localStorage.getItem("num3")}</td>
    </tr>
    <tr class="tr">
      <th scope="col">серия</th>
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
      <td>${localStorage.getItem("num4")}</td>
    </tr>
  </tbody>
</table> 
    `

console.log("56")
}