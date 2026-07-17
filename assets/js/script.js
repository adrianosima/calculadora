textArea = document.getElementById('text')

function limpar() {
    textArea.innerHTML = ''
}

function patent(){
    textArea.innerHTML +=')'
}

function parents() {
    textArea.innerHTML += '('
    
}

function porcento() {
    textArea.innerHTML = eval(`${textArea.innerHTML}/100`) 
}

function divisao() {
    textArea.innerHTML += '/'
}

function vezes() {
    textArea.innerHTML += '*'
}

function menos() {
    textArea.innerHTML += '-'
}

function mais() {
    textArea.innerHTML += '+'
}

function igual() {
    if ((textArea.innerHTML == 0) || (textArea.innerHTML == null) || (textArea.innerHTML == undefined) ){
        limpar()
    
    }else{
    textArea.innerHTML = eval(textArea.innerHTML)}
}

function sete(){
    textArea.innerHTML += '7'
}

function oito(){
    textArea.innerHTML += '8'
}

function nove(){
    textArea.innerHTML += '9'
}

function quatro(){
    textArea.innerHTML += '4'
}

function cinco(){
    textArea.innerHTML += '5'
}

function seis(){
    textArea.innerHTML += '6'
}

function um(){
    textArea.innerHTML += '1'
}

function dois(){
    textArea.innerHTML += '2'
}

function tres(){
    textArea.innerHTML += '3'
}

function zero(){
    textArea.innerHTML += '0'
}

function virgula(){
    textArea.innerHTML += '.'
}
