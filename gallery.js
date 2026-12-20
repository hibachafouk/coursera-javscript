function upDate(previewPic) {
  // 1. Verify the event triggers and inspect the hovered image element
  console.log("upDate triggered");
  console.log("alt:", previewPic.alt);
  console.log("src:", previewPic.src);

  // 2. Select the preview container element (#image)
  const displayBox = document.getElementById("image");

  // 3. Update the text to match the hovered image's alt text
  displayBox.textContent = previewPic.alt;

  // 4. Update the background image URL using template literals
  displayBox.style.backgroundImage = `url('${previewPic.src}')`;
}

function undo() {
  // Select the preview container element (#image)
  const displayBox = document.getElementById("image");

  // 1. Reset background-image back to empty url('')
  displayBox.style.backgroundImage = "url('')";

  // 2. Reset text back to the original prompt
  displayBox.textContent = "Hover over an image below to display here.";
}