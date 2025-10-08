function showScene(id) {
  document.querySelectorAll(".scene").forEach(s => s.classList.add("hidden"));
  document.getElementById(id).classList.remove("hidden");
}

// Suara otomatis
window.onload = function() {
  let msg = new SpeechSynthesisUtterance("Selamat datang di ElectroMag Adventure! Mari belajar magnet, listrik, dan Teknologi untuk kehidupan.");
  msg.lang = "id-ID";
  speechSynthesis.speak(msg);
};

