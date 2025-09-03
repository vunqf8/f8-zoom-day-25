const $ = document.querySelector.bind(document);
const $$ = document.querySelectorAll.bind(document);

const checkAll = $("#check-all");
const checkboxItems = $$(".checkbox-item");
const selectCount = $(".selected-count");

function handleChangeTable() {
  const total = checkboxItems.length;
  const checkedCount = Array.from(checkboxItems).filter(
    (cb) => cb.checked
  ).length;

  if (checkedCount === 0) {
    checkAll.checked = false;
    checkAll.indeterminate = false;
  } else if (checkedCount === total) {
    checkAll.checked = true;
    checkAll.indeterminate = false;
  } else {
    checkAll.checked = false;
    checkAll.indeterminate = true;
  }

  selectCount.textContent = `Selected: ${checkedCount}`;
}

checkAll.addEventListener("change", () => {
  checkboxItems.forEach((cb) => (cb.checked = checkAll.checked));

  checkAll.indeterminate = false;

  selectCount.textContent = `Selected: ${
    checkAll.checked ? checkboxItems.length : 0
  }`;
});

checkboxItems.forEach((cb) => {
  cb.addEventListener("change", handleChangeTable);
});
