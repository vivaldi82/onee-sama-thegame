// Penampil terbatas untuk jalur Ringkasan dan Ekonomi pada TASK-076.
class DCLogic {
  setState(change) {
    Object.assign(this.state, change)
    this.draw()
    this.componentDidUpdate()
  }
}

addEventListener('DOMContentLoaded', () => {
  const code = document.querySelector('[data-dc-script]').textContent
  const Owner = Function('DCLogic', code + '\nreturn Component')(DCLogic)
  const app = new Owner({})
  const root = document.querySelector('x-dc')
  const value = (s, data) => s.trim().split('.').reduce((o, k) => o[k], data)
  function bind(n) {
    if (n.nodeType === 3) {
      const t = n.data
      if (t.includes('{{')) return d => {
        n.data = t.replace(/{{(.*?)}}/g, (_, k) => value(k, d))
      }
      return
    }
    if (!n.tagName) return
    if (n.localName === 'sc-if' || n.localName === 'sc-for') {
      const loop = n.localName === 'sc-for'
      const key = n.getAttribute(loop ? 'list' : 'value').slice(2,-2)
      const end = document.createComment(key)
      n.replaceWith(end)
      const blocks = []
      return data => {
        const items = loop ? value(key, data) : value(key, data) ? [data] : []
        while (blocks.length > items.length) {
          const start = blocks.pop().start
          while (start.nextSibling !== end) start.nextSibling.remove()
          start.remove()
        }
        items.forEach((item, i) => {
          if (!blocks[i]) {
            const nodes = [...n.cloneNode(true).childNodes]
            const start = document.createComment('awal')
            end.before(start, ...nodes)
            blocks.push({start, update: nodes.map(bind).filter(Boolean)})
          }
          const row = loop ? {...data, [n.getAttribute('as')]: item} : data
          blocks[i].update.forEach(f => f(row))
        })
      }
    }
    const updates = [...n.childNodes].map(bind).filter(Boolean)
    for (const {name, value: source} of [...n.attributes]) {
      if (!source.includes('{{')) continue
      const key = source.slice(2,-2)
      n.removeAttribute(name)
      let last
      updates.push(data => {
        const v = source.startsWith('{{') ? value(key, data)
          : source.replace(/{{(.*?)}}/g, (_, k) => value(k, data))
        if (v === last) return
        last = v
        if (name === 'ref') v(n)
        else if (name.startsWith('on')) n[name] = v
        else n.setAttribute(name, v)
      })
    }
    if (updates.length) return data => updates.forEach(f => f(data))
  }
  const update = bind(root)
  app.draw = () => update(app.renderVals())
  app.draw()
  app.componentDidMount()
})
