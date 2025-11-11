function categoryButton() {
  fetch("https://openapi.programming-hero.com/api/phero-tube/categories")
    .then((res) => res.json())
    .then((data) => DisplayCategory(data.categories));
  // console.log(val)
}

// Display Category
function DisplayCategory(data) {
  const val = document.getElementById('btn-section')

  data.forEach((item) => {      
    const CreateBtn = document.createElement('button')
    CreateBtn.classList = 'btn'
    CreateBtn.innerText = item.category 
    val.appendChild(CreateBtn)
  });
}

categoryButton();
