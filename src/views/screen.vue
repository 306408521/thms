<template>
  <div>
    <div id="container"></div>
  </div>
</template>

<script>
  import AMapLoader from '@amap/amap-jsapi-loader';
  import {
    Icon
  } from 'element-ui';
  var mapObj = null;
  var vue = null;
  export default {
    data() {
      return {
        lnglat:[]
      };
    },
    mounted() {
      vue = this;
      //初始化地图
      this.initMap();
    },
    methods: {
      //初始化地图
      initMap() {
        AMapLoader.load({
          key: "a79b254d20123a9a47e95c82159f4ca3", // 申请好的Web端开发者Key，首次调用 load 时必填
          version: "2.0", // 指定要加载的 JSAPI 的版本，缺省时默认为 1.4.15
          plugins: [],
          //   AMapUI: {
          //     version: "1.1",
          //     plugins: []
          //   },
        }).then((AMap) => {
          mapObj = new AMap.Map("container", { //设置地图容器id
            // pitch:75, // 地图俯仰角度，有效范围 0 度- 83 度
            viewMode: "3D", //是否为3D地图模式
            zoom: 16, //初始化地图级别
            center: [120.894291, 31.980171], //初始化地图中心点位置
          });
          mapObj.on('complete', function () {
            //设置样式
            mapObj.setMapStyle('amap://styles/blue');
            // //加载控件
            //vue.loadControl();
            //添加右键菜单
            //vue.addContextMenu();
            // //加载标注
            vue.addMark();
            //绘制线
            vue.drawLine();
          })
          mapObj.on('click',function(e)
          {
            vue.lnglat=e.lnglat;
          })
        }).catch(e => {})
      },
      //加载控件
      loadControl() {
        //加载比例控件
        mapObj.plugin(["AMap.Scale"], function () {
          var scaleBar = new AMap.Scale()
          mapObj.addControl(scaleBar);
        });
        //加载工具条
        mapObj.plugin(["AMap.ToolBar"], function () {
          //加载工具条
          var tool = new AMap.ToolBar();
          mapObj.addControl(tool);
        });
        //加载控制条
        mapObj.plugin(["AMap.ControlBar"], function () {
          var controlBar = new AMap.ControlBar()
          mapObj.addControl(controlBar)
        });
        //地图类型
        mapObj.plugin(["AMap.MapType"], function () {
          //地图类型切换
          var type = new AMap.MapType({
            defaultType: 0,
          });
          mapObj.addControl(type);
        });
      },
      //添加右键菜单
      addContextMenu() {
        var contextMenu = new AMap.ContextMenu();
        //右键放大
        contextMenu.addItem("放大一级", function () {
          mapObj.zoomIn();
        }, 0);
        //右键缩小
        contextMenu.addItem("缩小一级", function () {
          mapObj.zoomOut();
        }, 1);

        mapObj.on('rightclick', function (e) {
          contextMenu.open(mapObj, e.lnglat);
        });
      },
      //添加标注
      addMark() {
        var marker = new AMap.Marker({
          position: new AMap.LngLat(120.894291, 31.980171),
          title: '南通',
          label:'测试'
        });

        marker.on('click', function (obj) {})
        marker.on('mouseover',function(obj)
        {
           
        })
        marker.on('mouseout',function(obj)
        {
          
        })
        mapObj.add(marker);
      },
      //绘制线路
      drawLine() {
        var path = [
          [116.362209, 39.887487],
          [116.422897, 39.878002],
          [116.372105, 39.90651],
          [116.428945, 39.89663]
        ];
        var polyline = new AMap.Polyline({
          path: path,
          isOutline: true,
          outlineColor: '#ffeeff',
          borderWeight: 3,
          strokeColor: "#3366FF",
          strokeOpacity: 1,
          strokeWeight: 6,
          // 折线样式还支持 'dashed'
          strokeStyle: "solid",
          // strokeStyle是dashed时有效
          strokeDasharray: [10, 5],
          lineJoin: 'round',
          lineCap: 'round',
          zIndex: 50,
        })
        mapObj.add([polyline]);
      }
    }
  }

</script>

<style lang="scss">
  body {}

  #container {
    padding: 0px;
    margin: 20px;
    width: 60%;
    height: 600px;
  }

</style>
