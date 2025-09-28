 //1. Зміна тексту кнопки
const btn = document.getElementById("myBtn");
btn.addEventListener("click", () => {
  btn.textContent = "Привіт)))!";
});


const colorBtn = document.getElementById("colorBtn");

function changeBtnColor() {
  colorBtn.style.backgroundColor = "lightgreen";
  colorBtn.style.color = "white";
}

colorBtn.addEventListener("click", changeBtnColor);