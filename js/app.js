const $ = document;
let services = [
    {id : 1 , titel : 'فیشیال صورت' , about : 'پاکسازی، آرامش و جوانسازی' , image : './image/ficialFaceService.png' , tagId : 'facial'},
    {id : 2 , titel : 'گریم عروس' , about : 'میکاپ حرفه‌ای و ماندگار' , image : './image/gerimAros.png', tagId : 'bride'},
    {id : 3 , titel : 'اصلاح مو' , about : 'کوتاهی و خدمات حرفه‌ای' , image : './image/hiarecCut.png', tagId : 'haircut'},
    {id : 4 , titel : 'شینیون' , about : 'شینیون‌های شیک و خاص' , image : './image/shinion.png', tagId : 'updo'},
    {id : 5 , titel : 'ناخن کاری' , about : 'کالت، طراحی و زیبایی ناخن' , image : './image/nakhon.png', tagId : 'nail'},
    {id : 6 , titel : 'رنگ و فیشیال مو' , about : 'رنگ، فاندیشن و فیشیال مو' , image : './image/rang.png', tagId : 'color'}
]
let servicesGrid = $.querySelector('.services-grid')
services.forEach(service =>{
    servicesGrid.insertAdjacentHTML('beforeend' , `<a href = "facial.html?id=${service.id}" class="service-card" id="service-${service.tagId}">
            <div class="service-img">
                <div class="img-placeholder" style="height:200px;">
                  <img src="${service.image}" alt="fcialFace">  
                </div>
            </div>
            <div class="service-body">
                 <h3>${service.titel}</h3>
                 <p>${service.about}</p>
                 <span class="service-link">مشاهده بیشتر ←</span>
            </div>
        </a> `)
})
/////////////////////////////////////////////////////////////////////////Section Gallery
let sectionGallery = [
  {category: 'all' , image : ['./image/Gallery-bride.jpg' , './image/Gallery-updo.jpg' , './image/Gallery-haircut.jpg' , './image/Gallery-bride3.jpg' , './image/Gallery-nail.jpg' , './image/Gallery-facialface4.jpg' ,'./image/Gallery-hairstyle.jpg' , './image/Gallery-updo2.jpg']},
  {category : 'bride' , image :['./image/Gallery-bride.jpg', './image/Gallery-bride2.jpg' , './image/Gallery-bride3.jpg' , './image/Gallery-bride4.jpg']},
  {category: 'updo' , image :['./image/Gallery-updo.jpg', './image/Gallery-updo2.jpg' , './image/Gallery-updo3.jpg' , './image/Gallery-updo4.jpg']},
  {category: 'nail' , image :['./image/Gallery-nail.jpg', './image/Gallery-nail2.jpg' , './image/Gallery-nail3.jpg' , './image/Gallery-nail4.jpg']},
  {category : 'color' , image :['./image/Gallery-hairstyle.jpg', './image/Gallery-hairstyle2.jpg' , './image/Gallery-hairstyle3.jpg' , './image/Gallery-hairstyle4.png']}
]
let currentImages = [];
const DEFAULT_VISIBLE = 8;
let visibleCount = DEFAULT_VISIBLE;
let currentFilter = "all";
let galleryGride = $.querySelector('.gallery-grid')
let modal = document.querySelector(".modal")
let modalImg = document.querySelector(".modal-img")
let closeBtn = document.querySelector(".close")
galleryGride.addEventListener("click" , (e)=>{
  let item = e.target.closest(".gallery-item");
  if(!item) return;
  let image = item.querySelector("img");
  indexImg = currentImages.indexOf(image.getAttribute("src"));
  modalImg.src = image.src;
  modal.classList.add("active");  
})
closeBtn.addEventListener('click' , ()=>{
  modal.classList.remove("active")
})
modal.addEventListener('click' , (e)=>{  
  if(e.target === modal){
  modal.classList.remove("active")
}
})
let prevBtn = $.querySelector('.prev-btn')
let nextBtn = $.querySelector('.next-btn')
let filterBtns = $.querySelectorAll('.filter-btn')
let showMoreBtn = $.querySelector("#show-more");
let galleryMore = $.querySelector('.gallery-more')
function createGalleryGrid(img){
              galleryGride.insertAdjacentHTML("beforeend", `
                <div class="gallery-item" data-category="updo">
                  <div class="img-placeholder" style="height:100%;min-height:130px;">
                      <img src="${img}" alt="${img}">
                  </div>
                  <div class="gallery-overlay"><span>🔍</span></div>
                </div>
            `);
}
function renderGallery(filter) {
    galleryGride.innerHTML = "";
    if (filter === "all") {
      currentImages = sectionGallery.flatMap(item=>item.image);
        currentImages.slice(0 , visibleCount).forEach(img => {
          createGalleryGrid(img)         
        });
    } else {
      const service = sectionGallery.find(item => item.category === filter);
      currentImages = service.image
        currentImages.slice(0 , visibleCount).forEach(img => {
          createGalleryGrid(img)
        });
    }
    updateShowMoreButton()
}
function updateShowMoreButton(){
  if(currentImages.length <= DEFAULT_VISIBLE){
    galleryMore.style.display = "none"
  }else{
    galleryMore.style.display = "flex"
    if(visibleCount >= currentImages.length){
      showMoreBtn.textContent = 'بستن تصاویر'
    }else{
      showMoreBtn.textContent = 'مشاهد تصاویر بیشتر'
    }
  }
}
let indexImg = 0 ;
    function nextfunc(){
  indexImg ++;
  if(indexImg > currentImages.length - 1){
    indexImg = 0
  }
  modalImg.src = `${currentImages[indexImg]}`
}
    function prevfunc(){
  indexImg --;
  if(indexImg < 0){
    indexImg = currentImages.length - 1
  }
  modalImg.src = `${currentImages[indexImg]}`
}
filterBtns.forEach(btn =>{
  btn.addEventListener('click' , function() {
    filterBtns.forEach(item => {
     item.classList.remove('active');
    });
    btn.classList.add('active')
    const filter = this.dataset.filter;
    currentFilter = filter;
    visibleCount = DEFAULT_VISIBLE;
    renderGallery(filter)
    indexImg = 0;
  })
})
showMoreBtn.addEventListener('click' , function(){
  if(visibleCount >= currentImages.length){
    visibleCount = DEFAULT_VISIBLE;
  }else{
      visibleCount += 8;
  }
  renderGallery(currentFilter)
})
prevBtn.addEventListener('click' , prevfunc)
nextBtn.addEventListener('click' , nextfunc)
renderGallery("all");
//////////////////////////////////////////////////////////////////////////////////////////





