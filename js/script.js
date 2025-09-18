// CHECK IF J QUERY IS LOADED PROPERLY START
function isjQueryLoaded() {
  if (typeof jQuery != 'undefined') {
    console.log("jQuery is loaded and ready!");
    return true;
  } else {
    console.log("jQuery is NOT loaded.");
    return false;
  }
}
// CHECK IF J QUERY IS LOADED PROPERLY END

// TEST START
function scrollImage() {
  $(window).scroll(function() {
    var scroll_position = $(window).scrollTop() / 2;
    $("main .jumbotron section").css({
      'background-position-x' : + scroll_position + 'px',
    })
  })
}
// TEST END

// ----------------------------

/* INIT */
function init () {
  isjQueryLoaded();
  scrollImage();
  console.log("HELLO WORLD");
};

$(document).ready(init);