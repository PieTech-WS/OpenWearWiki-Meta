import earBudsIndex from './EarBuds/index'
import xiaomiTagIndex from './Xiaomi Tag/index'

export default [
    {
        text: '手表',
        collapsed: true,
        items: [{
            text: 'Xiaomi Watch 6',
            link: '/ProductWiki/devices/Xiaomi/Watch/XiaomiWatch6'
        }, {
            text: 'Xiaomi Watch 5',
            link: '/ProductWiki/devices/Xiaomi/Watch/XiaomiWatch5'
                }, {
            text: 'Xiaomi Watch S5 41mm',
            link: '/ProductWiki/devices/Xiaomi/Watch/XiaomiWatchS5-41'
        }, {
            text: 'Xiaomi Watch S5 46mm',
            link: '/ProductWiki/devices/Xiaomi/Watch/XiaomiWatchS5'
        }, {
            text: 'Xiaomi Watch S4 41mm',
            link: '/ProductWiki/devices/Xiaomi/Watch/XiaomiWatchS4-41'
        }, {
            text: 'Xiaomi Watch S4',
            link: '/ProductWiki/devices/Xiaomi/Watch/XiaomiWatchS4'
        }, {
            text: 'Xiaomi Watch S3',
            link: '/ProductWiki/devices/Xiaomi/Watch/XiaomiWatchS3'
        }, {
            text: 'Xiaomi Watch S2',
            link: '/ProductWiki/devices/Xiaomi/Watch/XiaomiWatchS2'
        }, {
            text: 'Xiaomi Watch S1 Pro',
            link: '/ProductWiki/devices/Xiaomi/Watch/XiaomiWatchS1Pro'
        }, {
            text: 'Xiaomi Watch S1',
            link: '/ProductWiki/devices/Xiaomi/Watch/XiaomiWatchS1'
        }, {
            text: 'Xiaomi Watch Color 2',
            link: '/ProductWiki/devices/Xiaomi/Watch/XiaomiWatchColor2'
        }, {
            text: 'Xiaomi Watch Color',
            link: '/ProductWiki/devices/Xiaomi/Watch/XiaomiWatchColor'
        }, {
            text: 'Xiaomi Watch H1',
            link: '/ProductWiki/devices/Xiaomi/Watch/XiaomiWatchH1'
        }, {
            text: 'Xiaomi Watch H1 E',
            link: '/ProductWiki/devices/Xiaomi/Watch/XiaomiWatchH1e'
        }, {
            text: 'Xiaomi Watch',
            link: '/ProductWiki/devices/Xiaomi/Watch/XiaomiWatch'
        }, {
            text: 'MiJia Quartz Watch',
            link: '/ProductWiki/devices/Xiaomi/Watch/MiJia-Quartz-Watch'
        }]
    },
    {
        text: '手环',
        collapsed: true,
        items: [{
            text: 'Xiaomi Smart Band 11',
            link: '/ProductWiki/devices/Xiaomi/Band/XiaomiSmartBand11'
        }, {
            text: 'Xiaomi Smart Band 10 Pro',
            link: '/ProductWiki/devices/Xiaomi/Band/XiaomiSmartBand10Pro'
        }, {
            text: 'Xiaomi Smart Band 10',
            link: '/ProductWiki/devices/Xiaomi/Band/XiaomiSmartBand10'
        }, {
            text: 'Xiaomi Smart Band 9 Pro',
            link: '/ProductWiki/devices/Xiaomi/Band/XiaomiSmartBand9Pro'
        }, {
            text: 'Xiaomi Smart Band 9',
            link: '/ProductWiki/devices/Xiaomi/Band/XiaomiSmartBand9'
        }, {
            text: 'Xiaomi Smart Band 8 Pro',
            link: '/ProductWiki/devices/Xiaomi/Band/XiaomiSmartBand8Pro'
        }, {
            text: 'Xiaomi Smart Band 8',
            link: '/ProductWiki/devices/Xiaomi/Band/XiaomiSmartBand8'
        }, {
            text: 'Xiaomi Smart Band 7 Pro',
            link: '/ProductWiki/devices/Xiaomi/Band/XiaomiSmartBand7Pro'
        }, {
            text: 'Xiaomi Smart Band 7',
            link: '/ProductWiki/devices/Xiaomi/Band/XiaomiSmartBand7'
        }, {
            text: 'Mi Smart Band 6',
            link: '/ProductWiki/devices/Xiaomi/Band/MiSmartBand6'
        }, {
            text: 'Mi Smart Band 5',
            link: '/ProductWiki/devices/Xiaomi/Band/MiSmartBand5'
        }, {
            text: 'Mi Smart Band 4',
            link: '/ProductWiki/devices/Xiaomi/Band/MiSmartBand4'
        }, {
            text: 'Mi Band 3',
            link: '/ProductWiki/devices/Xiaomi/Band/MiBand3'
        }, {
            text: 'Mi Band 2',
            link: '/ProductWiki/devices/Xiaomi/Band/MiBand2'
        }, {
            text: 'Mi Band 1',
            link: '/ProductWiki/devices/Xiaomi/Band/MiBand1'
        }]
    },
    {
        text: '耳机',
        collapsed: true,
        items: earBudsIndex
    },
    {
        text: 'Xiaomi Tag',
        collapsed: true,
        items: xiaomiTagIndex
    },
    {
        text: '其他说明',
        collapsed: true,
        items: [{
            text: '设备参数',
            link: '/ProductWiki/devices/Xiaomi/device'
        }, {
            text: '设备命名',
            link: '/ProductWiki/devices/Xiaomi/name'
        }, {
            text: '设备代号',
            link: '/ProductWiki/devices/Xiaomi/xiaomi-wearable-codes'
        }, {
            text: '设备代工厂',
            link: '/ProductWiki/devices/Xiaomi/oem'
        }
        ]
    }
]
