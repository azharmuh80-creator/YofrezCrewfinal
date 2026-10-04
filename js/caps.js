/* =====================================
 CAPS JAVASCRIPT
===================================== */



const buttons =
document.querySelectorAll(".filter-btn");


const cards =
document.querySelectorAll(".cap-card");



buttons.forEach(btn=>{


btn.addEventListener("click",()=>{


buttons.forEach(b=>
b.classList.remove("active")
);


btn.classList.add("active");



let filter =
btn.dataset.filter;



cards.forEach(card=>{


if(
filter==="all" ||
card.classList.contains(filter)

){

card.style.display="block";


}else{


card.style.display="none";


}



});



});



});








/* =====================================
   DATA SPESIFIKASI PRODUK
   Setiap produk punya list poin-poin: Bahan, Detail, Ukuran, Perawatan.
   Ubah/tambah baris di sini kalau mau update info produk.
===================================== */


const specsYfcClassic = [

    { label:"Bahan", value:"Cotton Twill premium, adem dan tidak mudah kusut" },

    { label:"Detail", value:"Bordir logo timbul (3D embroidery) di bagian depan, tidak mudah pudar dan luntur" },

    { label:"Ukuran", value:"All Size — strap belakang adjustable metal buckle" },

    { label:"Perawatan", value:"Cuci tangan, jangan direndam terlalu lama, jemur di tempat teduh" },

];



const specsUrbanEdition = [

    { label:"Bahan", value:"Corduroy premium dengan mesh belakang breathable" },

    { label:"Detail", value:"Bordir logo timbul di bagian depan" },

    { label:"Ukuran", value:"All Size — strap belakang snapback adjustable" },

    { label:"Perawatan", value:"Cuci tangan, hindari mesin cuci agar tekstur corduroy tetap terjaga" },

];



const specsLimitedBlack = [

    { label:"Bahan", value:"Cotton Twill premium finishing doff, warna hitam solid" },

    { label:"Detail", value:"Bordir 3D di depan dan label detail di sisi topi" },

    { label:"Ukuran", value:"All Size — strap belakang adjustable metal buckle" },

    { label:"Perawatan", value:"Cuci tangan, jangan disikat kasar di area bordir" },

    { label:"Catatan", value:"Edisi terbatas, jumlah produksi terbatas setiap batch" },

];



const specsTeeOriginal = [

    { label:"Bahan", value:"250 GSM AUSTRALIAN COOL BREEZE, Premium, Breathable, Thick, Comfortable, Structured Fit, Perfect for Oversized Fit" },

    // { label:"Sablon", value:"Plastisol dengan detail tulisan gothic, halus dan tidak mudah retak" },

    // { label:"Fit", value:"Regular fit" },

    { label:"Ukuran", value:"S M L XL - oversized fit" },

    { label:"Perawatan", value:"Cuci bagian dalam terbalik, jangan disetrika langsung di atas sablon" },

];



const specsOversizeTee = [

    { label:"Bahan", value:"Cotton Combed 30s premium" },

    { label:"Sablon", value:"DTF full detail grafis, warna tajam dan tidak mudah luntur" },

    { label:"Fit", value:"Oversize khas streetwear" },

    { label:"Jahitan", value:"Chainstitch di bagian bawah dan lengan untuk daya tahan ekstra" },

    { label:"Ukuran", value:"M, L, XL, XXL" },

    { label:"Perawatan", value:"Cuci bagian dalam terbalik, jangan disetrika langsung di atas sablon" },

];



const specsGraphicTee = [

    { label:"Bahan", value:"Cotton Combed 24s, konstruksi kain rapat dan lembut di kulit" },

    { label:"Sablon", value:"Rubber timbul, tekstur terasa saat diraba dan warna solid tidak pecah-pecah" },

    { label:"Fit", value:"Regular fit" },

    { label:"Label", value:"Woven label di bagian bawah sebagai penanda keaslian produk" },

    { label:"Ukuran", value:"S, M, L, XL, XXL" },

    { label:"Perawatan", value:"Cuci bagian dalam terbalik, jangan disetrika langsung di atas sablon" },

];








/* =====================================
   MODAL DETAIL PRODUK + CAROUSEL
   (dibuka saat salah satu dari 3 foto produk
   di kartu diklik, atau saat tombol DETAIL diklik)
===================================== */


let modalIndex = 0;
let modalImages = [];



function openCaps(name,price,images,specs,startIndex){


document
.getElementById("capModal")
.style.display="flex";



document
.getElementById("capName")
.innerText=name;



document
.getElementById("capPrice")
.innerText=
"Rp "+
price.toLocaleString("id-ID");




/* render deskripsi dalam bentuk list poin-poin
   (Bahan, Detail/Sablon, Ukuran, Perawatan, dst) */


const descWrap =
document.getElementById("capDesc");


descWrap.innerHTML="";



(specs || []).forEach(spec=>{


const row =
document.createElement("div");


row.className="spec-row";



const label =
document.createElement("span");


label.className="spec-label";

label.innerText = spec.label;



const value =
document.createElement("span");


value.className="spec-value";

value.innerText = spec.value;



row.appendChild(label);

row.appendChild(value);


descWrap.appendChild(row);


});




document
.getElementById("capOrder")
.href=

"https://wa.me/628980349895?text="+

encodeURIComponent(

"Saya ingin order "+

name+

" harga Rp "+

price.toLocaleString("id-ID")

);




/* isi carousel modal dengan foto produk yang dipilih,
   dan mulai dari foto yang tadi diklik (startIndex) */


modalImages = images || [];

modalIndex = startIndex || 0;



const slidesWrap =
document.getElementById("capModalSlides");


const dotsWrap =
document.getElementById("capModalDots");



slidesWrap.innerHTML="";

dotsWrap.innerHTML="";



modalImages.forEach((src,i)=>{


const img =
document.createElement("img");


img.src = src;

img.alt = name + " - foto " + (i+1);


slidesWrap.appendChild(img);




const dot =
document.createElement("span");


dot.className =
"dot" + (i===modalIndex ? " active" : "");


dot.addEventListener("click",()=>{

goToModalSlide(i);

});


dotsWrap.appendChild(dot);


});



updateModalCarousel();


}




function goToModalSlide(i){


modalIndex =
(i + modalImages.length) % modalImages.length;


updateModalCarousel();


}




function updateModalCarousel(){


const slidesWrap =
document.getElementById("capModalSlides");


const dots =
document.querySelectorAll("#capModalDots .dot");



if(slidesWrap){

slidesWrap.style.transform =
"translateX(-" + (modalIndex*100) + "%)";

}



dots.forEach((d,i)=>{

d.classList.toggle(
"active",
i===modalIndex
);

});


}



/* tombol < dan > untuk geser manual di dalam modal */


document
.querySelector(".cap-modal-prev")
?.addEventListener("click",()=>{

goToModalSlide(modalIndex-1);

});




document
.querySelector(".cap-modal-next")
?.addEventListener("click",()=>{

goToModalSlide(modalIndex+1);

});








document
.querySelector(".close-cap")
.onclick=()=>{


document
.getElementById("capModal")
.style.display="none";


};




window.onclick=(e)=>{


if(
e.target==
document.getElementById("capModal")
){


document
.getElementById("capModal")
.style.display="none";


}


};
