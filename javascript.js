function openModal(title, description) {
  document.getElementById("modal-title").innerText = title;
  document.getElementById("modal-text").innerText = description;
  document.getElementById("modal").style.display = "flex";
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
}

// Fecha o modal clicando fora
window.onclick = function(e) {
  if (e.target == document.getElementById("modal")) {
    closeModal();
  }
}
//form
// Form contato - Implementação unificada com validação de email
const form = document.querySelector(".formulario-contato");
// É necessário referenciar o input de email para pegar o valor
const emailInput = document.getElementById("email"); 

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  // Regex básica para validar email (sua máscara)
  // Verifica se o email tem o formato: texto@texto.domínio
  const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/; 

  // Executa a validação: se o padrão NÃO for correspondido, entra no if
  if (!emailPattern.test(emailInput.value)) {
    alert("Por favor, digite um email válido! Ex: usuario@exemplo.com");
    emailInput.focus();
    return; // Interrompe o envio se o email for inválido
  }
  
  // Se passar na validação, envia o formulário normalmente
  const formData = new FormData(form);
  const response = await fetch(form.action, {
    method: form.method,
    body: formData,
  });

  if (response.ok) {
    alert("Mensagem enviada com sucesso! 😊");
    form.reset();
  } else {
    alert("Ocorreu um erro. Tente novamente.");
  }
});
//mascara de email valido


function myFunction() {
  var element = document.body;
  element.classList.toggle("dark-mode");
}
const toggle = document.getElementById('toggle-darkmode');
toggle.addEventListener('change', () => {
  document.body.classList.toggle('dark-mode', toggle.checked);
});

/**/
