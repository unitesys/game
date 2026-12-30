(() => {
  const find = id => document.getElementById(id)
  const query = find('query'), empty = find('empty')
  const games = [...document.querySelectorAll('.tile')]
  const filters = [...document.querySelectorAll('.filters button')]
  let group = '-1'
  const normalize = text => text.normalize('NFKC').toLowerCase().replace(/\s/g, '')
  function display() {
    let total = 0
    const term = normalize(query.value)
    find('series').hidden = !!term
    find('label').textContent = term ? '搜尋結果' : '遊戲列表'
    for (const button of filters) button.setAttribute('aria-pressed', button.dataset.group === group)
    for (const game of games) {
      const {id, series, group: category} = game.dataset
      game.hidden = (group !== '-1' && group !== category) ||
        !normalize(game.textContent + series + id).includes(term)
      if (!game.hidden) total++
    }
    find('count').textContent = total
    empty.hidden = total > 0
    empty.querySelector('span').textContent = '找不到符合條件的遊戲，試試其他關鍵字或系列。'
  }
  function reset() {
    group = '-1'
    query.value = ''
    display()
  }
  for (const button of filters) button.onclick = () => {
    group = button.dataset.group
    display()
    if (!find('series').hidden) find('library').scrollIntoView({block:'start'})
  }
  empty.querySelector('button').onclick = () => reset()
  document.querySelectorAll('.hub nav a').forEach(a => a.onclick = () => reset())
  query.oninput = () => { group = '-1'; display() }
  display()
})()
