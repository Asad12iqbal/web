const display = document.getElementById('display')
const keys = document.querySelector('.keys')
let expr = ''

function updateDisplay(){
  display.textContent = expr || '0'
}

keys.addEventListener('click', (e)=>{
  const btn = e.target
  if (!btn.matches('button')) return
  const val = btn.dataset.value
  const action = btn.dataset.action

  if (action === 'clear'){
    expr = ''
    updateDisplay()
    return
  }
  if (action === 'delete'){
    expr = expr.slice(0,-1)
    updateDisplay()
    return
  }
  if (action === 'equals'){
    evaluate()
    return
  }

  expr += val
  updateDisplay()
})

function evaluate(){
  if (!expr) return
  if (!/^[0-9+\-*/().\s]+$/.test(expr)){
    display.textContent = 'Error'
    expr = ''
    return
  }
  try{
    const result = Function('"use strict"; return ('+expr+')')()
    expr = String(result)
    updateDisplay()
  }catch{
    display.textContent = 'Error'
    expr = ''
  }
}

window.addEventListener('keydown', (e)=>{
  if ((e.key >= '0' && e.key <= '9') || ['+','-','*','/','(',')','.'].includes(e.key)){
    expr += e.key
    updateDisplay()
    return
  }
  if (e.key === 'Enter') { evaluate(); e.preventDefault(); return }
  if (e.key === 'Backspace') { expr = expr.slice(0,-1); updateDisplay(); return }
  if (e.key === 'Escape') { expr = ''; updateDisplay(); return }
})
