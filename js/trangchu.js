let cards = [
    {name: "Môi trường", image: "img/moitruong.jpg", soTu: 20},
    {name: "Thiên Nhiên", image: "img/thiennhien.jpg", soTu: 20},
    {name: "Sinh Học", image: "img/sinhhoc.jpg", soTu: 20},
    {name: "Máy Tính", image: "img/maytinh.jpg", soTu: 20}
]

let LoadCard = document.getElementById("DanhSoBoTu")
//let btnEditCard = document.getElementById("btn_editProduct")

// console.log(txtDeletePtoduct)
loadcards();

function loadcards(){
    LoadCard.innerHTML = ``
    for(let i = 0; i < cards.length; i++){
        console.log(cards[i].name)
    
        LoadCard.innerHTML += `
                <div class="card card-custom" style="width: 16rem;">
                    <img src="${cards[i].image}" alt="${cards[i].name}" class="card-img-top" style="height: 130px; object-fit: cover; background-color: #8DA432;">
                    <div class="card-body">
                        <h4 class="card-title fw-bold">${cards[i].name}</h4>
                        <p class="card-text">${cards[i].soTu} từ</p>
                        <a href="flashcard.html" class="btn btn-sm btn-custom">Học ngay</a>
                    </div>
                </div>

        `;
    }

   
}

    

// Sự kiến nhấn nút để sửa 
// btnEditCard.addEventListener('click', function editCardById(){
//     let id = document.getElementById("productId").value
//     console.log(id)

//     console.log(products[id-1])
    
//     products[id-1].name = "Product 1"   // Nội dung được sửa
//     console.log(products[id-1])

//     loadProducts()

