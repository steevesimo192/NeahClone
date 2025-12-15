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
  logo.src = "./assets/images/Nexah_dark_logo_2023.png";
  } else {
    navbar.classList.remove("navbar-scrolled");
     logo.src="./assets/images/logo-white.png"
  }
}




//faire fonctionner mes trois cards 

// const ratio=.1;
// const options = {
//   root: null,
//   rootMargin: "0px",
//   threshold: ratio,
// };

// const handleIntersect=function (entries, observer) {
//   entries.forEach((entry)); {
//     if(entry.intersectionRatio > ratio){
//       entry.target.getElementById.add('card1-visible','card2-visible','card3-visible')
//       observer.unobserver(entry.target)
//     }
//   }
  
// }

// const observer = new IntersectionObserver(handleIntersect, options);
// observer.observe(document.querySelectorAll('#card1','#card2','#card3'))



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


// animation avec l'api intercep observer de mon paragraphe

const ratioDiv = .1;
const optionsDiv = {
    root: null,
    rootMargin: "0px",
    threshold: ratioDiv,
  };
  
const handleDivIntersect = function (entries, observer){
    entries.forEach(function(entry){
        if (entry.intersectionRatio > ratioDiv) {
            entry.target.classList.add('paragraphe-animation-visible');
            observer.unobserve(entry.target);
        }
    });
   
}

  var observerDiv = new IntersectionObserver(handleDivIntersect, options);
  observerDiv.observe(document.querySelector('.paragraphe-animation'))


 //animation de mes 4 paragraphes avec l'api  intercepter-observer
const ratioDiv2 = 0.1;
const optionsDiv2 = {
  root: null,
  rootMargin: "0px",
  threshold: ratioDiv2,
};

const handleDiv2Intersect = function (entries, observerDiv2) {
  entries.forEach((entry) => {
    if (entry.intersectionRatio > ratioDiv2) {
      const target = entry.target;

      // Ajoute la bonne classe selon l'ID
      if (target.classList.contains ('li1-animation')) {
        target.classList.add("li1-animation-visible");
      } else if (target.classList.contains('li2-animation')) {
        target.classList.add("li2-animation-visible");
      } else if (target.classList.contains('li3-animation')) {
        target.classList.add("li3-animation-visible")
      }else if(target.classList.contains('li4-animation')){
        target.classList.add("li4-animation-visible")
      }

      // Stoppe l'observation de cet élément
      observerDiv2.unobserve(target);
    }
  });
};

const observerDiv2 = new IntersectionObserver(handleDiv2Intersect, optionsDiv2);

// ⚠️ .observe() prend un seul élément à la fois — donc on boucle
[".li1-animation", ".li2-animation", ".li3-animation",".li4-animation"].forEach((selector) => {
  const element = document.querySelector(selector);
  if (element) {
    observerDiv2.observe(element);
  }
});


//animation de deux bouttons avec l'api intercepter-observer

const ratioDiv3 = .1;
const optionsDiv3 = {
    root: null,
    rootMargin: "0px",
    threshold: ratioDiv3,
  };
  
const handleDiv3Intersect = function (entries, observer){
    entries.forEach(function(entry){
        if (entry.intersectionRatio > ratioDiv3) {
            entry.target.classList.add('boutom-animation-visible');
            observer.unobserve(entry.target);
        }
    });
   
}

  var observerDiv3 = new IntersectionObserver(handleDiv3Intersect, optionsDiv3);
  observerDiv3.observe(document.querySelector('.boutom-animation'))


 //ma fonction counter pour mes numero


 $(document).ready(function(){
   $('.num').counterUp({
     delay: 10,
     time: 1200
   });
 });


//  $(window).on('load', function () {
//   $('.num').counterUp({
//     delay: 10,
//     time: 1200
//   });
// });


// animation de mon deuxieme paragraphe avec l'api intercepter-observer

const ratioDiv4 = .1;
const optionsDiv4 = {
    root: null,
    rootMargin: "0px",
    threshold: ratioDiv4,
  };
  
const handleDivIntersect4 = function (entries, observer){
    entries.forEach(function(entry){
        if (entry.intersectionRatio > ratioDiv) {
            entry.target.classList.add('paragraphe-animation-visible2');
            observer.unobserve(entry.target);
        }
    });
   
}

  var observerDiv4 = new IntersectionObserver(handleDivIntersect4, options);
  observerDiv4.observe(document.querySelector('.paragraphe-animation2'));


  const ratioDiv5 = .1;
const optionsDiv5 = {
    root: null,
    rootMargin: "0px",
    threshold: ratioDiv3,
  };
  
const handleDiv5Intersect = function (entries, observer){
    entries.forEach(function(entry){
        if (entry.intersectionRatio > ratioDiv5) {
            entry.target.classList.add('group-animation-visible');
            observer.unobserve(entry.target);
        }
    });
   
}

  var observerDiv5 = new IntersectionObserver(handleDiv5Intersect, optionsDiv5);
  observerDiv5.observe(document.querySelector('.group-animation'));


  //animation de mes 02 iframes iframes


const ratioDiv6 = 0.1;
const optionsDiv6 = {
  root: null,
  rootMargin: "0px",
  threshold: ratioDiv6,
};

const handleDiv6Intersect = function (entries, observerDiv6) {
  entries.forEach((entry) => {
    if (entry.intersectionRatio > ratioDiv6) {
      const target = entry.target;

      // Ajoute la bonne classe selon l'ID
      if (target.classList.contains ('iframe1')) {
        target.classList.add("iframe1-visible");
      } else if (target.classList.contains('iframe2')) {
        target.classList.add("iframe2-visible");
      } 

      // Stoppe l'observation de cet élément
      observerDiv6.unobserve(target);
    }
  });
};

const observerDiv6 = new IntersectionObserver(handleDiv6Intersect, optionsDiv6);

// ⚠️ .observe() prend un seul élément à la fois — donc on boucle
[".iframe1", ".iframe2"].forEach((selector) => {
  const element = document.querySelector(selector);
  if (element) {
    observerDiv6.observe(element);
  }
});


// animation de mon deuxieme paragraphe avec l'api intercepter-observer ou il y'a mes deux iframes

const ratioDiv7 = .1;
const optionsDiv7 = {
    root: null,
    rootMargin: "0px",
    threshold: ratioDiv4,
  };
  
const handleDivIntersect7 = function (entries, observer){
    entries.forEach(function(entry){
        if (entry.intersectionRatio > ratioDiv7) {
            entry.target.classList.add('paragraphe-animation-visible3');
            observer.unobserve(entry.target);
        }
    });
   
}

  var observerDiv7 = new IntersectionObserver(handleDivIntersect7, options);
  observerDiv7.observe(document.querySelector('.paragraphe-animation3'));


  //animation de mon carrousel et de mon image avant le footer
  const ratioFooterCaroussel=.1;
  const optionsFooterCaroussel={
    root: null,
    rootMargin: "0px",
    threshold: ratioFooterCaroussel,
  };

  const handleratioFooterCarousselIntersect=function(entries, observer){
     entries.forEach(function(entry){
        if (entry.intersectionRatio > ratioFooterCaroussel ) {
            entry.target.classList.add('test-visible');
            observer.unobserve(entry.target);
        }
    });
  }

  var observerhandleratioFooterCarousselIntersect = new IntersectionObserver(handleratioFooterCarousselIntersect, options);
  observerhandleratioFooterCarousselIntersect.observe(document.querySelector('.test'));

  // loader
    
var myVar;

function myFunction() {
  myVar = setTimeout(showPage, 3000);
}

function showPage() {
  document.getElementById("loader").style.display = "none";
  document.getElementById("myDiv").style.display = "block";
}


// scrool up bouton js

