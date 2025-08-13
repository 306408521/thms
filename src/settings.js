module.exports = {
  /**
   * 侧边栏主题 深色主题theme-dark，浅色主题theme-light
   */
  sideTheme: 'theme-dark',

  /**
   * 是否系统布局配置
   */
  showSettings: false,

  /**
   * 是否显示顶部导航
   */
  topNav: false,

  /**
   * 是否显示 tagsView
   */
  tagsView: true,

  /**
   * 是否固定头部
   */
  fixedHeader: false,

  /**
   * 是否显示logo
   */
  sidebarLogo: true,

  /**
   * 是否显示动态标题
   */
  dynamicTitle: false,

  /**
   * @type {string | array} 'production' | ['production', 'development']
   * @description Need show err logs component.
   * The default is only used in the production env
   * If you want to also use it in dev, you can pass ['production', 'development']
   */
  errorLog: 'production',
  appName:'智能控制柜恒温恒湿监控管理平台',
  url_websocket_notice:'ws://192.168.0.102:5656/ws/',
  url_collector_online:'http://223.113.8.54:9001/icon/collector.png',
  url_collector_offline:'http://223.113.8.54:9001/icon/collector_offline.png',
  url_collector_unknown:'http://223.113.8.54:9001/icon/collector_unknown.png',
  url_camera_online:'http://223.113.8.54:9001/icon/camera.png',
  url_camera_offline:'http://223.113.8.54:9001/icon/camera_offline.png',
  //报表URL
  url_report_index:'http://192.168.0.107:9528/#/aj/Zi5TMw75',
  url_report_realTimeData:'http://192.168.0.107:9528/#/aj/95fpiJuo',
  url_report_historyData:'http://192.168.0.107:9528/#/aj/srvOl1FD'
}
