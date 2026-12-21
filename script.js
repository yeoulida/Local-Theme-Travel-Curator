$(function(){

    /* ===== 이번 주 추천 코스: 카드 사진 슬라이드 ===== */
    $('.card-img').each(function(i){
        var $list = $(this).find('.card-img-list');
        var total = $list.children('li').length;
        var index = 0;

        function next(){
            index = (index + 1) % total;
            $list.css('transform', 'translateX(' + (-100 * index) + '%)');
        }

        setTimeout(function(){
            setInterval(next, 3000);
        }, i * 1000);
    });


    /* ===== 예산별 코스: 장소 데이터 ===== */
    var courseData = {
        '5': [
            { name: '오동도',              desc: '동백숲 산책', lat: 34.744662, lng: 127.766484 },
            { name: '이순신광장',          desc: '광장 구경',   lat: 34.739513, lng: 127.736016 },
            { name: '봉산동 게장백반거리',  desc: '로컬 맛집',   lat: 34.733812, lng: 127.721016 },
            { name: '돌산공원',            desc: '야경',       lat: 34.730463, lng: 127.739672 }
        ],
        '10': [
            { name: '해상케이블카 (돌산정류장)', desc: '오전 액티비티', lat: 34.730563, lng: 127.741578 },
            { name: '봉산동 게장백반거리',      desc: '점심 맛집',    lat: 34.733812, lng: 127.721016 },
            { name: '오동도',                  desc: '오후 산책',    lat: 34.744662, lng: 127.766484 },
            { name: '낭만포차거리',             desc: '저녁·야경',    lat: 34.736413, lng: 127.749328 }
        ],
        '20': [
            { name: '아그리나 요트투어 (이순신마리나)', desc: '선셋 요트',  lat: 34.744012, lng: 127.672641 },
            { name: '여수정쿡',                      desc: '오션뷰 디너', lat: 34.746263, lng: 127.671547 },
            { name: '낭만포차거리',                   desc: '야경',       lat: 34.736413, lng: 127.749328 }
        ]
    };

    var maps = {};   // 만든 지도 기억

    /* ===== 지도 그리기 ===== */
    function drawMap(budget){
        if (maps[budget]){
            maps[budget].invalidateSize();
            return;
        }

        var el = $('.budget-course[data-budget="' + budget + '"] .course-map')[0];
        if (!el) return;   // 지도 칸이 없으면 멈추기 (에러 방지)

        var places = courseData[budget];
        var map = L.map(el, { scrollWheelZoom: false });

        L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
          maxZoom: 19,
          attribution: '&copy; OpenStreetMap contributors'
        }).addTo(map);

        var path = [];
        places.forEach(function(p, i){
            var pos = [p.lat, p.lng];
            path.push(pos);

            var icon = L.divIcon({
                className: '',
                html: '<div class="map-pin">' + (i + 1) + '</div>',
                iconSize: [32, 32],
                iconAnchor: [16, 16]
            });
            L.marker(pos, { icon: icon }).addTo(map)
                .bindPopup('<b>' + (i + 1) + '. ' + p.name + '</b><br>' + p.desc);
        });

        L.polyline(path, { color: '#ff8a50', weight: 4, dashArray: '8 8' }).addTo(map);
        map.fitBounds(path, { padding: [30, 30] });

        maps[budget] = map;
    }

    /* ===== 예산 카드 클릭 ===== */
    $('.budget-card').on('click', function(){
    var budget = String($(this).data('budget'));

    $('.budget-card').removeClass('selected');
    $(this).addClass('selected');

    $('.budget-course').css('display', 'none');                                // 전부 숨기고
    $('.budget-course[data-budget="' + budget + '"]').css('display', 'flex');  // 짝 맞는 것만 보이기

    drawMap(budget);
});

    // 처음 열었을 때 10만원 코스 보여 주기 (원치 않으면 이 줄 삭제)
    $('.budget-card[data-budget="10"]').trigger('click');

    $(window).on('resize', function(){
    $.each(maps, function(key, map){
        map.invalidateSize();
    });
  });
});
/* 팝업 */
$(".top6").hide();
$(".title_btn").click(function(){
     $(this).next(".top6")
        .css("display", "flex")
        .hide()
        .fadeIn();
});
$(".close").click(function(){
    $(this).closest(".top6").fadeOut();
});
