const wert = document.getElementById("wert")

if (localStorage.length > 0){
    wert.innerHTML = `<div class="card" style="width: 18rem;">
        <img src="img/6966310793.jpg" class="card-img-top" alt="...">
      <div class="card-body">
          <h5 class="card-title">Товар2</h5>
          <p class="card-text">Новый товар2</p>
          <a class="btn btn-success" href="tovar1.html" role="button">Просмотр</a>
      </div>
    </div>`
}