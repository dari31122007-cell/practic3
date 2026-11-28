document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const currentPageEl = document.getElementById('currentPage');
    const dotsContainer = document.getElementById('dots');

    let currentIndex = 0;
    const totalSlides = slides.length;

    slides.forEach((_, i) => {
        const dot = document.createElement('button');
        dot.className = 'dot' + (i === 0 ? ' active' : '');
        dot.addEventListener('click', () => goToSlide(i));
        dotsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll('.dot');

    function updateSlider() {
        slides.forEach((slide, i) => {
            slide.classList.remove('active');
            if (i === currentIndex) slide.classList.add('active');
        });

        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === currentIndex);
        });

        currentPageEl.textContent = currentIndex + 1;
        prevBtn.disabled = currentIndex === 0;
        nextBtn.disabled = currentIndex === totalSlides - 1;
    }

    function goToSlide(index) {
        if (index < 0 || index >= totalSlides) return;
        currentIndex = index;
        updateSlider();
    }

    prevBtn.addEventListener('click', () => {
        if (currentIndex > 0) { currentIndex--; updateSlider(); }
    });

    nextBtn.addEventListener('click', () => {
        if (currentIndex < totalSlides - 1) { currentIndex++; updateSlider(); }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') prevBtn.click();
        if (e.key === 'ArrowRight') nextBtn.click();
    });

    updateSlider();

    const themeBtn = document.getElementById('themeBtn');
    const body = document.body;
    let isDark = false;

    themeBtn.addEventListener('click', () => {
        isDark = !isDark;
        body.classList.toggle('dark-theme', isDark);
        themeBtn.textContent = isDark ? 'Светлая тема' : 'Тёмная тема';
    });

    const charInput = document.getElementById('charInput');
    const charCounter = document.getElementById('charCounter');

    charInput.addEventListener('input', () => {
        const count = charInput.value.length;
        charCounter.textContent = `Введено: ${count} / 100`;
        charCounter.classList.toggle('over', count > 100);
    });

    const todoInput = document.getElementById('todoInput');
    const todoAddBtn = document.getElementById('todoAddBtn');
    const todoList = document.getElementById('todoList');

    function addTodo() {
        const text = todoInput.value.trim();
        if (text === '') {
            todoInput.classList.add('error');
            setTimeout(() => todoInput.classList.remove('error'), 500);
            return;
        }

        const li = document.createElement('li');
        li.className = 'todo-item';

        const span = document.createElement('span');
        span.textContent = text;

        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'todo-delete';
        deleteBtn.textContent = 'Удалить';
        deleteBtn.addEventListener('click', () => li.remove());

        li.appendChild(span);
        li.appendChild(deleteBtn);
        todoList.appendChild(li);

        todoInput.value = '';
        todoInput.focus();
    }

    todoAddBtn.addEventListener('click', addTodo);
    todoInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') addTodo();
    });

    const searchInput = document.getElementById('searchInput');
    const cards = document.querySelectorAll('.card');

    searchInput.addEventListener('input', () => {
        const query = searchInput.value.toLowerCase().trim();
        cards.forEach(card => {
            const name = card.dataset.name.toLowerCase();
            card.classList.toggle('hidden-card', !name.includes(query));
        });
    });

const galleryLarge = document.getElementById('galleryLarge');
const galleryMainImg = document.getElementById('galleryMainImg');
const thumbs = document.querySelectorAll('.thumb');

thumbs.forEach(thumb => {
    thumb.addEventListener('click', () => {
        thumbs.forEach(t => t.classList.remove('active'));
        thumb.classList.add('active');
        
        const imgName = thumb.dataset.img;
        const bigImgSrc = imgName + '.jpg';
        
        galleryMainImg.classList.add('fade');
        
        setTimeout(() => {
            galleryMainImg.src = bigImgSrc;
            galleryMainImg.classList.remove('fade');
        }, 200);
    });
});

    const form = document.getElementById('validationForm');
    const nameInput = document.getElementById('formName');
    const emailInput = document.getElementById('formEmail');
    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const successMsg = document.getElementById('successMsg');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let isValid = true;
        successMsg.classList.remove('show');

        nameInput.classList.remove('error');
        emailInput.classList.remove('error');
        nameError.textContent = '';
        emailError.textContent = '';

        if (nameInput.value.trim() === '') {
            nameError.textContent = '⚠ Имя не должно быть пустым';
            nameInput.classList.add('error');
            isValid = false;
        }

        const email = emailInput.value.trim();
        if (!email.includes('@') || !email.includes('.')) {
            emailError.textContent = '⚠ Email должен содержать @ и точку';
            emailInput.classList.add('error');
            isValid = false;
        }

        if (isValid) {
            successMsg.classList.add('show');
            form.reset();
        }
    });

    nameInput.addEventListener('input', () => {
        nameInput.classList.remove('error');
        nameError.textContent = '';
    });
    emailInput.addEventListener('input', () => {
        emailInput.classList.remove('error');
        emailError.textContent = '';
    });
});