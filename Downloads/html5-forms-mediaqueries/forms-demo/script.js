// ============================================================
// HTML5 Input Forms Demo — Event Listener Use Cases
// ============================================================

// ---- USE CASE 1: Live character counter ----
const username = document.getElementById('username')
const charCount = document.getElementById('charCount')

username.addEventListener('input', () => {
  const len = username.value.length
  charCount.textContent = `${len} / 15`
  charCount.className = len === 15 ? 'hint error' : 'hint'
})

// ---- USE CASE 2: Real-time email validation ----
const email = document.getElementById('email')
const emailStatus = document.getElementById('emailStatus')
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

email.addEventListener('input', () => {
  if (email.value === '') {
    emailStatus.textContent = ''
    emailStatus.className = 'hint'
  } else if (emailPattern.test(email.value)) {
    emailStatus.textContent = '✓ Valid email'
    emailStatus.className = 'hint success'
  } else {
    emailStatus.textContent = '✗ Invalid email format'
    emailStatus.className = 'hint error'
  }
})

// ---- USE CASE 3: Password strength meter + confirm match ----
const password = document.getElementById('password')
const strengthMeter = document.getElementById('strengthMeter')
const confirmPassword = document.getElementById('confirmPassword')
const matchStatus = document.getElementById('matchStatus')

function getPasswordStrength(value) {
  let score = 0
  if (value.length >= 8) score++
  if (/[A-Z]/.test(value)) score++
  if (/[0-9]/.test(value)) score++
  if (/[^A-Za-z0-9]/.test(value)) score++

  if (score <= 1) return { label: 'Weak', className: 'hint error' }
  if (score <= 3) return { label: 'Medium', className: 'hint' }
  return { label: 'Strong', className: 'hint success' }
}

password.addEventListener('input', () => {
  if (password.value === '') {
    strengthMeter.textContent = ''
    return
  }
  const { label, className } = getPasswordStrength(password.value)
  strengthMeter.textContent = `Strength: ${label}`
  strengthMeter.className = className
  checkPasswordMatch()
})

confirmPassword.addEventListener('input', checkPasswordMatch)

function checkPasswordMatch() {
  if (confirmPassword.value === '') {
    matchStatus.textContent = ''
    return
  }
  if (confirmPassword.value === password.value) {
    matchStatus.textContent = '✓ Passwords match'
    matchStatus.className = 'hint success'
  } else {
    matchStatus.textContent = '✗ Passwords do not match'
    matchStatus.className = 'hint error'
  }
}

// ---- USE CASE 4: Number input — age range validation ----
const age = document.getElementById('age')
const ageStatus = document.getElementById('ageStatus')

age.addEventListener('change', () => {
  const value = Number(age.value)
  if (age.value === '') {
    ageStatus.textContent = ''
  } else if (value < 18 || value > 60) {
    ageStatus.textContent = '✗ Age must be between 18 and 60'
    ageStatus.className = 'hint error'
  } else {
    ageStatus.textContent = '✓ Valid age'
    ageStatus.className = 'hint success'
  }
})

// ---- USE CASE 5: Range slider — live value display ----
const volume = document.getElementById('volume')
const volumeValue = document.getElementById('volumeValue')

volume.addEventListener('input', () => {
  volumeValue.textContent = volume.value
})

// ---- USE CASE 6: Date input — must be a future date ----
const eventDate = document.getElementById('eventDate')
const dateStatus = document.getElementById('dateStatus')

eventDate.addEventListener('change', () => {
  const selected = new Date(eventDate.value)
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  if (eventDate.value === '') {
    dateStatus.textContent = ''
  } else if (selected < today) {
    dateStatus.textContent = '✗ Date must be in the future'
    dateStatus.className = 'hint error'
  } else {
    dateStatus.textContent = '✓ Valid future date'
    dateStatus.className = 'hint success'
  }
})

// ---- USE CASE 7: Color picker — live preview swatch ----
const favColor = document.getElementById('favColor')
const colorSwatch = document.getElementById('colorSwatch')
const colorValue = document.getElementById('colorValue')

// set initial swatch color on load
colorSwatch.style.backgroundColor = favColor.value

favColor.addEventListener('input', () => {
  colorSwatch.style.backgroundColor = favColor.value
  colorValue.textContent = favColor.value
})

// ---- USE CASE 8: Tel input — 10-digit phone validation ----
const phone = document.getElementById('phone')
const phoneStatus = document.getElementById('phoneStatus')
const phonePattern = /^[0-9]{10}$/

phone.addEventListener('input', () => {
  // Strip any non-digit characters as the user types
  phone.value = phone.value.replace(/\D/g, '').slice(0, 10)

  if (phone.value === '') {
    phoneStatus.textContent = ''
  } else if (phonePattern.test(phone.value)) {
    phoneStatus.textContent = '✓ Valid 10-digit number'
    phoneStatus.className = 'hint success'
  } else {
    phoneStatus.textContent = `✗ ${10 - phone.value.length} more digit(s) needed`
    phoneStatus.className = 'hint error'
  }
})

// ---- USE CASE 9: Checkbox — enable submit only after accepting terms ----
const terms = document.getElementById('terms')
const submitBtn = document.getElementById('submitBtn')

terms.addEventListener('change', () => {
  submitBtn.disabled = !terms.checked
})

// ---- USE CASE 10: Radio buttons — conditional field display ----
const contactRadios = document.querySelectorAll('input[name="contactPref"]')
const conditionalField = document.getElementById('conditionalField')

contactRadios.forEach((radio) => {
  radio.addEventListener('change', () => {
    if (radio.value === 'phone' && radio.checked) {
      conditionalField.classList.remove('hidden')
    } else if (radio.value === 'email' && radio.checked) {
      conditionalField.classList.add('hidden')
    }
  })
})

// ---- USE CASE 11: File input — show file name and size ----
const resume = document.getElementById('resume')
const fileInfo = document.getElementById('fileInfo')

resume.addEventListener('change', () => {
  if (resume.files.length > 0) {
    const file = resume.files[0]
    const sizeKB = (file.size / 1024).toFixed(1)
    fileInfo.textContent = `Selected: ${file.name} (${sizeKB} KB)`
    fileInfo.className = 'hint success'
  } else {
    fileInfo.textContent = ''
  }
})

// ---- USE CASE 12: Search input — debounced live filter ----
const skillSearch = document.getElementById('skillSearch')
const skillItems = document.querySelectorAll('#skillList li')
let debounceTimer

skillSearch.addEventListener('input', () => {
  clearTimeout(debounceTimer)
  debounceTimer = setTimeout(() => {
    const query = skillSearch.value.trim().toLowerCase()
    skillItems.forEach((item) => {
      const matches = item.textContent.toLowerCase().includes(query)
      item.classList.toggle('filtered-out', !matches)
    })
  }, 250) // 250ms debounce
})

// ---- USE CASE 13: Textarea — live word count ----
const bio = document.getElementById('bio')
const wordCount = document.getElementById('wordCount')

bio.addEventListener('input', () => {
  const words = bio.value.trim() === '' ? [] : bio.value.trim().split(/\s+/)
  wordCount.textContent = `${words.length} words`
})

// ---- FORM SUBMIT & RESET HANDLING ----
const demoForm = document.getElementById('demoForm')
const formStatus = document.getElementById('formStatus')

demoForm.addEventListener('submit', (e) => {
  e.preventDefault()
  formStatus.textContent = '✓ Form submitted successfully!'
  formStatus.className = 'hint success'
})

demoForm.addEventListener('reset', () => {
  // Clear all the dynamic hint/status text after native reset runs
  setTimeout(() => {
    charCount.textContent = '0 / 15'
    emailStatus.textContent = ''
    strengthMeter.textContent = ''
    matchStatus.textContent = ''
    ageStatus.textContent = ''
    volumeValue.textContent = '50'
    dateStatus.textContent = ''
    colorValue.textContent = '#4f46e5'
    colorSwatch.style.backgroundColor = '#4f46e5'
    phoneStatus.textContent = ''
    fileInfo.textContent = ''
    wordCount.textContent = '0 words'
    conditionalField.classList.add('hidden')
    submitBtn.disabled = true
    formStatus.textContent = ''
    skillItems.forEach((item) => item.classList.remove('filtered-out'))
  }, 0)
})
