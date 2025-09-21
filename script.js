document.addEventListener('DOMContentLoaded', function() {
    // Dynamically set the current year in the footer
    const currentYearSpan = document.getElementById('currentYear');
    if (currentYearSpan) {
        currentYearSpan.textContent = new Date().getFullYear();
    }

    // Add active class to nav-link on scroll based on section in viewport (optional but good for landing pages)
    // This is a more advanced feature and requires knowing your section IDs.
    // For a simple homepage, the 'active' class on 'Anasayfa' is usually sufficient.
    // However, if you add more sections, you might want to uncomment and adapt this.

    // const sections = document.querySelectorAll('section');
    // const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

    // function activateNavLink() {
    //     let current = '';
    //     sections.forEach(section => {
    //         const sectionTop = section.offsetTop;
    //         const sectionHeight = section.clientHeight;
    //         if (pageYOffset >= sectionTop - sectionHeight / 3) {
    //             current = section.getAttribute('id');
    //         }
    //     });

    //     navLinks.forEach(link => {
    //         link.classList.remove('active');
    //         if (link.getAttribute('href').includes(current)) {
    //             link.classList.add('active');
    //         }
    //     });
    // }

    // window.addEventListener('scroll', activateNavLink);
    // activateNavLink(); // Call on load to set initial active link

    // Optional: Smooth scroll for hero button
   const heroBtn = document.querySelector('.hero-btn');
if (heroBtn) {
    heroBtn.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({ behavior: 'smooth' });
        }
    });
}
  
});

        // Menü açma/kapama fonksiyonu
        function toggleMenu(menuId) {
            const menu = document.getElementById(`${menuId}-menu`);
            const chevron = document.querySelector(`#${menuId}-menu`).previousElementSibling.querySelector('.fa-chevron-down, .fa-chevron-up');
            
            // Tüm menüleri kapat
            document.querySelectorAll('.submenu').forEach(sub => {
                if (sub.id !== `${menuId}-menu`) {
                    sub.classList.remove('active');
                    const otherChevron = sub.previousElementSibling.querySelector('.fa-chevron-down, .fa-chevron-up');
                    if (otherChevron && otherChevron.classList.contains('fa-chevron-up')) {
                        otherChevron.classList.replace('fa-chevron-up', 'fa-chevron-down');
                    }
                }
            });

            menu.classList.toggle('active');
            if (chevron.classList.contains('fa-chevron-down')) {
                chevron.classList.replace('fa-chevron-down', 'fa-chevron-up');
            } else {
                chevron.classList.replace('fa-chevron-up', 'fa-chevron-down');
            }
        }

        // İçerik gösterme fonksiyonu
        function showContent(contentId) {
            // Tüm içerikleri gizle
            document.querySelectorAll('.content-section').forEach(section => {
                section.classList.remove('active');
            });
            
            // Hoşgeldin mesajını gizle
            document.getElementById('welcome-content').style.display = 'none';
            
            // Seçilen içeriği göster (ID'ye "-content" ekledik)
            const content = document.getElementById(`${contentId}-content`);
            if (content) { // İçeriğin varlığını kontrol et
                content.classList.add('active');
            } else {
                console.warn(`Content section with ID ${contentId}-content not found.`);
                // Eğer içerik bulunamazsa, hoşgeldin mesajını tekrar gösterebiliriz
                document.getElementById('welcome-content').style.display = 'block';
            }
            
            // Mobilde menüyü kapat
            if (window.innerWidth <= 992) {
                document.getElementById('sidebar').classList.remove('active');
                document.getElementById('overlay').classList.remove('active');
                document.body.classList.remove('no-scroll'); // Kaydırmayı serbest bırak
            }
            
            // İçeriğin başına otomatik kaydır
            window.scrollTo({
                top: document.querySelector('.content-header').offsetTop, // Header'ın başlangıcına kaydır
                behavior: 'smooth'
            });
        }

        // Mobil menü toggle
        document.getElementById('mobileMenuBtn').addEventListener('click', function() {
            document.getElementById('sidebar').classList.toggle('active');
            document.getElementById('overlay').classList.toggle('active');
            // Menü açıldığında veya kapandığında body kaydırmasını engelle/serbest bırak
            document.body.classList.toggle('no-scroll', document.getElementById('sidebar').classList.contains('active'));
        });

        // Overlay tıklama
        document.getElementById('overlay').addEventListener('click', function() {
            document.getElementById('sidebar').classList.remove('active');
            this.classList.remove('active');
            document.body.classList.remove('no-scroll'); // Kaydırmayı serbest bırak
        });

        // Sayfa yüklendiğinde ilk menüyü açık tutmak için
        document.addEventListener('DOMContentLoaded', function() {
            // İlk menüyü açık hale getir
            const konularMenu = document.getElementById('konular-menu');
            if (konularMenu) {
                konularMenu.classList.add('active');
                const chevron = konularMenu.previousElementSibling.querySelector('.fa-chevron-down, .fa-chevron-up');
                if (chevron) {
                    chevron.classList.replace('fa-chevron-down', 'fa-chevron-up');
                }
            }
            
            // Başlangıçta hoşgeldin mesajını göster
            document.getElementById('welcome-content').style.display = 'block';

            // Mobil cihazlarda açılışta menünün gizli olmasını sağla
            if (window.innerWidth <= 992) {
                document.getElementById('sidebar').classList.remove('active');
                document.getElementById('overlay').classList.remove('active');
            }
        });

    document.addEventListener('DOMContentLoaded', function() {
    const track = document.querySelector('.carousel-track');
    const cards = Array.from(track.children);
    const prevButton = document.querySelector('.carousel-control.prev');
    const nextButton = document.querySelector('.carousel-control.next');
    let currentIndex = 0;

    function updateCarousel() {
      cards.forEach((card, index) => {
        card.classList.remove('active', 'prev-card', 'next-card');
        if (index === currentIndex) {
          card.classList.add('active');
        } else if (index === (currentIndex - 1 + cards.length) % cards.length) {
          card.classList.add('prev-card');
        } else if (index === (currentIndex + 1) % cards.length) {
          card.classList.add('next-card');
        }
      });
    }

    prevButton.addEventListener('click', () => {
      currentIndex = (currentIndex - 1 + cards.length) % cards.length;
      updateCarousel();
    });

    nextButton.addEventListener('click', () => {
      currentIndex = (currentIndex + 1) % cards.length;
      updateCarousel();
    });

    // Initial load
    updateCarousel();
  });   
      // Size verdiğim <script> etiketi içindeki TÜM JavaScript kodunu buraya yapıştırın
        document.addEventListener('DOMContentLoaded', () => {
            const carousel = document.querySelector(".carousel-3d");
            const items = document.querySelectorAll(".carousel-item-3d");
            const leftBtn = document.querySelector(".carousel-btn.left");
            const rightBtn = document.querySelector(".carousel-btn.right");

            const itemCount = items.length;
            const itemWidth = 220;
            const radius = itemCount * itemWidth / (2 * Math.PI) + 50;
            const theta = 360 / itemCount;

            let currentAngle = 0;
            let activeIndex = 0;

            function positionItems() {
                items.forEach((item, i) => {
                    const angle = theta * i;
                    item.style.transform = `translate(-50%, -50%) rotateY(${angle}deg) translateZ(${radius}px)`;
                    item.style.setProperty('--angle', `${angle}deg`);
                });
            }

            function rotateCarousel(direction) {
                currentAngle += theta * direction;
                carousel.style.transform = `translateZ(-${radius}px) rotateY(${currentAngle}deg)`;

                activeIndex = (activeIndex - direction + itemCount) % itemCount;
                updateActiveItem();
            }

            function updateActiveItem() {
                items.forEach((item, i) => {
                    item.classList.remove('active');
                    item.style.zIndex = '5';
                    item.style.transform = `translate(-50%, -50%) rotateY(var(--angle)) translateZ(${radius}px) scale(0.95)`;
                });

                const activeItem = items[activeIndex];
                activeItem.classList.add('active');
                activeItem.style.zIndex = '10';
                activeItem.style.transform = `translate(-50%, -50%) rotateY(var(--angle)) translateZ(${radius + 30}px) scale(1.15)`;
            }

            positionItems();
            updateActiveItem();

            leftBtn.addEventListener('click', () => rotateCarousel(-1));
            rightBtn.addEventListener('click', () => rotateCarousel(1));
        });
  
    



        