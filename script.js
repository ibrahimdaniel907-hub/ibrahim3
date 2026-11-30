const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});
document.getElementById("year").textContent = new Date().getFullYear();

function previewImage(inputId, imageId) {
  const input = document.getElementById(inputId);
  const image = document.getElementById(imageId);
  input.addEventListener("change", () => {
    const file = input.files && input.files[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      alert("Please choose an image file.");
      input.value = "";
      return;
    }
    image.src = URL.createObjectURL(file);
  });
}
previewImage("profileUpload", "profilePreview");
previewImage("aboutPhotoUpload", "aboutPhotoPreview");
previewImage("projectUpload1", "projectPreview1");
previewImage("projectUpload2", "projectPreview2");
previewImage("projectUpload3", "projectPreview3");

// Contact inquiry form: prepares a message addressed to Ibrahim's email.
const inquiryForm = document.getElementById("inquiryForm");
if (inquiryForm) {
  inquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(inquiryForm);
    const name = formData.get("name").trim();
    const senderEmail = formData.get("senderEmail").trim();
    const projectType = formData.get("projectType");
    const details = formData.get("details").trim();
    const subject = encodeURIComponent(`Portfolio inquiry: ${projectType}`);
    const body = encodeURIComponent(
      `Name: ${name}\\nEmail: ${senderEmail}\\nProject Type: ${projectType}\\n\\nProject Details:\\n${details}`
    );
    window.location.href = `mailto:skyab122144@gmail.com?subject=${subject}&body=${body}`;
  });
}

const copyEmailButton = document.getElementById("copyEmail");
if (copyEmailButton) {
  copyEmailButton.addEventListener("click", async () => {
    const email = "skyab122144@gmail.com";
    try {
      await navigator.clipboard.writeText(email);
      copyEmailButton.textContent = "Copied!";
      setTimeout(() => copyEmailButton.textContent = "Copy", 1800);
    } catch {
      window.prompt("Copy this email address:", email);
    }
  });
}
