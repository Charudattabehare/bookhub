
 <script>
  emailjs.init("6G4CS8WLDFbc2PtjA"); 

  document.getElementById('reqForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const submitBtn = document.getElementById('submitBtn');
    const successMsg = document.getElementById('successMsg');
    const errorMsg = document.getElementById('errorMsg');

    submitBtn.disabled = true;
    successMsg.style.display = 'none';
    errorMsg.style.display = 'none';

    const form = e.target;
    const formData = {
      name: form.name.value,
      email: form.email.value,
      domain: form.domain.value,
      details: form.details.value
    };

    console.log("Form data:", formData);

    emailjs.send('service_nm5z50h', 'template_y3j6w7d', formData)
      .then(function(response) {
        console.log('SUCCESS!', response.status, response.text);
        successMsg.style.display = 'block';
        form.reset();
      }, function(error) {
        console.log('FAILED...', error);
        errorMsg.textContent = "Failed to send request. Please try again.";
        errorMsg.style.display = 'block';
      })
      .finally(() => {
        submitBtn.disabled = false;
      });
  });
</script>
