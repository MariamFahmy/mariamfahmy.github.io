    let profile_picture = document.getElementById("profile");
    let smile_hover_area = document.querySelector(".mariam-profile");
    smile_hover_area.addEventListener("mouseover", (e) => {
      profile_picture.src = "images/me_smiling3.png";
    });
    smile_hover_area.addEventListener("mouseleave", (e) => {
      profile_picture.src = "images/mariam.png";
    });
