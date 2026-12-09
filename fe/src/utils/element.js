/** @returns { HTMLElement } */
const getRootElement = () => {
  const rootElement = document.getElementById('root')
  rootElement.removeAllChildren = () => {
    while (rootElement.firstChild) {
      rootElement.removeChild(rootElement.firstChild)
    }
    return rootElement
  }
  return rootElement
}

/** @returns { HTMLElement } */
const createElement = (tag, options = {}) => {
  const element = document.createElement(tag)
  Object.entries(options).forEach(([k, v]) => {
    element.setAttribute(k, v)
  })
  return element
}

/** @returns { HTMLElement } */
const createElementNS = (namespace, tag, options = {}) => {
  const element = document.createElementNS(namespace, tag)
  Object.entries(options).forEach(([k, v]) => {
    element.setAttribute(k, v)
  })
  return element
}

const downloadFile = (url, filename) => {
  const link = createElement('a', {
    href: url,
    download: filename
  })
  link.click()
  link.remove()
}

/**
 * @param { boolean } multiple
 * @returns { Promise<{ files: File[], input: HTMLInputElement }> }
 */
const chooseFile = (multiple) => new Promise((resolve) => {
  // https://stackoverflow.com/questions/47664777/javascript-file-input-onchange-not-working-ios-safari-only
  const input = createElement('input', {
    type: 'file',
    style: 'position:fixed;left:-9999px;top:-9999px;width:1px;height:1px;opacity:0;'
  })
  if (multiple) input.multiple = true
  input.addEventListener('change', () => resolve({ files: Array.from(input.files), input }), { once: true })
  input.addEventListener('cancel', () => resolve({ files: Array.from(input.files), input }), { once: true })
  document.body.appendChild(input)
  input.click()
})

const copyText = (text) => {
  if (window.navigator && window.isSecureContext) {
    window.navigator.clipboard.writeText(text)
  } else {
    const input = createElement('input', { type: 'text', style: 'position:fixed;', value: text })
    document.body.appendChild(input)
    input.select()
    document.execCommand('copy')
    input.remove()
  }
}

export {
  getRootElement,
  createElement,
  createElementNS,
  downloadFile,
  chooseFile,
  copyText
}
