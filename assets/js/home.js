const root = document.documentElement
const languageButton = document.querySelector('.language')
const isChinese = () => root.lang === 'zh-CN'

function updateLabels() {
  document.title = isChinese() ? 'Jiayu Huang | 阿德莱德大学' : 'Jiayu Huang | Adelaide University'
  languageButton.setAttribute('aria-label', isChinese() ? 'Switch to English' : '切换至中文')
}

languageButton.addEventListener('click', () => {
  root.lang = isChinese() ? 'en' : 'zh-CN'
  updateLabels()
  try {localStorage.setItem('jiayu-home-lang', root.lang)} catch {}
})
updateLabels()
