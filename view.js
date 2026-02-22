updateInitialView();


function updateInitialView(){
    main.innerHTML = `
    <div class="buttons">
    <button onclick ="randomAscendancy()">Ascendancy</button>
    </div>
    `

}

function updateTypeChoice(){
    main.innerHTML = `
    <h1 class="randomizer">${ascendancyPicked}</h1>
    <div class="buttons">
    <button class="buttons" onclick ="trueRandom()">True Random</button>
    <button class="buttons" onclick ="draftMode()">Draft Mode</button>
    <div>
    `

}

function trueRandom(){
    main.innerHTML = `
    
    `
}

function draftMode(){
   main.innerHTML = `
   <h1 class="randomizer">${ascendancyPicked}</h1>
    <div class="buttons">
    <button class="buttons" onclick ="questOne()">Enemy At The Gate</button>
    <div>
   `
}

function questOneGemUpdate(){
    `
    <h1 class="randomizer">${ascendancyPicked}</h1>
    <div class="skills">
    <h2 onclick="pickSkill()">${questOneRewardFirst}</h2>
    <h2 onclick="pickSkill()">${questOneRewardSecond}</h2>
    <h2 onclick="pickSkill()">${questOneRewardThird}</h2>
    </div>
    <div class="buttons">
    <button class="buttons" onclick ="questTwo()">The Siren's Cadence</button>
    <div>
    `
}