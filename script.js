function showAlert(message, type = 'info') {
    const bsType = type === 'error' ? 'danger' : type === 'info' ? 'success' : type;
    const container = document.getElementById('alertContainer');
    if (!container) {
        alert(message);
        return;
    }
    container.innerHTML = `
        <div class="alert alert-${bsType} alert-dismissible fade show" role="alert">
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        </div>
    `;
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
