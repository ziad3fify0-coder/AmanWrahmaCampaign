const form = document.getElementById('contactForm');

form.addEventListener('submit', function(e){
  e.preventDefault();

  // Clear previous errors
  const nameError = document.getElementById('nameError');
  const gradeError = document.getElementById('gradeError');
  const typeError = document.getElementById('typeError');
  const messageError = document.getElementById('messageError');
  nameError.textContent = '';
  gradeError.textContent = '';
  typeError.textContent = '';
  messageError.textContent = '';

  // Get values
  const name = document.getElementById('name').value.trim();
  const grade = document.getElementById('grade').value.trim();
  const type = document.querySelector('input[name="type"]:checked')?.value;
  const message = document.getElementById('message').value.trim();

  let valid = true;

  if(name.length < 2){
    nameError.textContent = 'الرجاء إدخال الاسم كاملاً';
    valid = false;
  }

  if(grade === ''){
    gradeError.textContent = 'الرجاء إدخال الصف الدراسي';
    valid = false;
  }

  if(!type){
    typeError.textContent = 'الرجاء تحديد نوع الرسالة';
    valid = false;
  }

  if(message.length < 10){
    messageError.textContent = 'الرسالة يجب أن تكون 10 أحرف على الأقل';
    valid = false;
  }

  if(valid){
    const subject = encodeURIComponent(`${type} من: ${name} - ${grade}`);
    const body = encodeURIComponent(
      `الاسم: ${name}\n` +
      `الصف: ${grade}\n` +
      `النوع: ${type}\n\n` +
      `نص الرسالة:\n${message}`
    );
    window.location.href = `mailto:admin@aman-rahma.school?subject=${subject}&body=${body}`;
  }
});