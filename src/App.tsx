import { useState } from 'react'
import './App.css'
import ToggleSwitch from './componenst/ToggleSwitch'
import ExtensionCards, { type ExtensionCardType } from './componenst/ExtensionCards'

function App() {

let Hello : ExtensionCardType = {icon: "👌",description: "aLMA", title: "lama"}
let cardList: ExtensionCardType[] = [
  {icon: "❤️",description: "sziv", title: "lama"},
  {icon: "🎶",description: "zene", title: "lama"}
]

  return (
    <div className='CardHolder'>
      <ExtensionCards {...Hello}/>
      {cardList.map((e,idx) => <ExtensionCards key={idx} {...e}/>)}
    </div>
  )
}

export default App
