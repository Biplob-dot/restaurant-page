console.log("This is home.js")

import tableImage from "./asset/tables.jpeg";
import interiorImage from "./asset/interior.jpeg";

//About Us

const buildAboutUs = () => {
const aboutUsContainer = document.createElement("div");

const aboutUsDescriptionContainer = document.createElement("div");

const aboutUsHeading = document.createElement("div");
const aboutUsContent = document.createElement("div");
const para1 = document.createElement("p");
const para2 = document.createElement("p");
const para3 = document.createElement("p");

const aboutUsImageContainer = document.createElement("div");
const imageContent = document.createElement("div");
const image1 = document.createElement("img");


aboutUsContainer.className = "about-us-container";

aboutUsDescriptionContainer.className = "about-us-description-container";

aboutUsHeading.className = "about-us-heading";
aboutUsContent.className = "about-us-content";

aboutUsImageContainer.className = "about-us-image-container";
imageContent.className = "image-content";
image1.className = "images";


content.appendChild(aboutUsContainer);
aboutUsContainer.appendChild(aboutUsDescriptionContainer);

aboutUsHeading.textContent = "About Us";
aboutUsDescriptionContainer.appendChild(aboutUsHeading);

aboutUsDescriptionContainer.appendChild(aboutUsContent);

para1.textContent = "Lorem ipsum dolor sit amet consectetur adipisicing elit. Possimus quos minus dolor corporis quaerat nostrum aspernaturautem, obcaecati nesciunt veritatis, eaque dolorem nam velitnulla cum consectetur dicta, optio incidunt. Lorem, ipsum dolorsit amet consectetur adipisicing elit. Quisquam culpa recusandae provident incidunt harum necessitatibus!";
aboutUsContent.appendChild(para1);

para2.textContent = "\u00A0";
aboutUsContent.appendChild(para2);

para3.textContent = "consectetur adipisicing elit. Optio to imus quos minus dolor corporis quaerat nostrum aspernaturautem, obcaecati nesciunt veritatis, eaque dolorem nam velitnulla cum consectetur dicta, optio incidunt. Lorem, ipsum dolorsit amet consectetur adipisicing elit. Quisquam culpa recusandae provident incidunt harum necessitatibus!";
aboutUsContent.appendChild(para3);

aboutUsContainer.appendChild(aboutUsImageContainer);
aboutUsImageContainer.appendChild(imageContent);
imageContent.appendChild(image1);
image1.src = tableImage;
}

//Our Story

const buildOurStory = () => {
    const ourStoryContainer = document.createElement("div");
    ourStoryContainer.className = "our-story-container";
    content.appendChild(ourStoryContainer);
    
    const ourStoryImageContainer = document.createElement("div");
    ourStoryImageContainer.className = "about-us-image-container";
    ourStoryContainer.appendChild(ourStoryImageContainer);
    
    const ourStoryImageContent = document.createElement("div");
    ourStoryImageContent.className = "image-content";
    ourStoryImageContainer.appendChild(ourStoryImageContent);
    
    const image2 = document.createElement("img");
    image2.className = "images";
    image2.src = interiorImage;
    ourStoryImageContent.appendChild(image2);
    
    const ourStoryDescriptionContainer = document.createElement("div");
    ourStoryDescriptionContainer.className = "about-us-description-container";
    ourStoryContainer.appendChild(ourStoryDescriptionContainer);
    
    const ourStoryHeading = document.createElement("div");
    ourStoryHeading.className = "about-us-heading";
    ourStoryHeading.textContent = "Our Story"
    ourStoryDescriptionContainer.appendChild(ourStoryHeading);
    
    const ourStoryContent = document.createElement("div");
    ourStoryContent.className = "about-us-content";
    ourStoryDescriptionContainer.appendChild(ourStoryContent);
    
    const storyPara1 = document.createElement("p");
    storyPara1.innerText = "Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio totam quam necessitatibus amet dolores placeat. dolor sit amet consectetur, adipisicing elit. Incidunt, nulla laboriosam. Officia enim autem quam odit doloremque modi corporis perferendis id inventore vel, similique cum deserunt! Eligendi voluptas totam nobis."
    ourStoryContent.appendChild(storyPara1);
    
    const storyPara2 = document.createElement("p");
    storyPara2.innerText = "\u00A0";
    ourStoryContent.appendChild(storyPara2);
    
    const storyPara3 = document.createElement("p");
    storyPara3.innerText = "Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio totam quam necessitatibus amet dolores placeat. dolor sit amet consectetur, adipisicing elit. Incidunt, nulla laboriosam. Officia enim autem quam odit doloremque modi corporis perferendis id inventore vel, similique cum deserunt! Eligendi voluptas totam nobis."
    ourStoryContent.appendChild(storyPara3);
}


buildAboutUs();
buildOurStory();

const homeBtn = document.querySelector("#home-btn");

homeBtn.addEventListener("click", () => {
    let headerText = document.querySelector(".header-text");
    headerText.textContent = "Home";
    content.innerHTML = "";
    buildAboutUs();
    buildOurStory();
})




