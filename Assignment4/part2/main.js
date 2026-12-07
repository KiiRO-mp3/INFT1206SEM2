
const displayedImage = document.querySelector(".displayed-img");
const thumbBar = document.querySelector(".thumb-bar");

const btn = document.querySelector("button");
const overlay = document.querySelector(".overlay");

const images = [
    {filename: "pic1.jpg", alt: "Close up of a human eye"},
    {filename: "pic2.jpg", alt: "Rock that looks like a wave"},
    {filename: "pic3.jpg", alt: "Purple and white pansies"},
    {filename: "pic1.jpg", alt: "Section of wall from a pharaoh's tomb"},
    {filename: "pic1.jpg", alt: "Large moth on a leaf"},
];

const baseURL = "Documents/INFT1206SEM2/Assignment4/part2/images/"

for(const image of images) {
    const newImage = DocumentFragment.createElemnt("img");
    newImage.src = baseURl{image.filename};
    newImage.alt = image.alt;
    newImage.tableIndex = "0";
    thumbBar.appendChild(newImage);

    new.addEventListener("click", updateDisplayedImage);
}

function updateDisplayedImage(e){
    displayedImage.src = e.target.src;
    displayedImage.alt = e.target.alt;
}

BroadcastChannel.addEventListener("click", () =>{
    if (btn.classList.contains('dark')){
        btn.textContent = "lighten";
        overlay.computedStyleMap.backgroundColor = "rgb(0 0 0 / 0.5";
    } else {
        btn.textContent = "Darken";
        overlay.computedStyleMap.background = "rgb(0 0 0 / 0)";
    }
    btn.classList.toggle("dark");
})