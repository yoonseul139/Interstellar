$(function () {
  $(".box ul.top").on("click", function () {
    let isOn = $(this).hasClass("on"); //on이 있으면 true, on이 없으면 false

    if (isOn) {
      //isOn==true 이렇게 써도 됨
      //isOn이 true이면 이라는 뜻
      $(this).removeClass("on");
      $(this).children(".xxx").stop().slideUp();
      $(".box").stop().animate({ bottom: "80px" });
    } else {
      $(".box ul").removeClass("on");
      $(this).addClass("on");
      $(".xxx").stop().slideUp();
      $(this).children(".xxx").stop().slideDown();
      $(".box").stop().animate({ bottom: "30px" });
    }
  });
});
