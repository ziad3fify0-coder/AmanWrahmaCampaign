const form = document.getElementById('loginForm');
const username = document.getElementById('username');
const password = document.getElementById('password');
const usernameError = document.getElementById('usernameError');
const passwordError = document.getElementById('passwordError');

form.addEventListener('submit', function(e) {
  e.preventDefault();
  
  // Clear errors
  usernameError.textContent = '';
  passwordError.textContent = '';

  let valid = true;

  if(username.value.trim() === ''){
    usernameError.textContent = 'الرجاء إدخال اسم المستخدم';
    valid = false;
  }

  if(password.value.trim() === ''){
    passwordError.textContent = 'الرجاء إدخال كلمة المرور';
    valid = false;
  }

  // تحقق من البيانات
  if(valid){
    if(username.value.trim() === 'البحيره' && password.value.trim() === '2026'){
      // تسجيل الدخول صحيح → الانتقال إلى صفحة النصائح
      window.location.href = 'advice.html';
    } else {
      passwordError.textContent = 'اسم المستخدم أو كلمة المرور غير صحيحة';
    }
  }
});