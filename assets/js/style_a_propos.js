var myVar;

function myFunction() {
  myVar = setTimeout(showPage, 3000);
}

function showPage() {
  document.getElementById("loader").style.display = "none";
  document.getElementById("myDiv").style.display = "block";
}

//fonction scrip pour mon menu-burgeur et accordion

const hamburger = document.getElementById('hamburger-menu');
const menuList = document.querySelector('.menu-list');
const toggles = document.querySelectorAll('.accordion-toggle');


 // ouverture et fermeture du menu-burgeur

hamburger.addEventListener('click', (e) => {
  e.stopPropagation();
  hamburger.classList.toggle('open');
  menuList.classList.toggle('active');
  document.body.classList.toggle('overflow-hidden');
});



toggles.forEach(toggle => {
toggle.addEventListener('click', (e) => {
  e.stopPropagation(); // empêche les clics aux elemnets parents

  const icon = toggle.querySelector('.icon');
  const submenu = toggle.nextElementSibling;

  if (!submenu || !submenu.classList.contains('accordion-content')) return;

  // Toggle uniquement celui-ci
  submenu.classList.toggle('open');

  // Met à jour l'icône
  icon.textContent = submenu.classList.contains('open') ? '−' : '+';
});
});



// Fermer le menu si on clique ailleurs
document.addEventListener('click', (e) => {
  if (!document.getElementById('menu-container').contains(e.target)) {
    menuList.classList.remove('active');
    hamburger.classList.remove('open');
  }
  
});

 // Ferme le menu après un clic sur un lien
 const menuLinks = document.querySelectorAll('.menu-list a');
menuLinks.forEach(link => {
  link.addEventListener('click', () => {
    menuList.classList.remove('active');
    hamburger.classList.remove('open');
  });
});



//glissement de ma navbar au scrool vers le bas

// When the user scrolls down 20px from the top of the document, slide down the navbar
// When the user scrolls to the top of the page, slide up the navbar (50px out of the top view)
window.onscroll = function () {
  scrollFunction();
   scroolFunction2() ;
};

function scroolFunction2() {
   var btn= document.querySelector('.btn');
   if (document.documentElement.scrollTop >20) {
      btn.classList.add('btn-scrool')
   }else{
      btn.classList.remove('btn-scrool')
   }
       
var btn=document.querySelector('.btn-scrool');
btn.addEventListener("click", ()=>{
   window.scrollTo({
      top:0,
      left:0,
      behavior:"smooth"
   })
})
}

function scrollFunction() {
  const navbar = document.getElementById("navbar");
  const logo = document.getElementById("logo");

  if (document.documentElement.scrollTop > 10) {
    navbar.classList.add("navbar-scrolled");
    
  // Logo bleu
  logo.src = "../assets/images/Nexah_dark_logo_2023.png";
  } else {
    navbar.classList.remove("navbar-scrolled");
     logo.src="../assets/images/logo-white.png"
  }
}

// animation de mon text apres mon header
  const ratioText=.1;
  const optionsText={
    root:null,
    rootMargin: "0px",
    threshold: ratioText,
  };

  const handleTextIntersect=function(entries, observer){
    entries.forEach(function(entry){
        if (entry.intersectionRatio > ratioText) {
            entry.target.classList.add('text-animation-visible');
            observer.unobserve(entry.target);
        }
    });
  }

  var observerText= new IntersectionObserver(handleTextIntersect,optionsText);
  observerText.observe(document.querySelector('.text-animation'));

// animation de mon image a cote de mon text
 const ratioImage=.1;
  const optionsImage={
    root:null,
    rootMargin: "0px",
    threshold: ratioImage,
  };

  const handleImageIntersect=function(entries, observer){
    entries.forEach(function(entry){
        if (entry.intersectionRatio > ratioImage) {
            entry.target.classList.add('image-animation1-visible');
            observer.unobserve(entry.target);
        }
    });
  }

  var observerImage= new IntersectionObserver(handleImageIntersect,optionsImage);
  observerImage.observe(document.querySelector('.image-animation1'));

// animation de mon text apres mon header
  const ratioText2=.1;
  const optionsText2={
    root:null,
    rootMargin: "0px",
    threshold: ratioText,
  };

  const handleText2Intersect=function(entries, observer){
    entries.forEach(function(entry){
        if (entry.intersectionRatio > ratioText2) {
            entry.target.classList.add('text-animation2-visible');
            observer.unobserve(entry.target);
        }
    });
  }

  var observerText2= new IntersectionObserver(handleText2Intersect,optionsText2);
  observerText2.observe(document.querySelector('.text-animation2'));

    const ratioTextMobile=.1;
  const optionsTextMobile={
    root:null,
    rootMargin: "0px",
    threshold: ratioTextMobile,
  };

  const handleTextMobileIntersect=function(entries, observer){
    entries.forEach(function(entry){
        if (entry.intersectionRatio > ratioTextMobile) {
            entry.target.classList.add('text-animationMobile-visible');
            observer.unobserve(entry.target);
        }
    });
  }

  var observerTextMobile= new IntersectionObserver(handleTextMobileIntersect,optionsTextMobile);
  observerTextMobile.observe(document.querySelector('.text-animationMobile'));


  
// animation de ma 2eme image a cote de mon text
 const ratioImage2=.1;
  const optionsImage2={
    root:null,
    rootMargin: "0px",
    threshold: ratioImage2,
  };

  const handleImage2Intersect=function(entries, observer){
    entries.forEach(function(entry){
        if (entry.intersectionRatio > ratioImage2) {
            entry.target.classList.add('image-animation2-visible');
            observer.unobserve(entry.target);
        }
    });
  }

  var observerImage2= new IntersectionObserver(handleImage2Intersect,optionsImage2);
  observerImage2.observe(document.querySelector('.image-animation2'));


   const ratioImage2Mobile=.1;
  const optionsImage2Mobile={
    root:null,
    rootMargin: "0px",
    threshold: ratioImage2Mobile,
  };

  const handleImage2MobileIntersect=function(entries, observer){
    entries.forEach(function(entry){
        if (entry.intersectionRatio > ratioImage2Mobile) {
            entry.target.classList.add('image-animation2Mobile-visible');
            observer.unobserve(entry.target);
        }
    });
  }

  var observerImage2Mobile= new IntersectionObserver(handleImage2MobileIntersect,optionsImage2Mobile);
  observerImage2Mobile.observe(document.querySelector('.image-animation2Mobile'));




//faire fonctionner mes trois cards  avec l'api intercepter-observer

const ratio = 0.1;
const options = {
  root: null,
  rootMargin: "0px",
  threshold: ratio,
};

  const handleIntersect = function (entries, observer) {
  entries.forEach((entry) => {
    if (entry.intersectionRatio > ratio) {
      const target = entry.target;

      // Ajoute la bonne classe selon l'ID
      if (target.id === "card1") {
        target.classList.add("card1-visible");
      } else if (target.id === "card2") {
        target.classList.add("card2-visible");
      } else if (target.id === "card3") {
        target.classList.add("card3-visible");
      }

      // Stoppe l'observation de cet élément
      observer.unobserve(target);
    }
  });
};

const observer = new IntersectionObserver(handleIntersect, options);

// ⚠️ .observe() prend un seul élément à la fois — donc on boucle
["#card1", "#card2", "#card3"].forEach((selector) => {
  const element = document.querySelector(selector);
  if (element) {
    observer.observe(element);
  }
});