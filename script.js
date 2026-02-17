// Data storage functions
function saveFormData(section, data) {
  const allData = JSON.parse(localStorage.getItem("naftalData") || "{}")
  allData[section] = data
  localStorage.setItem("naftalData", JSON.stringify(allData))
}

function getFormData(section) {
  const allData = JSON.parse(localStorage.getItem("naftalData") || "{}")
  return allData[section] || null
}

function clearAllData() {
  localStorage.removeItem("naftalData")
}

// Navigation functions
function goToPage(page) {
  window.location.href = page
}
