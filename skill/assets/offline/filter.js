const input = document.getElementById("filter");
const message = document.getElementById("matches");
const groups = [...document.querySelectorAll(".group")];

function search() {
  const term = input.value.trim().toLocaleLowerCase();
  let count = 0;
  for (const group of groups) {
    let groupCount = 0;
    for (const card of group.querySelectorAll(".item")) {
      const match = card.textContent.toLocaleLowerCase().includes(term);
      card.hidden = !match;
      if (match) groupCount += 1;
    }
    group.hidden = groupCount === 0;
    count += groupCount;
  }
  message.textContent = term ? "匹配 " + count + " 项" : "";
}

input.addEventListener("input", search);
