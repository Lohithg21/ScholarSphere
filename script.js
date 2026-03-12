function showAlert(message, type = 'info') {
    // fallback to native alert if Bootstrap isn't available
    if (typeof bootstrap === 'undefined') {
        alert(message);
        return;
    }
    const bsType = type === 'error' ? 'danger' : type === 'info' ? 'success' : type;
    const toastContainer = document.getElementById('toastContainer');
    if (!toastContainer) {
        alert(message);
        return;
    }
    // create toast element
    const toastId = `toast${Date.now()}`;
    const toastHtml = `
        <div id="${toastId}" class="toast align-items-center text-bg-${bsType} border-0" role="alert" aria-live="assertive" aria-atomic="true">
          <div class="d-flex">
            <div class="toast-body">
              ${message}
            </div>
            <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
          </div>
        </div>
    `;
    toastContainer.insertAdjacentHTML('beforeend', toastHtml);
    const toastEl = document.getElementById(toastId);
    const toast = new bootstrap.Toast(toastEl, { delay: 3000 });
    toast.show();
}

const exploreBtn = document.getElementById('exploreBtn');
if (exploreBtn) {
    exploreBtn.addEventListener('click', () => {
        const colleges = document.getElementById('colleges');
        if (colleges) {
            colleges.scrollIntoView({ behavior: 'smooth' });
        }
    });
}

const carouselTrack = document.querySelector('.carousel-track');
const carousel = document.querySelector('.college-carousel');
if (carousel && carouselTrack) {
    carousel.addEventListener('mouseover', () => {
        carouselTrack.style.animationPlayState = 'paused';
    });
    carousel.addEventListener('mouseout', () => {
        carouselTrack.style.animationPlayState = 'running';
    });
    carouselTrack.addEventListener('click', () => {
        carouselTrack.style.animation = 'none';
        carouselTrack.offsetHeight;
        carouselTrack.style.animation = '';
    })
}


const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', e => {
        e.preventDefault();
        const user = document.getElementById('username').value.trim();
        const pass = document.getElementById('password').value; 

        if (user === '' || pass === '') {
            showAlert('Please fill in both fields.', 'error'); 
            return;
        }

        if (user === 'student' && pass === 'college') {
            showAlert("Login successful!", "info");
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 800);
        } else {
            showAlert('Invalid username or password.', 'error'); 
        }
    });
}

const signupForm = document.getElementById('signupForm');
if (signupForm) {
    signupForm.addEventListener('submit', e => {
        e.preventDefault();
        const user = document.getElementById('newUsername').value.trim();
        const pass = document.getElementById('newPassword').value.trim();
        if (user === '' || pass === '') {
            showAlert('Please fill in both fields.', 'error');
            return;
        }
        if(user === 'student' && pass === 'college'){
            showAlert('Username already exists.', 'error');
            setTimeout(() => window.location.href = 'login.html', 2000);
            return;
        }
        showAlert('Account created for ' + user, 'info');
        setTimeout(() => window.location.href = 'login.html', 2000);
    });
}

const footerForm = document.getElementById('footerContactForm');
if (footerForm) {
    footerForm.addEventListener('submit', e => {
        e.preventDefault();
        const emailInput = footerForm.querySelector('input[type="email"]');
        const email = emailInput.value.trim();
        if (!email) {
            showAlert('Please enter your email.', 'error');
            return;
        }
        showAlert('Thanks for subscribing! We will contact you at ' + email, 'info');
        footerForm.reset();
    });
}
