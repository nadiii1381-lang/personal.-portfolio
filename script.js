

//My Gallery
let drawings=[{Image:"images/art1.jpeg",title:""},
    {Image:"images/art2.jpeg",title:""},
    {Image:"images/art3.jpeg",title:""},
    {Image:"images/art4.jpeg",title:""},
    {Image:"images/art5.jpeg",title:""},
    {Image:"images/art6.jpeg",title:""},
    {Image:"images/art7.jpeg",title:""},
    {Image:"images/art8.jpeg",title:""},
    {Image:"images/art9.jpeg",title:""},
    {Image:"images/art10.jpeg",title:""},
    {Image:"images/art11.jpeg",title:""},
    {Image:"images/art12.jpeg",title:""},
    {Image:"images/art13.jpeg",title:""},
    {Image:"images/art14.jpeg",title:""},
    {Image:"images/art15.jpeg",title:""},
];
let currentIndex = 0;
let gallery=document.getElementById("gallery");
let nextBtn=document.getElementById("nextBtn");
let prevBtn=document.getElementById("prevBtn");
let slideNumber=document.getElementById("slideNumber");
function showDrawing(){
    if(!gallery)return;
    gallery.innerHTML=`<img src="${drawings[currentIndex].Image}"
    alt="${drawings[currentIndex].title}">
    <h3>${drawings[currentIndex].title}</h3>`;
    slideNumber.textContent=`${currentIndex+1}/${drawings.length}`;
}
if (gallery && nextBtn && prevBtn && slideNumber){
    nextBtn.addEventListener("click",function(){
        currentIndex ++;
        if(currentIndex >= drawings.length){
            currentIndex = 0;
        }
        showDrawing();
    });
    prevBtn.addEventListener("click",function()
{
    currentIndex --;
    if(currentIndex < 0){
        currentIndex = drawings.length -1;
    }
    showDrawing();
});
    showDrawing();
}

// blog reading time
let articles = document.querySelectorAll(".blog-article");
articles.forEach(function(article){
    let words = article.innerText.trim().split(/\s+/).length;
    let readingTime = Math.ceil(words / 150);
    let time = document.createElement("span");
    time.className = "reading-time";
    time.textContent = "زمان مطالعه: "+ readingTime + " دقیقه";
    article.insertBefore(time, article.querySelector("h2"));
});

// contact form
let contactForm = document.getElementById("contactForm");
if (contactForm){
    contactForm.addEventListener("submit",function(event){
        event.preventDefault();
        let fullName = document.getElementById("fullName").value.trim();
        let email = document.getElementById("email").value.trim();
        let subject = document.getElementById("subject").value.trim();
        let message = document.getElementById("message").value.trim();

        let formMessage = document.getElementById("formMessage");
        if (fullName ===""){
            formMessage.textContent ="لطفا نام کامل خود را وارد کنید.";
            formMessage.style.color = "#ff2d95";
        }else if(email === "" || !email.includes("@") || !email.includes(".")){
            formMessage.textContent = "لطفا یک آدرس ایمیل معتبر را وارد کنید.";
            formMessage.style.color="#ff2d95";
        }else if (subject === ""){
            formMessage.textContent = "لطفا موضوع پیام خود را وارد کنید.";
            formMessage.style.color ="#ff2d95";
        }else if (message === ""){
            formMessage.textContent = "لطفا پیام خود را وارد کنید.";
            formMessage.style.color ="#ff2d95";
        }else{
            formMessage.textContent="Thank you! Your message has been submitted successfully.";
            formMessage.style.color="#35d7ff";
            contactForm.reset();
        }
    });
}