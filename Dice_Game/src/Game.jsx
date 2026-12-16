import React from 'react'

function Game() {
    let angle=0
   
  function Roll_Dice(){

    let dice=document.querySelector(".Dice")
      
    angle+=360
    let choice=Math.floor(Math.random()*6)+1
    dice.style.transition="2s ease-in-out"
    dice.style.transform=`rotateX(${angle}deg) rotateY(${angle}deg) rotateZ(${angle}deg) `
    console.log(choice)
    switch (choice){
      case 1:
        setTimeout(()=>dice.className="Dice Dice1",2000)
        setTimeout(()=>alert("You Got 1"),2000)
        break
      case 2:
          setTimeout(()=>dice.className="Dice Dice2",2000)
        
        setTimeout(()=>alert("You Got 2"),2000)
        break
      case 3:
        setTimeout(()=>dice.className="Dice Dice3",2000)
       setTimeout(()=>alert("You Got 3"),2000)
        break
      case 4:
         setTimeout(()=>dice.className="Dice Dice4",2000)
         setTimeout(()=>alert("You Got 4"),2000)
        break
      case 5:
         setTimeout(()=>dice.className="Dice Dice5",2000)
         setTimeout(()=>alert("You Got 5"),2000)
        break
      case 6:
        setTimeout(()=>dice.className="Dice Dice6",2000)
        setTimeout(()=>alert("You Got 6"),2000)
        break
      
      

    }

    

  }
  return (
    
    <div>
        <div className=' DiceHeader text-center p-4 light text-white'>
            <h1>DICE GAME</h1>
        </div>
        <div className='Dice'onClick={()=>Roll_Dice()}>
            <div className='InnerDice d-flex'>
              <div className="InnerDice1">

              </div>
              <div className="InnerDice2">
                
              </div>
              

            </div>
             <div className='InnerDice d-flex'>
              <div className="InnerDice3">

              </div>
              <div className="InnerDice4">
                
              </div>
              

            </div>
             <div className='InnerDice d-flex'>
              <div className="InnerDice5">

              </div>
              <div className="InnerDice6">
                
              </div>
              

            </div>

        </div>
    </div>
  )
}

export default Game  