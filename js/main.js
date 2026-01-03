function highlightCol(idx) {
  document.querySelectorAll(".comparison-table tr").forEach((row) => {
    row
      .querySelectorAll("td, th")
      .forEach((cell) => cell.classList.remove("active-column"));
    if (row.cells[idx]) row.cells[idx].classList.add("active-column");
  });
}
