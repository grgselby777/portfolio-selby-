const bioDialog = document.getElementById('bio-dialog');
const openbioButton = document.getElementById('open-bio');
const closebioButton = document.getElementById('close-bio');

openbioButton.addEventListener("click", () => {bioDialog.showModal();});
closebioButton.addEventListener("click", () => {bioDialog.close();});

const expDialog = document.getElementById("exp-dialog")
const openexpButton = document.getElementById("open-exp")
const closeexpButton = document.getElementById("close-exp")

openexpButton.addEventListener("click", () => {expDialog.showModal();});
closeexpButton.addEventListener("click", () => {expDialog.close();});
