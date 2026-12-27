function initThebelab() {
  let activateButton = document.getElementById("thebelab-activate-button");
  if (activateButton.classList.contains("thebelab-active")) {
    return;
  }

  // The code marker is nested inside the input. Move the whole cell
  // input before its output so Thebe can associate the two.
  for (const code of document.querySelectorAll(".thebelab-below")) {
    const input = code.closest(".cell_input");
    if (!input) continue;
    const output = input.previousElementSibling;
    if (output && output.classList.contains("cell_output")) {
      input.parentNode.insertBefore(input, output);
    }
  }

  thebelab.bootstrap();
  activateButton.classList.add("thebelab-active");
}
