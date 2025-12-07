jQuery("#js-toggleMenu").on("click", function() {
    jQuery(this).next().slideToggle();
});

// jQuery("#page-top").on("click", function() {
//     jQuery("html, body").animate({scrollTop: 0 }, 500);
// })

// jQuery("#page-top").fadeIn(300);

// jQuery("#page-top").fadeOut(300);
// 上記のコメントをまとめてコードを修正したものが以下
jQuery(function() {
    var topBtn = $('#page-top');
// スクロールして80pxを超えたらボタンが表示される
    $(window).scroll(function() {
        if ($(this).scrollTop() > 80) {
            topBtn.fadeIn(300);
        } else {
            topBtn.fadeOut(300);
        }
    });
// ボタンクリックでスムーズにページトップへ戻る
    topBtn.click(function(e) {
        e.preventDefault();
        $('html, body').animate({scrollTop: 0}, 500);
    });
}) ;

jQuery(function() {
    $(".modal-img").click(function() {
        var src = $(this).attr("src");
        $("#modalImage").attr(src, src);
        $("#overlay, #modal").fadeIn();
    });
// 閉じる処理（×ボタン　or　背景クリック）
    $("#closeModal, #overlay").click(function() {
    $("#overlay, #modal").fadeOut();
   });
});