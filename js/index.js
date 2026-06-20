const productsDiv = document.getElementById("products")
const singleProduct = document.getElementById("singleProduct")

async function getProducts(){
  try{
    const res = await fetch("https://dummyjson.com/products")
    const data = await res.json()

    renderProducts(data.products)

  } catch (error){
    console.error("Mahsulotlarni yuklashda xatolik", error);
    productsDiv.innerHTML = "<p>Malumotlarni yuklashda xatolik yuz berdi</p>"
  }
}

function renderProducts(products){
  productsDiv.innerHTML = ""

  products.forEach(product => {
    const productCard = document.createElement("div")

    productCard.style.border = "1px solid #ccc"
    productCard.style.padding = "10px"
    productCard.style.cursor = "pointer"
    productCard.style.borderRadius = "8px"

    productCard.innerHTML = `<img src="${product.thumbnail}" alt="${product.title}"
    style="width:100%; height:150px; object-fit: cover">
    <h3>${product.title}</h3>
    <p><strong>Narxi:</strong> $${product.price}</p>`

    productCard.addEventListener("click", () => {
      getOne(product.id)
    })

    productsDiv.appendChild(productCard)
  })  
}

async function getOne(id){
  try{
    const res = await fetch(`https://dummyjson.com/products/${id}`)
    const product = await res.json()

    productsDiv.style.display = "none"
    singleProduct.classList.remove("hidden")

    singleProduct.innerHTML = `
    <button class="backBtn">Qaytish</button>
    <br>
    <img src="${product.thumbnail}" alt="${product.title}" style="max-width: 300px">
    <h2>${product.title}</h2>
    <br>
    <h3>${product.price}</h3>
    <br>
    <p><strong>Category:</strong> ${product.category}</p>
    <br>
    <p>${product.description}</p>`;

    singleProduct.querySelector(".backBtn").addEventListener("click", () => {
      singleProduct.classList.add("hidden")
      productsDiv.style.display = "grid"
    })
  } catch (error){
    console.error("Mahsulot malumotine yuklashda xatolik", error)
  }
}
getProducts()