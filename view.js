updateInitialView();

//Iitial View
function updateInitialView(){
    main.innerHTML = `
    <div class="buttons">
    <button onclick ="randomAscendancy()">Ascendancy</button>
    </div>
    `

}
//Runs after assigning ascendancy and base class, gives choice of mode.
function updateTypeChoice(){
    main.innerHTML = `
    <h1 class="randomizer">${ascendancyPicked}</h1>
    <div class="buttons">
    <button class="buttons" onclick ="trueRandom()">True Random</button>
    <button class="buttons" onclick ="draftMode()">Draft Mode</button>
    <div>
    `

}

//Main view for randomizer
function updateMainView(){
   main.innerHTML =
    `
    <h1 class="randomizer">${ascendancyPicked}</h1>
    <div class="questDiv"></div>
    <div class="skills" hidden></div>
    <div class="SkillGems"></div>
    `
    
}
//Makes button that shows next quest with reward and runs functions that updates the quest reward.
function nextQuest(){
    const questDiv = document.getElementsByClassName("questDiv")[0];
    const questButton = document.createElement("button")  
    questButton.setAttribute("onclick", "setQuest(this.value)",)
    questButton.innerHTML = quests[questCount]
    questButton.value = questCount
    console.log(questCount)
    questDiv.appendChild(questButton)
    
}
// Makes 1-3 buttons with quest rewards as well as removing the button created by above function.
function questGemChoice(questRewards){
    const questDiv = document.getElementsByClassName("questDiv")[0];
    questDiv.innerHTML = ``

    const skills = document.getElementsByClassName('skills')[0];
    skills.removeAttribute("hidden")

    questRewards.forEach((skill, index) => {
        const skillButton = document.createElement("button")
        skillButton.setAttribute("onclick", "pickSkill(this.innerHTML)")
        skillButton.innerHTML = skill;
        skillButton.value = skill;
        skills.appendChild(skillButton);
    })

}
//Show which quest rewards we've saved and adds +1 to questCount.
function showPickedSkill(){
    const gems = document.getElementsByClassName("SkillGems")[0];
    const skillgem = document.createElement("p");
    skillgem.innerHTML = user.Spells[questCount];
    gems.appendChild(skillgem);
    questCount += 1;
    nextQuest();
}


