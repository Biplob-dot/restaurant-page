console.log("This is Menu");

import food6 from "./asset/food6.jpg";
import food2 from "./asset/food2.jpg";
import food4 from "./asset/food4.jpg";

const buildSpecialMenu = () => {
    
    const menuMain = document.createElement("div");
    menuMain.className = "menu-main";
    content.appendChild(menuMain);
    
    //Menu left-side-description
    
    const menuDescription = document.createElement("div");
    menuDescription.className = "menu-description";
    menuMain.appendChild(menuDescription);
    
    const descriptionHeader = document.createElement("div");
    descriptionHeader.className = "description-header";
    descriptionHeader.textContent = "Specials Menu"
    menuDescription.appendChild(descriptionHeader);
    
    const itemContainer = document.createElement("div");
    itemContainer.className = "item-container";
    menuDescription.appendChild(itemContainer);
    
    class Food {
        constructor(name,price) {
            this.name = name;
            this.price = price;
        }
    }
    
    const foodList = [];
    
    foodList[0] = new Food("The Kusu Special", "$19.99");
    foodList[1] = new Food("French Toast", "$9.99");
    foodList[2] = new Food("Asian Pear Salad", "$6.99");
    foodList[3] = new Food("Roasted Acorn Squash", "$5.99");
    foodList[4] = new Food("Garlic Bread", "$8.99");
    foodList[5] = new Food("Classic Club Sandwich", "$7.99");
    foodList[6] = new Food("Mushroom Risotto", "$12.99");
    foodList[7] = new Food("Eggplant Parmesan", "$14.99");
    foodList[8] = new Food("Veg Wellington", "$12.99");
    foodList[9] = new Food("Caesar Salad", "$13.99");
    
    
    for(let i = 0; i < 10 ; i++){
        let itemName = document.createElement("div");
        itemName.className = "item-name";
        itemName.textContent = foodList[i].name;
        itemContainer.appendChild(itemName)
    
        let itemPrice = document.createElement("div");
        itemPrice.className = "item-price";
        itemPrice.textContent = foodList[i].price;
        itemContainer.appendChild(itemPrice);
    }
    
    //Menu Right Side Image
    
    const menuImageContainer = document.createElement("div");
    menuImageContainer.className = "menu-image-container";
    menuMain.appendChild(menuImageContainer);
    
    const foodImageUpContainer = document.createElement("div");
    foodImageUpContainer.className = "food-image-up-container";
    menuImageContainer.appendChild(foodImageUpContainer);
    
    const foodImage1 = document.createElement("img");
    foodImage1.className = "food-image-up";
    foodImage1.src = food6;
    foodImageUpContainer.appendChild(foodImage1);
    
    const foodImageDownContainer = document.createElement("div");
    foodImageDownContainer.className = "food-image-down-container";
    menuImageContainer.appendChild(foodImageDownContainer);
    
    const foodImage2 = document.createElement("img");
    foodImage2.className = "food-image-down";
    foodImage2.src = food2;
    foodImageDownContainer.appendChild(foodImage2);
    
    const foodImage3 = document.createElement("img");
    foodImage3.className = "food-image-down";
    foodImage3.src = food4;
    foodImageDownContainer.appendChild(foodImage3);
}

const menuBtn = document.querySelector("#menu-btn");

menuBtn.addEventListener("click", () => {
    let headerText = document.querySelector(".header-text");
    headerText.textContent = "Menu";
    content.innerHTML = "";
    buildSpecialMenu();
})
