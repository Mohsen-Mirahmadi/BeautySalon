let $ = document;
let services = [
    {id : 1 , titel : 'فیشیال صورت' , about : 'سالن زیبایی ماهرخ با بهره‌گیری از متخصص‌ترین کادر درمان و به‌روزترین تکنولوژی‌های روز دنیا، آماده ارائه خدمات فیشیال حرفه‌ای به شماست.' , point : ['پاکسازی عمقی پوست' , 'آبرسانی و تغذیه پوست' , 'جوانسازی و روشن سازی' , 'مشاور متخصص پوست'],image:'./image/Service-facialface.png'},
    {id : 2 , titel : 'گریم عروس' , about : 'با خدمات تخصصی گریم و میکاپ عروس، زیبایی طبیعی چهره شما را با استفاده از جدیدترین متدهای آرایشی و محصولات حرفه‌ای برجسته می‌کنیم. ماندگاری بالا، اجرای دقیق و هماهنگی کامل با استایل و سلیقه شما، ظاهری درخشان و ماندگار برای خاص‌ترین روز زندگی‌تان به ارمغان می‌آورد.' , point : ['مشاوره قبل مراسم' , 'تست گریم' , 'میکاپ ماندگار' , 'استفاده از بهترین برند ها'], image:'./image/Service-bride.png'},
    {id : 3 , titel : 'اصلاح مو' , about : "اصلاح مو تنها کوتاه کردن مو نیست؛ بلکه هنری برای خلق استایلی متناسب با چهره و شخصیت شماست. با بهره‌گیری از جدیدترین تکنیک‌های روز و اجرای حرفه‌ای، ظاهری شیک، طبیعی و جذاب را برای شما خلق می‌کنیم تا با اعتمادبه‌نفس بیشتری بدرخشید." , point : ['کوتاهی تخصصی و مدرن' , 'فرم‌دهی متناسب با چهره' , 'مشاوره انتخاب مدل مو' , 'مناسب با فرم صورت'],image:'./image/Service-haircut.png'},
    {id : 4 , titel : 'شینیون' , about : "با خدمات تخصصی شینیون، زیبایی و ظرافت موهای شما را برای مراسم، مهمانی و مناسبت‌های خاص دوچندان می‌کنیم. با استفاده از جدیدترین مدل‌های روز و تکنیک‌های حرفه‌ای، شینیونی ماندگار و متناسب با فرم چهره و استایل شما اجرا خواهد شد." , point : ['شینیون کلاسیک' , 'شینیون باز' , 'شینیون اروپایی' , 'ماندگاری بالا'] , image:'./image/Service-updo.png'},
    {id : 5 , titel : 'ناخن کاری' , about : "با خدمات تخصصی مانیکور و طراحی ناخن، زیبایی دستان شما را دوچندان می‌کنیم. استفاده از متریال باکیفیت، طراحی‌های مدرن و اجرای دقیق، ناخن‌هایی زیبا، مقاوم و متناسب با سلیقه شما به ارمغان می‌آورد.", point : ['مانیکور تخصصی' , ' کاشت و ترمیم ناخن  ' , 'طراحی و دیزاین مدرن' , 'استفاده از متریال باکیفیت'], image:'./image/Service-nail.png'},
    {id : 6 , titel : 'رنگ و فیشیال مو' , about : "با خدمات تخصصی رنگ و فیشیال مو، زیبایی و سلامت موهای خود را هم‌زمان تجربه کنید. استفاده از رنگ‌های باکیفیت، تکنیک‌های مدرن رنگ‌آمیزی و درمان‌های تخصصی، درخشندگی، لطافت و شادابی را به موهای شما بازمی‌گرداند و ظاهری جذاب و ماندگار برایتان خلق می‌کند." , point : ['رنگ و لایت تخصصی' , 'بالیاژ و آمبره' , 'فیشیال و احیای مو' , 'استفاده از رنگ‌های بدون آمونیاک'] , image:'./image/Service-hairstyle.png'},
]
let facialHeroInner = $.querySelector('.facial-hero-inner')
let locationSearch = location.search
let urlServiceId = new URLSearchParams(locationSearch)
let findUrl = urlServiceId.get('id')
let findService = services.find(service=>{
    return service.id == findUrl
})
console.log(findService);

facialHeroInner.insertAdjacentHTML('beforeend' , `
    <div class="facial-info">
        <span class="badge-top">خدمات ما</span>
         <h1>${findService.titel}</h1>
        <p class="intro-text">
        ${findService.about}
        </p>
        <ul class="features-list">
          <li>
            <span class="feature-icon">✔</span>
              ${findService.point[0]}
          </li>
          <li>
            <span class="feature-icon">✔</span>
            ${findService.point[1]}
          </li>
          <li>
            <span class="feature-icon">✔</span>
            ${findService.point[2]}
          </li>
          <li>
            <span class="feature-icon">✔</span>
           ${findService.point[3]}
          </li>
        </ul>
            <a href="index.html#cta" class="btn btn-primary">رزرو نوبت</a>
        </div>
        <div class="facial-hero-img">
        <div class="img-placeholder hero-ph">
          <img src="${findService.image}" alt="${findService.titel}">
        </div>
      </div>
    `)
    let btnPrimary = $.querySelector('.btn.btn-primary')
    btnPrimary.addEventListener('click' , ()=>{
      console.log('ok');
      
    })
    ///////////////////////////////////////////////////////Gallery
    let galleryServices = [
      {id : 1 , title: 'Facialface' ,image :['./image/Gallery-facialface.png', './image/Gallery-facialface2.jpg' , './image/Gallery-facialface3.jpg' , './image/Gallery-facialface4.jpg']},
      {id : 2 , title: 'Bride' , image :['./image/Gallery-bride.jpg', './image/Gallery-bride2.jpg' , './image/Gallery-bride3.jpg' , './image/Gallery-bride4.jpg']},
      {id : 3 ,title: 'Haircut' , image :['./image/Gallery-haircut.jpg', './image/Gallery-haircut2.jpg' , './image/Gallery-haircut3.jpg' , './image/Gallery-haircut4.jpg']},
      {id : 4 ,title: 'updo' , image :['./image/Gallery-updo.jpg', './image/Gallery-updo2.jpg' , './image/Gallery-updo3.jpg' , './image/Gallery-updo4.jpg']},
      {id : 5 ,title: 'nail' , image :['./image/Gallery-nail.jpg', './image/Gallery-nail2.jpg' , './image/Gallery-nail3.jpg' , './image/Gallery-nail4.jpg']},
      {id : 6 ,title: 'hairstyle' , image :['./image/Gallery-hairstyle.jpg', './image/Gallery-hairstyle2.jpg' , './image/Gallery-hairstyle3.jpg' , './image/Gallery-hairstyle4.png']}
    ]

    let galleryStrip = $.querySelector('.gallery-strip')
    let service = galleryServices.find(item => item.id === findService.id);
      if(service){
        galleryStrip.innerHTML = ''
        service.image.forEach(img=>{
          galleryStrip.insertAdjacentHTML('beforeend' , `
            <div class="gallery-thumb">
              <div class="img-placeholder thumb-ph">
                <img src="${img}" alt="${service.title}">
              </div>
            </div>
          `)
          
        })
      }
    let modal = document.querySelector(".modal")
    let modalImg = document.querySelector(".modal-img")
    let closeBtn = document.querySelector(".close")
    let prevBtn = $.querySelector('.prev-btn')
    let nextBtn = $.querySelector('.next-btn')
    galleryStrip.addEventListener('click' , (e) =>{
      let item = e.target.closest('.gallery-thumb')
      if(!item)return;
      let image = item.querySelector("img");
      indexImg = service.image.indexOf(image.getAttribute("src"));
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
    let indexImg = 0 ;
    function nextfunc(){
      indexImg ++;
      if(indexImg > service.image.length - 1){
        indexImg = 0
      }
      modalImg.src = `${service.image[indexImg]}`
    }
    function prevfunc(){
      indexImg --;
      if(indexImg < 0){
        indexImg = service.image.length - 1
      }
      modalImg.src = `${service.image[indexImg]}`
    }
    nextBtn.addEventListener('click' , ()=>{
      nextfunc()
    })
    prevBtn.addEventListener('click' , ()=>{
      prevfunc()
    })
    
      

    


