// ========== CONTACT FORM VALIDATION ==========
$(document).ready(function () {
  $("#contactForm").on("submit", function (e) {
    e.preventDefault();

    let name = $("#name").val().trim();
    let email = $("#email").val().trim();
    let message = $("#message").val().trim();

    if (name === "" || email === "" || message === "") {
      $("#formMessage").text("Please fill in all fields!").css("color", "red");
    } else {
      $("#formMessage")
        .text("Your message has been sent successfully!")
        .css("color", "green");
      $(this)[0].reset();
    }
  });

  // ========== REGISTRATION FORM VALIDATION ==========
  $("#registerForm").on("submit", function (e) {
    e.preventDefault();

    let fullName = $("#fullName").val().trim();
    let email = $("#emailReg").val().trim();
    let password = $("#passwordReg").val().trim();

    if (fullName === "" || email === "" || password === "") {
      $("#registerMessage").text("All fields are required!").css("color", "red");
      return;
    }

    if (password.length < 6) {
      $("#registerMessage")
        .text("Password must be at least 6 characters.")
        .css("color", "red");
      return;
    }

    $("#registerMessage")
      .text("Registration successful! Welcome to EduPro 🎓")
      .css("color", "green");
    $(this)[0].reset();
  });

  // ========== SMOOTH SCROLL ANIMATION ==========
  $("a").on("click", function (event) {
    if (this.hash !== "") {
      event.preventDefault();
      let hash = this.hash;
      $("html, body").animate(
        {
          scrollTop: $(hash).offset()?.top || 0,
        },
        800
      );
    }
  });

  // ========== SMALL ANIMATION FOR CARDS ==========
  $(".card").hover(
    function () {
      $(this).find(".card-title").fadeOut(150).fadeIn(150);
    },
    function () {}
  );
});
