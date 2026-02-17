// make the progressbar jquery ui element
$('#myprogress1').progressbar(
  {
    value:56,
    max:100
  }
);

// attach an anonymous (unnamed) function to the click event of #mybutton1
$("#mybutton1").click(
  // define a code block inside an unnamed function to allow jquery to run that block of code when click
  function() {
    // call jquery ui's progressbar() method an update the value
    $('#myprogress1').progressbar('value', 90);
  }
);