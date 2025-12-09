const btnSubmitEl = document.querySelector('[data-submit-btn]')
const inputEl = document.querySelector('[data-input]')
const formEl = document.querySelector('[data-form]')
const alertContainerEl = document.querySelector('[data-alert]')
const infoContainerEl = document.querySelector('[data-info]')

const alertTimeout = 4000

const fetchCepData = async (cep) => {
  try {
    btnSubmitEl.disabled = true
    btnSubmitEl.innerHTML = `<span class="loading loading-spinner"></span> Buscando...`
    const request = await fetch(`https://viacep.com.br/ws/${cep}/json/`)

    if (!request.ok) {
      throw new Error(
        'Erro ao conectar com o servidor, tente novamente mais tarde.'
      )
    }

    const data = await request.json()

    if (data.erro) {
      throw new Error('CEP não encontrado, tente novamente.')
    }

    return data
  } catch (error) {
    console.error(error)
    showAlert('error', error.message)
    clearAlert(alertTimeout)
  } finally {
    inputEl.focus()
    btnSubmitEl.disabled = false
    btnSubmitEl.textContent = 'Pesquisar'
  }
}

const clearAlert = (miliseconds) => {
  setTimeout(() => {
    alertContainerEl.innerHTML = ''
  }, miliseconds)
}

const showAlert = (type, message) => {
  alertContainerEl.innerHTML = ''

  const alertTemplate = `
  <div role="alert" class="alert alert-${type} alert-soft">
    <span class="text-center">${message}</span>
  </div>`

  if (type === 'error') {
    alertContainerEl.innerHTML += alertTemplate
  }

  if (type === 'success') {
    alertContainerEl.innerHTML += alertTemplate
  }

  if (type === 'info') {
    alertContainerEl.innerHTML += alertTemplate
  }

  if (type === 'warning') {
    alertContainerEl.innerHTML += alertTemplate
  }
}

const validateInput = (value) => {
  const specialCharsRegex = /[^\d]/g

  if (specialCharsRegex.test(value)) {
    showAlert('error', 'O CEP não deve conter letras ou caracteres especiais.')
    clearAlert(alertTimeout)
    return false
  }

  if (value.length !== 8) {
    showAlert('error', 'O CEP deve conter apenas 8 dígitos.')
    clearAlert(alertTimeout)
    return false
  }

  return true
}

const insertInfoIntoDOM = ({
  cep,
  logradouro,
  bairro,
  localidade,
  uf,
  ddd,
  complemento,
  regiao,
  ibge,
}) => {
  const notFoundMessage = 'Não informado.'
  const cardTemplate = `
<div class="grid grid-cols-1 md:grid-cols-3 gap-2 justify-center items-center my-10 text-center">
  <p class="text-black font-bold">
    Cep: 
    <span class="text-black/70 font-normal">
      ${cep ? cep : notFoundMessage}
    </span>
  </p>
  <p class="text-black font-bold">
    Localidade:
    <span class="text-black/70 font-normal">
      ${localidade ? localidade : notFoundMessage}
    </span>
  </p>
  <p class="text-black font-bold">
    Região:
    <span class="text-black/70 font-normal">
      ${regiao ? regiao : notFoundMessage}
    </span>
  </p>
  <p class="text-black font-bold">
    Bairrro:
    <span class="text-black/70 font-normal">
      ${bairro ? bairro : notFoundMessage}
    </span>
  </p>
  <p class="text-black font-bold">
    UF: 
    <span class="text-black/70 font-normal">
      ${uf ? uf : notFoundMessage}
    </span>
  </p>
  <p class="text-black font-bold">
    DDD: 
    <span class="text-black/70 font-normal">
      ${ddd ? ddd : notFoundMessage}
      </span>
    </p>
    <p class="text-black font-bold">
      Logradouro:
      <span class="text-black/70 font-normal">
        ${logradouro ? logradouro : notFoundMessage}
      </span>
    </p>
    <p class="text-black font-bold">
      Complemento:
      <span class="text-black/70 font-normal">
        ${complemento ? complemento : notFoundMessage}
      </span>
    </p>
    <p class="text-black font-bold">
      Código Ibge:
      <span class="text-black/70 font-normal">
        ${ibge ? ibge : notFoundMessage}
      </span>
    </p>
</div>
  `
  infoContainerEl.innerHTML = cardTemplate
}

const handleSubmit = async (event) => {
  event.preventDefault()

  const inputValue = inputEl.value.trim()
  const isInputValid = validateInput(inputValue)

  if (isInputValid) {
    insertInfoIntoDOM(await fetchCepData(inputValue))
    showAlert('success', 'CEP encontrado com sucesso!')
    clearAlert(alertTimeout)
    return
  }
}

formEl.addEventListener('submit', handleSubmit)
