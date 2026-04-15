
function حسابالتكلفة() {
    var ساعات = document.getElementById("hours").value;
    var التكلفة = parseInt(ساعات) * 25;
    if (isNaN(التكلفة)) التكلفة = 0;
    document.getElementById("total").value = التكلفة + " دولار";
}


function chkName() {
    var myName = document.getElementById("custName");
    if (!myName) return true;
    var pos = myName.value.search(/^[A-Za-z\u0600-\u06FF]+, ?[A-Za-z\u0600-\u06FF]+, ?[A-Za-z\u0600-\u06FF]\.?$/);
    if (pos != 0 && myName.value != "") {
        alert("الاسم غير صحيح. الصيغة الصحيحة: العائلة، الاسم، حرف");
        myName.focus();
        myName.select();
        return false;
    }
    return true;
}

function chkPhone() {
    var myPhone = document.getElementById("phone");
    if (!myPhone) return true;
    var pos = myPhone.value.search(/^\d{3}-\d{3}-\d{4}$/);
    if (pos != 0 && myPhone.value != "") {
        alert("رقم الهاتف غير صحيح. الصيغة الصحيحة: 079-123-4567");
        myPhone.focus();
        myPhone.select();
        return false;
    }
    return true;
}

function chkEmail() {
    var myEmail = document.getElementById("email");
    if (!myEmail) return true;
    var pos = myEmail.value.search(/^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/);
    if (pos != 0 && myEmail.value != "") {
        alert("البريد الإلكتروني غير صحيح");
        myEmail.focus();
        myEmail.select();
        return false;
    }
    return true;
}

function chkMessage() {
    var myMessage = document.getElementById("message");
    if (!myMessage) return true;
    if (myMessage.value == "") {
        alert("الرجاء إدخال رسالتك");
        myMessage.focus();
        return false;
    }
    return true;
}

var nameField = document.getElementById("custName");
var phoneField = document.getElementById("phone");
var emailField = document.getElementById("email");
var messageField = document.getElementById("message");
var contactForm = document.getElementById("contactForm");

if (nameField) nameField.onchange = chkName;
if (phoneField) phoneField.onchange = chkPhone;
if (emailField) emailField.onchange = chkEmail;

if (contactForm) {
    contactForm.onsubmit = function () {
        var isNameValid = chkName();
        var isPhoneValid = chkPhone();
        var isEmailValid = chkEmail();
        var isMessageValid = chkMessage();

        if (isNameValid && isPhoneValid && isEmailValid && isMessageValid) {
            alert("تم إرسال رسالتك بنجاح! سأتواصل معك قريباً.");
            return true;
        } else {
            return false;
        }
    };
}

window.addEventListener('scroll', function () {
    var navbar = document.querySelector('.navbar');
    if (navbar) {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(0,0,0,0.95)';
        } else {
            navbar.style.background = 'rgba(30, 39, 46, 0.95)';
        }
    }
});

var revealElements = document.querySelectorAll('.skill-card, .project-card, .testimonial-card, .counter-card');

function checkReveal() {
    revealElements.forEach(function (el) {
        var rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }
    });
}

revealElements.forEach(function (el) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease';
});

window.addEventListener('scroll', checkReveal);
window.addEventListener('load', checkReveal);

var sections = document.querySelectorAll('section[id]');
var navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', function () {
    var current = '';
    sections.forEach(function (section) {
        var sectionTop = section.offsetTop - 100;
        if (scrollY >= sectionTop && scrollY < sectionTop + section.offsetHeight) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(function (link) {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
});

var sideLinks = document.querySelectorAll('.side-menu a');
var checkbox = document.getElementById('menu-checkbox');
sideLinks.forEach(function (link) {
    link.onclick = function () {
        if (checkbox) checkbox.checked = false;
    };
});

var welcomeBtn = document.createElement('button');
welcomeBtn.innerHTML = '<i class="fas fa-smile-wink"></i> رحب بي';
welcomeBtn.style.position = 'fixed';
welcomeBtn.style.bottom = '20px';
welcomeBtn.style.left = '20px';
welcomeBtn.style.zIndex = '999';
welcomeBtn.style.background = 'linear-gradient(135deg, var(--primary), var(--secondary))';
welcomeBtn.style.border = 'none';
welcomeBtn.style.borderRadius = '50px';
welcomeBtn.style.padding = '10px 20px';
welcomeBtn.style.color = 'white';
welcomeBtn.style.cursor = 'pointer';
welcomeBtn.style.fontFamily = 'Cairo, sans-serif';
welcomeBtn.style.fontWeight = '600';
welcomeBtn.onclick = function () {
    alert('مرحباً بك في موقع بكور! أنا مصمم ويب Front-End، كيف يمكنني مساعدتك؟');
};
document.body.appendChild(welcomeBtn);