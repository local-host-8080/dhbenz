/* 导航数据：新增入口只需在对应分类的 links 里追加 { n: '名称', u: '链接' }
   分类字段：id（锚点）、name（标题）、desc（副标题）、hue（主题色）、icon（图标名）、links */
window.NAV_DATA = [
  {
    id: 'sales',
    desc: '零售与销售系统',
    name: '奔驰销售',
    hue: 'blue',
    icon: 'car',
    links: [
      { n: 'OTR+', u: 'https://otr.mercedes-benz.com.cn/' },
      { n: '星播客MBB', u: 'https://china-portal.mercedes-benz.com.cn/' },
      { n: '星平台OTL', u: 'https://otl-cn.i.mercedes-benz.com/' },
      { n: 'MMCR', u: 'https://mmcr-cn.i.mercedes-benz.com/fastlane/' },
      { n: '实名认证', u: 'https://rnr.mercedes-benz.com.cn/authLogin' },
      { n: '实名认证后台', u: 'https://rnr.mercedes-benz.com.cn/manage/home' },
      { n: 'OASIS', u: 'https://oasis.mercedes-benz.com.cn/' },
      { n: '金融通', u: 'https://mbfs-jinrongtong-prod.mercedes-benz-finance.com.cn/desktop/workqueue/' },
      { n: '金融DSS', u: 'https://dss.mercedes-benz-finance.com.cn/#/dss-website/home' },
      { n: 'NBISCloud', u: 'https://nbiscloud.mercedes-benz.com.cn/' },
      { n: 'MDFE(CESAR)', u: 'https://cesar.i.mercedes-benz.com/modern-dfe/#/home/home' },
      { n: '福建奔驰DFE', u: 'https://swt-dfe-pacn.mercedes-benz.com/new-dfe/index-oidc.html' },
      { n: '内训师管理平台', u: 'https://iht-cn.mercedes-benz.com.cn/iht/openid/auth?state=pc' },
      { n: '官方认证二手车', u: 'https://estore.mercedes-benz.com.cn/estore-admin/auth/system/login' },
      { n: '产品词条', u: 'https://productwiki.mercedes-benz.com.cn/' },
      { n: 'SOO', u: 'https://soo.mercedes-benz.com.cn/' },
      { n: 'BVMS', u: 'https://bvms.mercedes-benz.com.cn/' }
    ]
  },
  {
    id: 'service',
    desc: '维修与服务系统',
    name: '奔驰售后',
    hue: 'teal',
    icon: 'wrench',
    links: [
      { n: 'OTR+', u: 'https://otr.mercedes-benz.com.cn/' },
      { n: '星播客MBB', u: 'https://china-portal.mercedes-benz.com.cn/' },
      { n: '星平台OTL', u: 'https://otl-cn.i.mercedes-benz.com/' },
      { n: 'XENTRY首页', u: 'https://xentry.mercedes-benz.com/home/' },
      { n: 'XENTRY支持', u: 'https://dwp.xst.mercedes-benz.com/' },
      { n: '福建奔驰DCS', u: 'https://dcs.fujianbenz.com:9445/#/login?redirect=%2Fdashboard' },
      { n: '售后产品服务管理平台', u: 'https://aspm.mercedes-benz.com.cn/#/login' },
      { n: '保修辅助系统', u: 'https://cn-rks.mercedes-benz.com.cn/rks/#/welcome' },
      { n: '车辆召回查询', u: 'https://www.mercedes-benz.com.cn/recall-information.html#/detail' },
      { n: 'EVA', u: 'https://eva-aftersales.mercedes-benz.com/evadrd/appstarter/start/index.jsp' },
      { n: 'EPC', u: 'https://xentry.mercedes-benz.com/xhpi/ng/' },
      { n: 'SOP', u: 'https://dalfsc.aftersales.mercedes-benz.com/sop' },
      { n: 'ODUS', u: 'https://odus.odus.i.mercedes-benz.com/odus3' },
      { n: 'Retail Platform', u: 'https://retail-platform.i.mercedes-benz.com/' }
    ]
  },
  {
    id: 'daihing',
    desc: '办公与业务后台',
    name: '集团系统',
    hue: 'amber',
    icon: 'building',
    links: [
      { n: 'OA办公', u: 'http://oa.daihing.com:8122/' },
      { n: 'BI报表', u: 'http://218.17.29.162:17568/webroot/decision/login' },
      { n: '邦德系统', u: 'http://183.62.230.242:6300/Account' },
      { n: '商户打折平台', u: 'https://s.deliyun.cn/login' },
      { n: '道闸系统后台', u: 'https://p.deliyun.cn/v/login' },
      { n: 'AutoX3-后台', u: 'http://auto.daihing.com:61182/new/login' },
      { n: '大兴汽配-商城端', u: 'https://dxqpsc.com/shopping' },
      { n: '大兴汽配-管理后台', u: 'https://console.dxqpsc.com/login' },
      { n: '车多会-管理后台', u: 'https://admin.cheduoh.com/#/login?redirect=%2Fsecond%2Fcar' },
      { n: 'OA内网(备用)', u: 'http://192.168.200.81:8122/' },
      { n: 'BI内网(备用)', u: 'http://192.168.15.90:8075/webroot/decision/login' },
      { n: '邦德系统(备用)', u: 'http://192.168.200.22:6300/Account?ReturnUrl=%2F' },
      { n: '长远移动系统', u: 'https://m.longsky.com/login.aspx' },
      { n: '长远透明车间', u: 'https://tmcj.longsky.com/login.aspx' },
      { n: '梦网短信平台', u: 'https://my.monyun.cn:57149/ytxc/#/login' },
      { n: 'eHR', u: 'https://www.italent.cn' }
    ]
  },
  {
    id: 'benz',
    desc: '门户与账号',
    name: '奔驰其他',
    hue: 'violet',
    icon: 'sparkles',
    links: [
      { n: '星播客MBB', u: 'https://china-portal.mercedes-benz.com.cn/' },
      { n: '星平台OTL', u: 'https://otl-cn.i.mercedes-benz.com/' },
      { n: '数字化服务平台', u: 'https://digitalservices.mercedes-benz.com/' },
      { n: 'Alice', u: 'https://alice.mercedes-benz.com/' },
      { n: 'DSMP', u: 'https://dsmp.mercedes-benz.com.cn/cdmsA/' },
      { n: 'DIC', u: 'https://dic-cn.i.mercedes-benz.com/' },
      { n: '奔驰IOT', u: 'https://mbbadge-iot.mlamp.cn/dashboard' },
      { n: 'ShieldCloud', u: 'https://shield-cloud.mercedes-benz.com.cn/' },
      { n: 'W2P', u: 'https://estore.mercedes-benz.com.cn/estore-admin/auth/system/portal' },
      { n: 'TSC测评(一线员工)', u: 'https://mercedes-benzonlineassessment.askform.cn/static/UserSys/custom/ddi_Evaluation/login/login.html' },
      { n: 'TSC测评(管理岗)', u: 'https://china-portal.mercedes-benz.com.cn/tsc' },
      { n: 'IT支持中心', u: 'https://digitalservices.mercedes-benz.com/' },
      { n: '红字发票登记', u: 'https://accounting-homepage.mercedes-benz.com.cn/' },
      { n: 'DAAS', u: 'https://daas.mercedes-benz-finance.com.cn/daas/' },
      { n: '重置D8账号密码', u: 'https://login.mercedes-benz.com/password/reset' },
      { n: '更改D8账号密码', u: 'https://login.mercedes-benz.com/password/cd/modify' },
      { n: '修改D8绑定手机', u: 'https://login.mercedes-benz.com/password/mfa-settings' }
    ]
  },
  {
    id: 'apps',
    desc: '移动端应用',
    name: 'APP 下载',
    hue: 'pink',
    icon: 'download',
    links: [
      { n: 'PingID-安卓', u: 'https://download.pingidentity.com/public/PingID/android/PingID.apk' },
      { n: 'PingID-苹果', u: 'https://apps.apple.com/cn/app/pingid/id891247102' },
      { n: 'OTR-APP', u: 'https://otr.mercedes-benz.com.cn/abm-distribution/' },
      { n: '星播客-安卓', u: 'https://china-portal.mercedes-benz.com.cn/AppDownload/AndroidDownload' },
      { n: '星播客-苹果', u: 'https://china-portal.mercedes-benz.com.cn/AppDownload/IOSDownload' },
      { n: 'OA客户端', u: 'http://oa.daihing.com:89/emdownload' },
      { n: 'AutoX3-安卓', u: 'https://h5cn.autox3.com/wxh5/load/tload.html' },
      { n: 'AutoX3-苹果', u: 'https://apps.apple.com/cn/app/intelligent-technician/id1537717936' },
      { n: '奔驰金融通', u: 'https://mbfs-jinrongtong-prod.mercedes-benz-finance.com.cn/identity/go?s=9sZEmIiE' },
      { n: 'BI报表-安卓', u: 'https://www.fanruan.com/androidapp-v11' },
      { n: 'BI报表-苹果', u: 'https://apps.apple.com/cn/app/%E6%95%B0%E6%8D%AE%E5%88%86%E6%9E%90v11/id1592053200' },
      { n: '腾讯身份验证器', u: 'https://sj.qq.com/appdetail/com.tencent.authenticator?source=gamedetail' },
      { n: 'OpenWebStart', u: 'https://openwebstart.com/download/' },
      { n: 'EMobile7', u: 'https://emobile.weaver.com.cn/customer/EM7/produce.html' }
    ]
  },
  {
    id: 'other',
    desc: '政务与常用服务',
    name: '其他网址',
    hue: 'sky',
    icon: 'globe',
    links: [
      { n: '广东政务服务网', u: 'https://www.gdzwfw.gov.cn/' },
      { n: '深i企', u: 'https://www.szsiq.com/' },
      { n: '广东交管12123', u: 'https://gd.122.gov.cn/' },
      { n: '增值税发票查验', u: 'https://inv-veri.chinatax.gov.cn/index.html' },
      { n: '滴滴代驾商户', u: 'https://page.kuaidadi.com/m/djbizlogin.html' },
      { n: '星星充电商家', u: 'https://saas2.starcharge.com/newLogin' },
      { n: '京东物流商家', u: 'https://wl.jdl.com/login' },
      { n: '顺丰速运商家', u: 'https://buac.sf-express.com/login' },
      { n: '中国银行', u: 'https://www.boc.cn/' },
      { n: 'QQ邮箱', u: 'https://wx.mail.qq.com/' },
      { n: '腾讯企业邮', u: 'https://exmail.qq.com/login' },
      { n: '网易163邮箱', u: 'https://smart.mail.163.com/login.htm' },
      { n: '腾讯文档', u: 'https://docs.qq.com/desktop' },
      { n: '企业微信后台', u: 'https://work.weixin.qq.com/wework_admin/frame' },
      { n: '问卷星', u: 'https://www.wjx.cn/' },
      { n: 'BOSS直聘', u: 'https://www.zhipin.com/web/user/' }
    ]
  },
  {
    id: 'ai',
    desc: '智能助手',
    name: 'AI 工具',
    hue: 'emerald',
    icon: 'bolt',
    links: [
      { n: '豆包', u: 'https://www.doubao.com' },
      { n: 'DeepSeek', u: 'https://chat.deepseek.com' },
      { n: 'ChatGPT', u: 'https://chat.openai.com' },
      { n: '文心一言', u: 'https://yiyan.baidu.com' },
      { n: '通义千问', u: 'https://chat.qwen.ai' },
      { n: '腾讯元宝', u: 'https://yuanbao.tencent.com' }
    ]
  },
  {
    id: 'soft',
    desc: '客户端下载',
    name: '软件下载',
    hue: 'indigo',
    icon: 'monitor',
    links: [
      { n: '企业微信下载', u: 'https://work.weixin.qq.com/#indexDownload' },
      { n: '微信下载', u: 'https://weixin.qq.com/' },
      { n: '腾讯会议下载', u: 'https://meeting.tencent.com/download/' },
      { n: '微软Teams下载', u: 'https://www.microsoft.com/zh-cn/microsoft-teams/download-app' },
      { n: 'WPS下载', u: 'https://www.wps.cn/' },
      { n: '向日葵远程下载', u: 'https://sunlogin.oray.com/download' }
    ]
  },
  {
    id: 'tools',
    desc: '日常小工具',
    name: '其他工具',
    hue: 'orange',
    icon: 'tool',
    links: [
      { n: '随机密码生成', u: 'https://www.lddgo.net/string/randompassword' },
      { n: '新华字典', u: 'https://www.ziqqq.com/zidian/' },
      { n: '百度翻译', u: 'https://fanyi.baidu.com/mtpe-individual/transText#/' },
      { n: '顺丰运单查询', u: 'https://www.sf-express.com/chn/sc/waybill/list' },
      { n: '京东运单查询', u: 'https://www.jdl.com/orderSearch/' },
      { n: '电信宽带测速平台', u: 'https://10000.gd.cn/#/speed' }
    ]
  }
];

/* 搜索引擎：url 为关键词前缀，脚本会拼上 encodeURIComponent(关键词) */
window.SEARCH_ENGINES = [
  { id: 'baidu', name: '百度', url: 'https://www.baidu.com/s?wd=' },
  { id: 'bing', name: '必应', url: 'https://cn.bing.com/search?q=' },
  { id: 'google', name: '谷歌', url: 'https://www.google.com/search?q=' },
  { id: 'so', name: '360', url: 'https://www.so.com/s?q=' },
  { id: 'sogou', name: '搜狗', url: 'https://www.sogou.com/web?query=' }
];
