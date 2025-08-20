const uploadIcon = document.querySelector(".js-upload-icon-container");
const uploadDropdown = document.querySelector(".upload-icon-dropdown");

//On click of upload icon
uploadIcon.addEventListener('click', (e) => {
    e.stopPropagation();
    uploadDropdown.classList.toggle('hidden');
});

//On clicking outside of upload Icon
document.addEventListener('click', (e) =>{
    if(!uploadDropdown.contains(e.target) && !uploadIcon.contains(e.target)){
        uploadDropdown.classList.add('hidden');
    }
});