document.addEventListener('DOMContentLoaded', function() {
    // Бургер-меню
    const burger = document.getElementById('burger');
    const nav = document.getElementById('nav');
    if (burger) {
        burger.addEventListener('click', () => {
            nav.classList.toggle('active');
            burger.classList.toggle('active');
        });
    }

    // Фильтрация расписания (если на странице есть фильтры)
    const sportFilter = document.getElementById('sport-filter');
    const ageFilter = document.getElementById('age-filter');
    const dayFilter = document.getElementById('day-filter');
    const scheduleRows = document.querySelectorAll('.schedule-row:not(.schedule-row--header)');

    function filterSchedule() {
        const sport = sportFilter ? sportFilter.value : 'all';
        const age = ageFilter ? ageFilter.value : 'all';
        const day = dayFilter ? dayFilter.value : 'all';

        scheduleRows.forEach(row => {
            const rowSport = row.dataset.sport;
            const rowAge = row.dataset.age;
            const rowDay = row.dataset.day;

            const sportMatch = sport === 'all' || rowSport === sport;
            const ageMatch = age === 'all' || rowAge === age;
            const dayMatch = day === 'all' || rowDay === day;

            if (sportMatch && ageMatch && dayMatch) {
                row.style.display = 'grid';
            } else {
                row.style.display = 'none';
            }
        });
    }

    if (sportFilter && ageFilter && dayFilter) {
        sportFilter.addEventListener('change', filterSchedule);
        ageFilter.addEventListener('change', filterSchedule);
        dayFilter.addEventListener('change', filterSchedule);
    }
  
    // Слайдер отзывов
    const slider = document.getElementById('testimonialsSlider');
    if (slider) {
        const slides = document.querySelectorAll('.testimonial-card');
        const prevBtn = document.getElementById('prevTestimonial');
        const nextBtn = document.getElementById('nextTestimonial');
        const dotsContainer = document.getElementById('sliderDots');
        let currentIndex = 0;

        function showSlide(index) {
            slides.forEach((slide, i) => {
                slide.classList.toggle('active', i === index);
            });
            document.querySelectorAll('.dot').forEach((dot, i) => {
                dot.classList.toggle('active', i === index);
            });
        }

        function nextSlide() {
            currentIndex = (currentIndex + 1) % slides.length;
            showSlide(currentIndex);
        }

        function prevSlide() {
            currentIndex = (currentIndex - 1 + slides.length) % slides.length;
            showSlide(currentIndex);
        }

        if (prevBtn) prevBtn.addEventListener('click', prevSlide);
        if (nextBtn) nextBtn.addEventListener('click', nextSlide);

        // dots
        if (dotsContainer) {
            dotsContainer.addEventListener('click', (e) => {
                if (e.target.classList.contains('dot')) {
                    const index = parseInt(e.target.dataset.index);
                    if (!isNaN(index)) {
                        currentIndex = index;
                        showSlide(currentIndex);
                    }
                }
            });
        }
    }

    // Фильтр направлений (на странице directions.html)
    const filterButtons = document.querySelectorAll('.filter-btn');
    if (filterButtons.length) {
        const cards = document.querySelectorAll('.direction-card');
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                filterButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const filter = btn.dataset.filter;
                cards.forEach(card => {
                    if (filter === 'all' || card.dataset.age === filter) {
                        card.style.display = 'block';
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });
    }

    // ----- Модальное окно для записи -----
    const modal = document.getElementById('enrollModal');
    const overlay = document.getElementById('modalOverlay');
    const closeBtn = document.getElementById('modalClose');
    const enrollButtons = document.querySelectorAll('.js-enroll'); // все кнопки записи

    // Открытие модалки
    enrollButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault(); // предотвращаем переход по ссылке
            modal.classList.add('active');
        });
    });

    // Закрытие модалки по крестику или оверлею
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.classList.remove('active');
        });
    }
    if (overlay) {
        overlay.addEventListener('click', () => {
            modal.classList.remove('active');
        });
    }

    // Обработка отправки формы
    const enrollForm = document.getElementById('enrollForm');
    if (enrollForm) {
        enrollForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // Здесь можно было бы отправить данные на сервер, но для демо просто показываем сообщение
            alert('Вы записаны на занятие! С вами свяжутся.');
            modal.classList.remove('active');
            enrollForm.reset(); // очищаем поля
        });
    }
});