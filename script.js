const inputText = document.querySelector(".input-text")
const selectedVoice = document.querySelector(".voice-selector")
const volume = document.querySelector(".vol-selector")
const convertorBtn = document.querySelector(".convert-btn")
const stopBtn = document.querySelector(".stop-btn")

let voices = []

function loadVoices() {
    voices = speechSynthesis.getVoices()
    selectedVoice.innerHTML = ''


    voices.forEach((voice, index) => {
        const option = document.createElement("option")
        option.value = index
        option.textContent = `${voice.name}`

        selectedVoice.appendChild(option)
    })
    // console.log(voices)

}

speechSynthesis.onvoiceschanged = loadVoices
loadVoices()



function textTovoice() {

    const value = inputText.value.trim()

    if (value !== '' && ('speechSynthesis' in window)) {

        const utterance = new SpeechSynthesisUtterance(value)

        utterance.rate = 1;  // Speed (0.1 to 10)
        utterance.pitch = 1; // Pitch (0 to 2)
        utterance.volume =  Number(volume.value) || 0.7 // Volume (0 to 1)
        utterance.lang = 'en-US'

        const voice = voices[selectedVoice.value]
        console.log(selectedVoice.value)
        if (voice) {
            utterance.voice = voice
            utterance.lang = voice.lang
        }

        speechSynthesis.cancel()
        speechSynthesis.speak(utterance)
    } else {
        alert(' Something went wrong!');

    }
}



selectedVoice.addEventListener('change', () => {
    textTovoice()
})


volume.addEventListener('change', () => {
    textTovoice()
})



inputText.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        textTovoice()
    }
})
convertorBtn.addEventListener('click', textTovoice)
stopBtn.addEventListener('click', ()=>{
    speechSynthesis.cancel()
})