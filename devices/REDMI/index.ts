import earBudsIndex from './EarBuds/index'

export default [
  {
    text: '手表',
    collapsed: true,
    items: [
      {
        text: 'REDMI Watch 6',
        link: '/ProductWiki/devices/REDMI/Watch/REDMI_WATCH_6'
      },
      {
        text: 'REDMI Watch 5',
        link: '/ProductWiki/devices/REDMI/Watch/REDMI_WATCH_5'
      },
      {
        text: 'Redmi Watch 4',
        link: '/ProductWiki/devices/REDMI/Watch/Redmmi_watch_4'
      },
      {
        text: 'Redmi Watch 3',
        link: '/ProductWiki/devices/REDMI/Watch/Redmi_watch_3'
      },
      {
        text: 'Redmi Watch 2',
        link: '/ProductWiki/devices/REDMI/Watch/Redmi_watch_2'
      },
      {
        text: 'Redmi Watch 1',
        link: '/ProductWiki/devices/REDMI/Watch/Redmi_watch_1'
      }
    ]
  },
  {
    text: '手环',
    collapsed: true,
    items: [
     {
        text: 'Redmi Band 3',
        link: '/ProductWiki/devices/REDMI/Band/Redmi_Band_3'
      },
      {
        text: 'Redmi Smart Band 2',
        link: '/ProductWiki/devices/REDMI/Band/Redmi_Band_2'
      },
      {
        text: 'Redmi Band',
        link: '/ProductWiki/devices/REDMI/Band/Redmi_Band'
      }
    ]
  },
  {
    text: '耳机',
    collapsed: true,
    items: earBudsIndex
  }
]
