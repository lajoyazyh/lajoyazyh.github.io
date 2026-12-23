(function() {
  // ============ 1. 数据 ============
  // type: home / study / travel
  // cityName 必须与 GeoJSON 中 properties.name 完全一致（DataV：地级市/直辖市/特别行政区）
  // province: 中国大陆省级 adcode；港澳台用 810000/820000/710000；境外用国家代码
  var blogLocationIdsByCity = {
    '扬州市': 'cn-jiangsu-yangzhou', '南京市': 'cn-jiangsu-nanjing', '苏州市': 'cn-jiangsu-suzhou',
    '香港特别行政区': 'cn-hong-kong', '澳门特别行政区': 'cn-macau',
    '无锡市': 'cn-jiangsu-wuxi', '常州市': 'cn-jiangsu-changzhou', '镇江市': 'cn-jiangsu-zhenjiang',
    '淮安市': 'cn-jiangsu-huaian', '盐城市': 'cn-jiangsu-yancheng', '南通市': 'cn-jiangsu-nantong',
    '泰州市': 'cn-jiangsu-taizhou', '秦皇岛市': 'cn-hebei-qinhuangdao',
    '芜湖市': 'cn-anhui-wuhu', '马鞍山市': 'cn-anhui-maanshan', '宣城市': 'cn-anhui-xuancheng',
    '滁州市': 'cn-anhui-chuzhou', '合肥市': 'cn-anhui-hefei', '黄山市': 'cn-anhui-huangshan',
    '杭州市': 'cn-zhejiang-hangzhou', '宁波市': 'cn-zhejiang-ningbo', '湖州市': 'cn-zhejiang-huzhou',
    '绍兴市': 'cn-zhejiang-shaoxing', '嘉兴市': 'cn-zhejiang-jiaxing', '舟山市': 'cn-zhejiang-zhoushan',
    '北京市': 'cn-beijing', '上海市': 'cn-shanghai',
    '广州市': 'cn-guangdong-guangzhou', '深圳市': 'cn-guangdong-shenzhen', '珠海市': 'cn-guangdong-zhuhai',
    '武汉市': 'cn-hubei-wuhan', '张家界市': 'cn-hunan-zhangjiajie', '青岛市': 'cn-shandong-qingdao',
    '大连市': 'cn-liaoning-dalian', '沈阳市': 'cn-liaoning-shenyang', '本溪市': 'cn-liaoning-benxi',
    '长春市': 'cn-jilin-changchun', '延边朝鲜族自治州': 'cn-jilin-yanbian',
    '长治市': 'cn-shanxi-changzhi', '西安市': 'cn-shaanxi-xian',
    '兰州市': 'cn-gansu-lanzhou', '张掖市': 'cn-gansu-zhangye', '酒泉市': 'cn-gansu-jiuquan',
    '嘉峪关市': 'cn-gansu-jiayuguan', '西宁市': 'cn-qinghai-xining',
    '海南藏族自治州': 'cn-qinghai-hainan', '海西蒙古族藏族自治州': 'cn-qinghai-haixi',
    '서울특별시': 'kr-seoul', '인천광역시': 'kr-incheon', '부산광역시': 'kr-busan',
    '제주특별자치도': 'kr-jeju'
  };
  var blogLocationIdsByTitle = {
    '延吉': 'cn-jilin-yanbian-yanji',
    '济州市': 'kr-jeju-jeju',
    '西归浦市': 'kr-jeju-seogwipo'
  };
  var places = [
    // ===== 家乡 =====
    { type: 'home', lat: 32.39, lng: 119.42, title: '🏠 扬州', titleEn: 'Yangzhou', cityName: '扬州市', province: '320000' },

    // ===== 求学 =====
    { type: 'study', lat: 32.06, lng: 118.78, title: '🎓 南京', titleEn: 'Nanjing', 
      cityName: '南京市', province: '320000' 
    },
    { type: 'study', lat: 31.37, lng: 120.66, title: '🎓 苏州', titleEn: 'Suzhou', 
      cityName: '苏州市', province: '320000' 
    },
    { type: 'study', lat: 22.30, lng: 114.26, title: '🎓 香港', titleEn: 'Hong Kong', 
      cityName: '香港特别行政区', province: '810000', country: 'HK' 
    },

    // ===== 旅行：中国大陆 =====

    // 江苏
    { type: 'travel', lat: 31.49, lng: 120.30, title: '无锡', titleEn: 'Wuxi', cityName: '无锡市', province: '320000' },
    { type: 'travel', lat: 31.77, lng: 120.00, title: '常州', titleEn: 'Changzhou', cityName: '常州市', province: '320000' },
    { type: 'travel', lat: 32.19, lng: 119.45, title: '镇江', titleEn: 'Zhenjiang', cityName: '镇江市', province: '320000' },
    { type: 'travel', lat: 33.50, lng: 119.02, title: '淮安', titleEn: "Huai'an", cityName: '淮安市', province: '320000' },
    { type: 'travel', lat: 33.35, lng: 120.16, title: '盐城', titleEn: 'Yancheng',
      cityName: '盐城市', province: '320000'
    },
    { type: 'travel', lat: 32.29, lng: 120.87, title: '南通（如东、如皋）', titleEn: 'Nantong (Rudong & Rugao)',
      cityName: '南通市', province: '320000', blogLocationId: 'cn-jiangsu-nantong'
    },
    { type: 'travel', lat: 32.46, lng: 119.91, title: '泰州', titleEn: 'Taizhou', cityName: '泰州市', province: '320000' },
    // 安徽
    { type: 'travel', lat: 31.33, lng: 118.38, title: '芜湖', titleEn: 'Wuhu', cityName: '芜湖市', province: '340000' },
    { type: 'travel', lat: 31.68, lng: 118.51, title: '马鞍山', titleEn: "Ma'anshan", 
      cityName: '马鞍山市', province: '340000' 
    },
    { type: 'travel', lat: 30.95, lng: 118.76, title: '宣城', titleEn: 'Xuancheng', cityName: '宣城市', province: '340000' },
    { type: 'travel', lat: 32.30, lng: 118.31, title: '滁州', titleEn: 'Chuzhou', cityName: '滁州市', province: '340000' },
    { type: 'travel', lat: 31.82, lng: 117.23, title: '合肥', titleEn: 'Hefei', cityName: '合肥市', province: '340000' },
    { type: 'travel', lat: 29.72, lng: 118.33, title: '黄山', titleEn: 'Huangshan', cityName: '黄山市', province: '340000' },
    // 浙江
    { type: 'travel', lat: 30.27, lng: 120.15, title: '杭州', titleEn: 'Hangzhou', cityName: '杭州市', province: '330000' },
    { type: 'travel', lat: 29.87, lng: 121.55, title: '宁波', titleEn: 'Ningbo', cityName: '宁波市', province: '330000' },
    { type: 'travel', lat: 30.87, lng: 120.10, title: '湖州', titleEn: 'Huzhou', cityName: '湖州市', province: '330000' },
    { type: 'travel', lat: 30.00, lng: 120.58, title: '绍兴', titleEn: 'Shaoxing', cityName: '绍兴市', province: '330000' },
    { type: 'travel', lat: 30.77, lng: 120.76, title: '嘉兴', titleEn: 'Jiaxing', cityName: '嘉兴市', province: '330000' },
    { type: 'travel', lat: 29.95, lng: 122.10, title: '舟山', titleEn: 'Zhoushan', 
      cityName: '舟山市', province: '330000' 
    },
    // 直辖市
    { type: 'travel', lat: 39.90, lng: 116.40, title: '北京', titleEn: 'Beijing',
      cityName: '北京市', province: '110000'
    },
    { type: 'travel', lat: 31.23, lng: 121.47, title: '上海', titleEn: 'Shanghai',
      cityName: '上海市', province: '310000'
    },
    // 河北
    { type: 'travel', lat: 39.94, lng: 119.60, title: '秦皇岛', titleEn: 'Qinhuangdao',
      cityName: '秦皇岛市', province: '130000'
    },
    // 粤港澳
    { type: 'travel', lat: 23.13, lng: 113.26, title: '广州', titleEn: 'Guangzhou', cityName: '广州市', province: '440000' },
    { type: 'travel', lat: 22.55, lng: 114.06, title: '深圳', titleEn: 'Shenzhen', cityName: '深圳市', province: '440000' },
    { type: 'travel', lat: 22.20, lng: 113.55, title: '澳门', titleEn: 'Macau', cityName: '澳门特别行政区', province: '820000', country: 'MO' },
    { type: 'travel', lat: 22.28, lng: 113.58, title: '珠海', titleEn: 'Zhuhai', cityName: '珠海市', province: '440000' },
    // 湖北
    { type: 'travel', lat: 30.59, lng: 114.31, title: '武汉', titleEn: 'Wuhan', 
      cityName: '武汉市', province: '420000' 
    },
    // 湖南
    { type: 'travel', lat: 29.117, lng: 110.479, title: '张家界', titleEn: 'Zhangjiajie', 
      cityName: '张家界市', province: '430000' 
    },
    // 山东
    { type: 'travel', lat: 36.07, lng: 120.38, title: '青岛', titleEn: 'Qingdao', cityName: '青岛市', province: '370000' },
    // 辽宁
    { type: 'travel', lat: 38.91, lng: 121.60, title: '大连', titleEn: 'Dalian', 
      cityName: '大连市', province: '210000' 
    },
    { type: 'travel', lat: 41.80, lng: 123.43, title: '沈阳', titleEn: 'Shenyang', cityName: '沈阳市', province: '210000' },
    { type: 'travel', lat: 41.30, lng: 123.77, title: '本溪', titleEn: 'Benxi', 
      cityName: '本溪市', province: '210000' 
    },
    // 吉林
    { type: 'travel', lat: 43.88, lng: 125.32, title: '长春', titleEn: 'Changchun', cityName: '长春市', province: '220000' },
    { type: 'travel', lat: 42.89, lng: 129.51, title: '延吉', titleEn: 'Yanji (Yanbian Korean Autonomous Prefecture)', 
      cityName: '延边朝鲜族自治州', province: '220000' 
    },
    // 山西
    { type: 'travel', lat: 36.1954, lng: 113.1163, title: '长治', titleEn: 'Changzhi', 
      cityName: '长治市', province: '140000' 
    },
    // 陕西
    { type: 'travel', lat: 34.26, lng: 108.94, title: '西安', titleEn: "Xi'an", cityName: '西安市', province: '610000' },
    // 甘肃
    { type: 'travel', lat: 36.06, lng: 103.83, title: '兰州', titleEn: 'Lanzhou', 
      cityName: '兰州市', province: '620000' 
    },
    { type: 'travel', lat: 38.93, lng: 100.45, title: '张掖', titleEn: 'Zhangye', 
      cityName: '张掖市', province: '620000' 
    },
    { type: 'travel', lat: 39.74, lng: 98.49, title: '酒泉', titleEn: 'Jiuquan', 
      cityName: '酒泉市', province: '620000' 
    },
    { type: 'travel', lat: 39.7721, lng: 98.2888, title: '嘉峪关', titleEn: 'Jiayuguan', 
      cityName: '嘉峪关市', province: '620000' 
    },
    // 青海
    { type: 'travel', lat: 36.62, lng: 101.78, title: '西宁', titleEn: 'Xining', 
      cityName: '西宁市', province: '630000' 
    },
    { type: 'travel', lat: 36.57, lng: 100.49, title: '海南藏族自治州（青海湖）', titleEn: 'Hainan Tibetan Autonomous Prefecture (with Qinghai Lake)', 
      cityName: '海南藏族自治州', province: '630000' 
    },
    { type: 'travel', lat: 36.72, lng: 99.08, title: '海西蒙古族藏族自治州（茶卡盐湖）', titleEn: 'Haixi Mongol and Tibetan Autonomous Prefecture (with Chaka Salt Lake)', 
      cityName: '海西蒙古族藏族自治州', province: '630000' 
    },

    // ===== 旅行：韩国 ===== (cityName 与 southkorea-maps GeoJSON 的 properties.name 一致，韩文)
    { type: 'travel', lat: 37.56, lng: 126.98, title: '首尔', titleEn: 'Seoul', 
      cityName: '서울특별시', country: 'KR' 
    },
    { type: 'travel', lat: 37.46, lng: 126.71, title: '仁川', titleEn: 'Incheon', 
      cityName: '인천광역시', country: 'KR' 
    },
    { type: 'travel', lat: 35.17, lng: 129.07, title: '釜山', titleEn: 'Busan', 
      cityName: '부산광역시', country: 'KR' 
    },
    // 济州特别自治道包含济州市和西归浦市两个城市
    { type: 'travel', lat: 33.52, lng: 126.53, title: '济州市', titleEn: 'Jeju-si', 
      cityName: '제주특별자치도', country: 'KR' 
    },
    { type: 'travel', lat: 33.25, lng: 126.56, title: '西归浦市', titleEn: 'Seogwipo-si', cityName: '제주특별자치도', country: 'KR' }
  ];

  var colors = { home: '#e74c3c', study: '#3b82f6', travel: '#10b981' };

  // ============ 2. 加载 Leaflet 与聚合插件 ============
  function addStylesheet(href) {
    var link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = href;
    document.head.appendChild(link);
  }

  function addScript(src, onload, onerror) {
    var script = document.createElement('script');
    script.src = src;
    script.onload = onload;
    script.onerror = onerror;
    document.head.appendChild(script);
  }

  addStylesheet('https://unpkg.com/leaflet@1.9.4/dist/leaflet.css');
  addStylesheet('https://unpkg.com/leaflet.markercluster@1.5.3/dist/MarkerCluster.css');
  addStylesheet('https://unpkg.com/leaflet.markercluster@1.5.3/dist/MarkerCluster.Default.css');

  addScript('https://unpkg.com/leaflet@1.9.4/dist/leaflet.js', function() {
    addScript(
      'https://unpkg.com/leaflet.markercluster@1.5.3/dist/leaflet.markercluster.js',
      initMap,
      initMap
    );
  });

  // ============ 3. 主初始化 ============
  function initMap() {
    var map = L.map('footprint-map', {
      center: [33, 112],
      zoom: 5,
      zoomControl: true,
      scrollWheelZoom: true
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 18
    }).addTo(map);

    // 两个图层组，便于一键切换。地点密集时自动收拢为数量标记。
    var markerLayer = L.markerClusterGroup ? L.markerClusterGroup({
      maxClusterRadius: 44,
      showCoverageOnHover: false,
      spiderfyOnMaxZoom: false,
      disableClusteringAtZoom: 11,
      iconCreateFunction: function(cluster) {
        var count = cluster.getChildCount();
        var size = count >= 100 ? 44 : count >= 10 ? 40 : 36;
        return L.divIcon({
          html: '<span>' + count + '</span>',
          className: 'footprint-cluster',
          iconSize: [size, size]
        });
      }
    }) : L.layerGroup();
    var regionLayer = L.layerGroup();

    buildMarkers(markerLayer);
    buildRegions(regionLayer);

    // 默认显示区域填色视图。
    regionLayer.addTo(map);

    // ============ 4. 视图切换按钮控件 ============
    var ViewSwitcher = L.Control.extend({
      options: { position: 'topright' },
      onAdd: function() {
        var container = L.DomUtil.create('div', 'footprint-view-switcher leaflet-bar');
        container.innerHTML =
          '<button type="button" data-view="region" class="fv-btn active" data-zh="🗺️ 区域填色" data-en="🗺️ Regions">🗺️ 区域填色</button>' +
          '<button type="button" data-view="marker" class="fv-btn" data-zh="📍 标记点" data-en="📍 Markers">📍 标记点</button>';

        // Update button texts based on language
        function updateButtonTexts() {
          var currentLang = localStorage.getItem('site-lang-preference') || 'zh';
          var buttons = container.querySelectorAll('[data-view]');
          buttons.forEach(function(btn) {
            var zhText = btn.getAttribute('data-zh');
            var enText = btn.getAttribute('data-en');
            if (zhText && enText) {
              btn.textContent = currentLang === 'en' ? enText : zhText;
            }
          });
        }

        // Initialize button texts
        setTimeout(updateButtonTexts, 100);

        // Listen for language changes
        var originalShowLang = window.showLang;
        window.showLang = function(lang) {
          if (originalShowLang) originalShowLang(lang);
          setTimeout(updateButtonTexts, 50);
        };

        // 阻止地图拖动/缩放干扰
        L.DomEvent.disableClickPropagation(container);
        L.DomEvent.disableScrollPropagation(container);

        container.addEventListener('click', function(e) {
          var btn = e.target.closest('button[data-view]');
          if (!btn) return;
          var view = btn.getAttribute('data-view');
          // 切换按钮高亮
          container.querySelectorAll('.fv-btn').forEach(function(b) { b.classList.remove('active'); });
          btn.classList.add('active');
          // 切换图层
          if (view === 'region') {
            map.removeLayer(markerLayer);
            regionLayer.addTo(map);
          } else {
            map.removeLayer(regionLayer);
            markerLayer.addTo(map);
          }
        });
        return container;
      }
    });
    map.addControl(new ViewSwitcher());
  }

  // ============ 5. 标记点视图 ============
  function buildMarkers(layer) {
    places.forEach(function(p) {
      // 所有地点使用相同外径；颜色区分家乡、求学和旅行，而非大小。
      var marker = L.marker([p.lat, p.lng], {
        icon: L.divIcon({
          className: 'footprint-place-marker footprint-place-marker--' + p.type,
          html: '<span></span>',
          iconSize: [18, 18],
          iconAnchor: [9, 9],
          popupAnchor: [0, -10]
        })
      });
      
      // Display title with English translation if available
      var displayTitle = p.titleEn ? (p.title + ' <span style="color:#999;font-weight:normal;font-size:0.9em;">(' + p.titleEn + ')</span>') : p.title;
      
      marker.bindPopup(
        '<h4 style="color:#333;margin:0;">' + displayTitle + '</h4>' +
        locationBlogLink(p)
      );
      layer.addLayer(marker);
    });
  }

  // ============ 6. 区域填色视图 ============
  function buildRegions(layer) {
    var typePriority = { home: 3, study: 2, travel: 1 };
    function pickType(a, b) { return typePriority[a] >= typePriority[b] ? a : b; }

    // cityMap[cityName] = { type, title, titleEn, blogLocationId }
    var cnByProvince = {};
    var krCities = {};

    function upsert(map, key, p) {
      if (map[key]) {
        map[key].type = pickType(map[key].type, p.type);
      } else {
        // 韩国 title 后面附上韩文原名，便于辨认
        var titleText = (p.country === 'KR') ? (p.title + '（' + p.cityName + '）') : p.title;
        map[key] = {
          type: p.type,
          title: titleText,
          titleEn: p.titleEn,
          blogLocationId: getBlogLocation(p)
        };
      }
    }

    places.forEach(function(p) {
      if (p.country === 'KR') {
        upsert(krCities, p.cityName, p);
      } else if (p.province) {
        if (!cnByProvince[p.province]) cnByProvince[p.province] = {};
        upsert(cnByProvince[p.province], p.cityName, p);
      }
    });

    var directMunicipalities = ['110000', '120000', '310000', '500000', '810000', '820000'];

    Object.keys(cnByProvince).forEach(function(adcode) {
      var cityMap = cnByProvince[adcode];

      if (directMunicipalities.indexOf(adcode) >= 0) {
        var onlyKey = Object.keys(cityMap)[0];
        var entry = cityMap[onlyKey];
        fetch('/data/geojson/' + adcode + '.json')
          .then(function(r) { return r.json(); })
          .then(function(geo) {
            L.geoJSON(geo, {
              style: regionStyle(entry.type),
              onEachFeature: bindRegionPopup(entry)
            }).addTo(layer);
          })
          .catch(function(err) { console.warn('Failed to load region', adcode, err); });
        return;
      }

      fetch('/data/geojson/' + adcode + '_full.json')
        .then(function(r) { return r.json(); })
        .then(function(geo) {
          var filtered = {
            type: 'FeatureCollection',
            features: geo.features.filter(function(f) {
              return cityMap.hasOwnProperty(f.properties.name);
            })
          };
          L.geoJSON(filtered, {
            style: function(f) { return regionStyle(cityMap[f.properties.name].type); },
            onEachFeature: function(f, l) {
              bindRegionPopup(cityMap[f.properties.name])(f, l);
            }
          }).addTo(layer);
        })
        .catch(function(err) { console.warn('Failed to load region', adcode, err); });
    });

    if (Object.keys(krCities).length > 0) {
      fetch('/data/geojson/skorea-provinces-2018-geo.json')
        .then(function(r) { return r.json(); })
        .then(function(geo) {
          var filtered = {
            type: 'FeatureCollection',
            features: geo.features.filter(function(f) {
              return krCities.hasOwnProperty(f.properties.name);
            })
          };
          L.geoJSON(filtered, {
            style: function(f) { return regionStyle(krCities[f.properties.name].type); },
            onEachFeature: function(f, l) {
              bindRegionPopup(krCities[f.properties.name])(f, l);
            }
          }).addTo(layer);
        })
        .catch(function(err) { console.warn('Failed to load Korea regions', err); });
    }
  }

  function regionStyle(type) {
    return {
      fillColor: colors[type],
      weight: 1,
      opacity: 1,
      color: '#ffffff',
      fillOpacity: 0.55
    };
  }

  function getBlogLocation(place) {
    var title = String(place.title || '').replace(/^(?:🏠|🎓)\s*/, '');
    return place.blogLocationId || blogLocationIdsByTitle[title] || blogLocationIdsByCity[place.cityName] || '';
  }

  function locationBlogLink(place) {
    var location = getBlogLocation(place);
    if (!location) return '';
    return '<p style="margin:8px 0 0;"><a href="/blog/?location=' + encodeURIComponent(location) + '">此地相关文章 / Posts from this place</a></p>';
  }

  function bindRegionPopup(entry) {
    return function(feature, layer) {
      // Display title with English translation if available
      var displayTitle = entry.titleEn ? (entry.title + ' <span style="color:#999;font-weight:normal;font-size:0.9em;">(' + entry.titleEn + ')</span>') : entry.title;
      
      layer.bindPopup(
        '<h4 style="color:#333;margin:0;">' + displayTitle + '</h4>' +
        locationBlogLink(entry)
      );
      layer.on('mouseover', function() { layer.setStyle({ fillOpacity: 0.8 }); });
      layer.on('mouseout', function() { layer.setStyle({ fillOpacity: 0.55 }); });
    };
  }
})();
