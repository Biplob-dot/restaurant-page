console.log("this is contact");

const buildContactPage = () => {
  const contactUsContainer = document.createElement("div");
  contactUsContainer.className = "contact-us-container";
  content.appendChild(contactUsContainer);

  buildForm(contactUsContainer);
  buildReservation(contactUsContainer);
};

const buildForm = (contactUsContainer) => {
    const contactDetailContainer = document.createElement("div");
    contactDetailContainer.className = "contact-detail-container";
    contactUsContainer.appendChild(contactDetailContainer);

    const contactDetailHeading = document.createElement("div");
    contactDetailHeading.className = "contact-detail-heading";
    contactDetailHeading.textContent = "Your details"
    contactDetailContainer.appendChild(contactDetailHeading);

    const contactDetailSubHeading = document.createElement("div");
    contactDetailSubHeading.className = "contact-detial-subheading";
    contactDetailSubHeading.textContent = "Let us know how to get back to you";
    contactDetailContainer.appendChild(contactDetailSubHeading);

    //form

    const formMain = document.createElement("form");
    formMain.className = "form-main";
    contactDetailContainer.appendChild(formMain);

    const formContainer = document.createElement("div");
    formContainer.className = "form-container";
    formMain.appendChild(formContainer);

    //Name

    const nameContainerForm = document.createElement("div");
    nameContainerForm.className = "title-container-form";
    nameContainerForm.classList.add("input-container-form");
    formContainer.appendChild(nameContainerForm);

    const inputLabelFormName = document.createElement("label");
    inputLabelFormName.textContent = "Name";
    inputLabelFormName.for = "title";
    inputLabelFormName.className = "input-label-form";
    nameContainerForm.appendChild(inputLabelFormName);

    const nameInput = document.createElement("input");
    nameInput.type = "text";
    nameInput.id = "title";
    nameInput.name = "title"; 
    nameInput.className = "input-field-form";
    nameInput.classList.add("input-field-text-form");
    nameContainerForm.appendChild(nameInput);

    //Email-address

    const emailContainerForm = document.createElement("div");
    emailContainerForm.className = "author-container-form";
    emailContainerForm.classList.add("input-container-form");
    formContainer.appendChild(emailContainerForm);

    const inputLabelFormEmail = document.createElement("label");
    inputLabelFormEmail.textContent = "Email-Address";
    inputLabelFormEmail.for = "author";
    inputLabelFormEmail.className = "input-label-form";
    emailContainerForm.appendChild(inputLabelFormEmail);

    const emailInput = document.createElement("input");
    emailInput.type = "text";
    emailInput.id = "author";
    emailInput.name = "author"; 
    emailInput.className = "input-field-form";
    emailInput.classList.add("input-field-text-form");
    emailContainerForm.appendChild(emailInput);

    // Subject

    const subjectContainerForm = document.createElement("div");
    subjectContainerForm.className = "rating-container-form";
    subjectContainerForm.classList.add("input-container-form");
    formContainer.appendChild(subjectContainerForm);

    const inputLabelFormSubject = document.createElement("label");
    inputLabelFormSubject.textContent = "Subject";
    inputLabelFormSubject.for = "rating";
    inputLabelFormSubject.className = "input-label-form";
    subjectContainerForm.appendChild(inputLabelFormSubject);

    const subjectInput = document.createElement("input");
    subjectInput.type = "text";
    subjectInput.id = "rating";
    subjectInput.name = "rating"; 
    subjectInput.className = "input-field-form";
    subjectInput.classList.add("input-field-text-form");
    subjectContainerForm.appendChild(subjectInput);

    // Comment

    const commentContainerForm = document.createElement("div");
    commentContainerForm.className = "image-container-form";
    commentContainerForm.classList.add("input-container-form");
    formContainer.appendChild(commentContainerForm);

    const inputLabelFormComment = document.createElement("label");
    inputLabelFormComment.textContent = "Comment";
    inputLabelFormComment.for = "image";
    inputLabelFormComment.className = "input-label-form";
    commentContainerForm.appendChild(inputLabelFormComment);

    const commentInput = document.createElement("input");
    commentInput.type = "text";
    commentInput.id = "image";
    commentInput.name = "image"; 
    commentInput.className = "image-field-form";
    commentInput.classList.add("input-field-form");
    commentContainerForm.appendChild(commentInput);

    //Submit button 

    const submitBtn = document.createElement("input");
    submitBtn.type = "submit";
    submitBtn.className = "submit-btn-form";
    submitBtn.value = "Submit";
    formMain.appendChild(submitBtn);
}

const buildReservation = (contactUsContainer) => {
    //Reservation-Section
    const reservationSectionContainer = document.createElement("div");
    reservationSectionContainer.className = "reservation-section-container";
    contactUsContainer.appendChild(reservationSectionContainer);

    const reservationHeader = document.createElement("div");
    reservationHeader.className = "reservation-header";
    reservationHeader.textContent = "Reserve a Table Now"
    reservationSectionContainer.appendChild(reservationHeader);

    const reservationBtn = document.createElement("button");
    reservationBtn.className = "reservation-btn";
    reservationBtn.textContent = "Make a Reservation"
    reservationSectionContainer.appendChild(reservationBtn);
}

const contactBtn = document.querySelector("#contact-btn");

contactBtn.addEventListener("click", () => {
    let headerText = document.querySelector(".header-text");
    headerText.textContent = "Contact Us";
    content.innerHTML = "";
    buildContactPage();
})
