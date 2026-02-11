let allBtn = document.querySelectorAll("button");
allBtn.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    console.log(e.target.innerText);
    document.body.style.backgroundColor = e.target.innerText;
  });
});