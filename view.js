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
    <button class="buttons" onclick ="setQuest(this.value)" value="actOneQuestOne">Enemy At The Gate</button>
    <div>
   `
}

let skillChoiceMade = [false, false]


//Written by friend
function questGemChoice(questRewards, questIndex){
    main.innerHTML =
    `
    <h1 class="randomizer">${ascendancyPicked}</h1>
    <div class="skills" hidden>
    </div>
    `

    if(skillChoiceMade[questIndex])
        return;

    const skills = document.getElementsByClassName('skills')[0];
    skills.removeAttribute("hidden")

    questRewards.forEach((skill, index) => {
        const skillButton = document.createElement("button")
        skillButton.setAttribute("onclick", "pickSkill(this.value)")
        skillButton.innerHTML = skill
        skillButton.value = skill
        skills.appendChild(skillButton)
    })
    

    skillChoiceMade[questIndex] = true
}