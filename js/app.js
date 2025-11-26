fetch("components/nav/nav.html")
    .then(res => res.text())
    .then(data => {
        document.getElementById("nav").innerHTML = data;
    })

showHome();

function showCart() {
    fetch("components/cart/cart.html")
        .then(res => res.text())
        .then(data => {
            document.getElementById("root").innerHTML = data;
        })

}

function showHome(){
    fetch("components/shop/shop.html")
    .then(res => res.text())
    .then(data => {
        document.getElementById("root").innerHTML = data;
    })
}

function showClothes(){
    fetch("components/placeOrder/place_order.html")
    .then(res => res.text())
    .then(data=>{
        document.getElementById("root").innerHTML = data;
    })
}

function showLogin(){
    fetch("components/login/login.html")
    .then(res => res.text())
    .then(data=>{
        document.getElementById("root").innerHTML = data;
    })
}

function showContactUs(){
    fetch("components/contactUs/contact_us.html")
    .then(res => res.text())
    .then(data=>{
        document.getElementById("root").innerHTML = data;
    })
}