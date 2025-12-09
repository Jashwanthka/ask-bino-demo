// Ask Bino Demo - static frontend
const SUGGESTIONS = [
  "What are the top restaurants near me?",
  "Give me the best budget smartphones under ₹15,000",
  "How to apply for a government scholarship in Karnataka?",
  "Show nearby accredited English-speaking schools",
  "What is the fastest route to Whitefield from MG Road?",
  "Recommend weekend activities in Bangalore",
  "How to pay my electricity bill online?",
  "What documents needed for a new PAN card?",
  "How to start a small food business in my area?",
  "Find upcoming tech meetups this month in Bangalore"
];

const whatsappNumber = "918762192191"; // change if Bino uses another number
 // +91 8762192191 -> change if needed
const suggestionsList = document.getElementById("suggestionsList");
const searchInput = document.getElementById("search");
const sendBtn = document.getElementById("sendBtn");
const trySamples = document.getElementById("trySamples");

function renderSuggestions(filter=""){
  suggestionsList.innerHTML = "";
  const filtered = SUGGESTIONS.filter(s => s.toLowerCase().includes(filter.toLowerCase()));
  if(filtered.length === 0){
    const no = document.createElement("div");
    no.className = "suggestion";
    no.innerHTML = '<div class="text">No suggestions found. Type your own question.</div>';
    suggestionsList.appendChild(no);
    return;
  }
  filtered.forEach((s, idx) => {
    const div = document.createElement("div");
    div.className = "suggestion";
    div.innerHTML = `<div class="text" contenteditable="false" data-idx="${idx}">${s}</div>
      <div class="controls">
        <button class="edit">Edit</button>
        <button class="use">Use</button>
      </div>`;
    suggestionsList.appendChild(div);
    // attach events
    const editBtn = div.querySelector(".edit");
    const useBtn = div.querySelector(".use");
    const textDiv = div.querySelector(".text");
    editBtn.addEventListener("click", ()=> {
      textDiv.contentEditable = textDiv.contentEditable === "true" ? "false" : "true";
      textDiv.focus();
      editBtn.textContent = textDiv.contentEditable === "true" ? "Save" : "Edit";
    });
    useBtn.addEventListener("click", ()=> {
      searchInput.value = textDiv.textContent.trim();
      window.scrollTo({top:0, behavior:"smooth"});
    });
  });
}

searchInput.addEventListener("input", (e)=> {
  renderSuggestions(e.target.value);
});

sendBtn.addEventListener("click", ()=> {
  const text = searchInput.value.trim();
  if(!text){
    alert("Please type a message or pick a suggestion first.");
    return;
  }
  const encoded = encodeURIComponent(text);
  // wa.me link
  const url = `https://wa.me/${whatsappNumber}?text=${encoded}`;
  window.open(url, "_blank");
});

trySamples.addEventListener("click", ()=> {
  // Focus and show suggestions
  searchInput.focus();
  renderSuggestions("");
  // scroll to suggestions
  setTimeout(()=> {
    const top = suggestionsList.getBoundingClientRect().top + window.pageYOffset - 40;
    window.scrollTo({top, behavior:"smooth"});
  }, 200);
});

// initial render
renderSuggestions();
