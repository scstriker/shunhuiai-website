
//手机导航菜单
jQuery(document).ready(function ($) {
    var menu_ul = $("#m_nav ul");
    $("#m_nav span").click(function () {
        menu_ul.toggle();
    });
    $("#m_nav .logo").click(function () {
        menu_ul.toggle();
    });
});











