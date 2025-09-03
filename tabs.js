const tabs = document.querySelectorAll(".tab");
const contents = document.querySelectorAll(".content");

function activeTab(index) {
  // Xóa active cũ
  tabs.forEach((tab) => tab.classList.remove("active"));
  contents.forEach((content) => content.classList.remove("active"));

  //   Active tab mới
  tabs[index].classList.add("active");
  contents[index].classList.add("active");
}

// Sự kiện click
tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => {
    activeTab(index);
  });
});

// Sự kiện nhấn số
document.addEventListener("keydown", (e) => {
  if (e.key >= "1" && e.key <= tabs.length.toString()) {
    const tabIndex = parseInt(e.key) - 1;
    activeTab(tabIndex);
  }
});
