const root = document.documentElement
const languageButton = document.querySelector('.language')
const isChinese = () => root.lang === 'zh-CN'

function updateLabels() {
  languageButton.setAttribute('aria-label', isChinese() ? 'Switch to English' : '切换至中文')
}

languageButton.addEventListener('click', () => {
  root.lang = isChinese() ? 'en' : 'zh-CN'
  updateLabels()
  try {localStorage.setItem('jiayu-home-lang', root.lang)} catch {}
})
updateLabels()
