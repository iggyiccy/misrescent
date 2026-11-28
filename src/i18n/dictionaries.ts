import type { Locale } from '@/i18n/config'

const zh = {
  siteName: 'Mission Resources Centre | MRC 宣教資源中心',
  metadata: {
    titleTemplate:
      '%s | Mission Resources Centre | MRC 宣教資源中心 | Melbourne, VIC Australia',
    titleDefault:
      'Mission Resources Centre | MRC 宣教資源中心 | Melbourne, VIC Australia',
    description:
      '這是主耶穌基督升天之前給祂教會的大使命。在維省近年華人教會不斷增長, 其中有不少的中小型教會願意推廣宣教事工，但縱使她們有一顆熱切的心,由於資源的限制，宣教對她們來說是一個很大的障礙。但是，如果眾教會能一起工作，便可以更容易結合資源和努力來實現大使命。Mission Resource Centre 宣教資源中心宗旨:​​ 聯繫維省內有宣教心志的教會。提供教會有一套簡潔而有效的宣教課程。通過課程讓各弟兄姊妹增加對宣教的認識和神學基礎。為有志參與宣教工作的門徒提供鼓勵和訓練。',
  },
  nav: {
    home: '首頁',
    about: '關於我們',
    articles: '宣教活動',
    contact: '聯絡我們',
  },
  header: {
    menu: 'Menu',
    mobileTitle: 'MRC 宣教資源中心',
    closeMenu: 'Close menu',
    homeAria: 'Home',
    toggleTheme: 'Toggle theme',
    switchToLight: 'Switch to light theme',
    switchToDark: 'Switch to dark theme',
  },
  languageSwitcher: {
    label: 'EN',
    aria: 'Switch to English',
    footerLabel: 'English',
  },
  home: {
    title: 'Mission Resources Centre | MRC 宣教資源中心',
    intro:
      '近年來，維省華人教會不斷增長，其中有不少的中小型教會願意推廣宣教事工，但縱使她們有一顆熱切的心，由於資源的限制，宣教對她們來說是一個很大的障礙。但是，如果眾教會能一起工作，便可以更容易結合資源和努力來實現大使命。',
    contactTitle: '聯絡我們 Contact Us',
    contactBody: [
      '如果您有任何疑問或想要聯繫，請隨時與我們聯繫。',
      "If you have any questions or would like to get in touch, please don't hesitate to reach out.",
    ],
    posterAlt: 'poster',
  },
  articles: {
    metaTitle: '宣教活動',
    title: '宣教活動',
    intro: '我們每年提供一系列的宣教活動，當中包括宣教課程、 宣教工作坊等等。',
    cta: ' 詳細資訊',
    readArticle: 'Read article',
  },
  article: {
    back: 'Go back to articles',
    registrationHeading: '{title} 登記表格',
    fallbackNotice: '',
  },
  contactForm: {
    name: 'Name 姓名',
    email: 'Email 郵箱',
    phone: 'Phone 電話號碼',
    message: 'Message 訊息',
    submit: 'Submit 提交',
    success: 'Form submitted successfully! 表格提交成功！',
  },
  registrationForm: {
    firstName: 'First Name 名字',
    lastName: 'Last Name 姓氏',
    email: 'Email 郵箱',
    phone: 'Phone 電話號碼',
    organisation: 'Organisation 機構',
    submit: 'Submit 提交',
    success: 'Form submitted successfully! 表格提交成功！',
  },
  notFound: {
    title: 'Page not found',
    body: 'Sorry, we couldn’t find the page you’re looking for. 抱歉，我們找不到您要找的頁面。',
    back: 'Go back home',
  },
  footer: {
    copyright:
      'Mission Resources Centre | MRC 宣教資源中心. All rights reserved.',
  },
  about: {
    metaTitle: '關於我們',
    metaDescription:
      '宣教資源中心是一所跨宗派，跨教會的獨立機構，宗旨是聯繫維省內有宣教心志的教會，提供簡潔而有效的宣教課程，並為有志參與宣教工作的門徒提供鼓勵和訓練。',
    title: '關於我們',
    greeting: '謹向牧師，教會領袖，主內同工在基督裡問安！​',
    verse:
      '「所以, 你們要去, 使萬民作我的門徒, 奉父、子、聖靈的名給他們施洗。」 馬太福音 28:19',
    commission:
      '這是主耶穌基督升天之前給祂教會的大使命。在維省近年華人教會不斷增長, 其中有不少的中小型教會願意推廣宣教事工，但縱使她們有一顆熱切的心,由於資源的限制，宣教對她們來說是一個很大的障礙。但是，如果眾教會能一起工作，便可以更容易結合資源和努力來實現大使命。',
    aimsHeading: '宣教資源中心宗旨:',
    aims: [
      '．聯繫維省內有宣教心志的教會',
      '．提供教會有一套簡潔而有效的宣教課程',
      '．通過課程讓各弟兄姊妹增加對宣教的認識和神學基礎',
      '．為有志參與宣教工作的門徒提供鼓勵和訓練',
    ],
    email: 'info@misrescent.org',
    backgroundTitle: '我們的背景',
    // Each inner array is one block of lines; the Chinese site shows a Chinese
    // block followed by an English block, exactly as it always has.
    background: [
      [
        '宣教資源中心是一所跨宗派，跨教會的獨立機構。',
        '2012年，倪梁安弟兄在神面前領受異象，並得蒙信望愛堂的宣教委員會的差遣 ，為推動墨爾本華人基督徒宣教為宗旨而成立的機構。',
        '更蒙墨爾本神學院及老師們的支持，于2012年7月在神學院内舉行異象分享會 。當中有來自不同教會的同工們加入，包括 Elise Chan, Lyon Chu, Eden Law, Zoliner Kwok, Denny Leung等。',
        '由於我們的語言和文化背景，經商議後便決定邀請Ps Patrick Lok，另外組織以 英語為背景的團隊，成立Activate 。',
        '感謝神，在2013年4月，我們與Activate在神學院舉行了第一次的宣教資源大會 。',
      ],
      [
        'Mission Resources Centre (MRC) is a cross denomination, cross churches, independent organization.',
        'Mission Resources Centre (MRC) is an organization, founded by Timmy Ngai, received the vision from God, sent by CCCV mission committee in 2012.',
        'The Vision and Mission of MRC is to mobilise Chinese Christian’s mission in Melbourne.',
        'Receiving the support from Melbourne School of Theology (MST) and teachers, a vision sharing meeting was held on July 2012 in MST. From then, there are members join us from difference churches including Elsie Chan, Lyon Chu, Eden Law, Zoliner Kwok, Denny Leung etc.',
        'Due to our language and culture background, after discussion, we invited Rev Patrick Lok to establish another team “ACTIVATE” which background language is English.',
        'Praise the Lord!! In April 2013, the first Mission Resources Conference was held in MST with ACTIVATE.',
      ],
    ],
    statementTitle: '信仰宣言',
    statement: [
      '我們相信全部新舊約聖經是神的啟示，將祂救贖人類的計劃完全啟示出來，也是信仰與生活最高神聖的準則。',
      '我們相信獨一的真活神，即永存的聖父、聖子與聖靈。',
      '我們相信聖子耶穌基督，是真神也是真人，由聖靈感孕童貞女馬利亞所生。祂死於十字架上，流血為人贖罪。神使祂從死裡復活、升天，並要照祂的應許快要親自再臨。',
      '我們相信聖靈，三一真神的第三位，與聖父、聖子同質、同權。同存。祂的工作使人知罪、重生，並住在信徒心中，使他有能力過聖潔的生活與事奉神、服務人。',
      '我們相信人是照神的形象造的，在亞當裡墮落成為罪人，都需要神的救恩。',
      '我們相信悔改的罪人唯賴神的恩典得以重生，並因信耶穌基督得以稱義。',
      '我們相信義人身體復活得永生，不義的人復活受永刑。',
      '我們相信教會的元首是基督。教會是一體的，由聖靈所重生的人組成，並在敬拜、交通、傳福音及事奉上發揮其功用。',
    ],
    partnersTitle: '合作機構',
  },
}

export type Dictionary = typeof zh

const en: Dictionary = {
  siteName: 'Mission Resources Centre | MRC 宣教資源中心',
  metadata: {
    titleTemplate:
      '%s | Mission Resources Centre | MRC 宣教資源中心 | Melbourne, VIC Australia',
    titleDefault:
      'Mission Resources Centre | MRC 宣教資源中心 | Melbourne, VIC Australia',
    description:
      'The Mission Resources Centre (MRC) connects mission-minded Chinese churches in Victoria, Australia, provides a concise and effective mission curriculum, deepens believers’ understanding of mission and its theological foundations, and encourages and trains disciples who want to take part in mission work.',
  },
  nav: {
    home: 'Home',
    about: 'About Us',
    articles: 'Mission Events',
    contact: 'Contact Us',
  },
  header: {
    menu: 'Menu',
    mobileTitle: 'MRC Mission Resources Centre',
    closeMenu: 'Close menu',
    homeAria: 'Home',
    toggleTheme: 'Toggle theme',
    switchToLight: 'Switch to light theme',
    switchToDark: 'Switch to dark theme',
  },
  languageSwitcher: {
    label: '中文',
    aria: '切換至中文',
    footerLabel: '中文',
  },
  home: {
    title: 'Mission Resources Centre | MRC 宣教資源中心',
    intro:
      'In recent years the Chinese churches of Victoria have grown steadily, and many small and medium-sized churches are keen to promote mission. Yet for all their zeal, limited resources make mission a significant hurdle. When churches work together, however, they can pool their resources and efforts far more easily to fulfil the Great Commission.',
    contactTitle: 'Contact Us',
    contactBody: [
      "If you have any questions or would like to get in touch, please don't hesitate to reach out.",
    ],
    posterAlt: 'poster',
  },
  articles: {
    metaTitle: 'Mission Events',
    title: 'Mission Events',
    intro:
      'Each year we run a series of mission events, including mission courses and mission workshops.',
    cta: 'Read more',
    readArticle: 'Read article',
  },
  article: {
    back: 'Go back to articles',
    registrationHeading: 'Registration Form: {title}',
    fallbackNotice:
      'An English version of this page is not yet available. The content below is in Chinese.',
  },
  contactForm: {
    name: 'Name',
    email: 'Email',
    phone: 'Phone',
    message: 'Message',
    submit: 'Submit',
    success: 'Form submitted successfully!',
  },
  registrationForm: {
    firstName: 'First Name',
    lastName: 'Last Name',
    email: 'Email',
    phone: 'Phone',
    organisation: 'Organisation',
    submit: 'Submit',
    success: 'Form submitted successfully!',
  },
  notFound: {
    title: 'Page not found',
    body: 'Sorry, we couldn’t find the page you’re looking for.',
    back: 'Go back home',
  },
  footer: {
    copyright:
      'Mission Resources Centre | MRC 宣教資源中心. All rights reserved.',
  },
  about: {
    metaTitle: 'About Us',
    metaDescription:
      'The Mission Resources Centre is an independent, cross-denominational and cross-church organisation that connects mission-minded churches in Victoria, provides a concise and effective mission curriculum, and encourages and trains disciples for mission.',
    title: 'About Us',
    greeting:
      'Greetings in Christ to pastors, church leaders and fellow workers in the Lord!',
    verse:
      '“Therefore go and make disciples of all nations, baptizing them in the name of the Father and of the Son and of the Holy Spirit.” Matthew 28:19',
    commission:
      'This is the Great Commission that the Lord Jesus Christ gave his Church before he ascended into heaven. In recent years the Chinese churches of Victoria have grown steadily, and many small and medium-sized churches are keen to promote mission. Yet for all their zeal, limited resources make mission a significant hurdle. When churches work together, however, they can pool their resources and efforts far more easily to fulfil the Great Commission.',
    aimsHeading: 'The aims of the Mission Resources Centre:',
    aims: [
      'To connect mission-minded churches across Victoria',
      'To provide churches with a concise and effective mission curriculum',
      'To deepen believers’ understanding of mission and its theological foundations through our courses',
      'To encourage and train disciples who want to take part in mission work',
    ],
    email: 'info@misrescent.org',
    backgroundTitle: 'Our Background',
    background: [
      [
        'Mission Resources Centre (MRC) is an independent, cross-denominational and cross-church organisation.',
        'MRC was founded in 2012 by Timmy Ngai, who received the vision from God and was sent out by the mission committee of CCCV. Its vision and mission is to mobilise Chinese Christians in Melbourne for mission.',
        'With the support of the Melbourne School of Theology (MST) and its teachers, a vision-sharing meeting was held at MST in July 2012. From then on, co-workers from different churches joined us, including Elsie Chan, Lyon Chu, Eden Law, Zoliner Kwok and Denny Leung.',
        'Because of our language and cultural background, after discussion we invited Rev Patrick Lok to establish a separate English-speaking team, ACTIVATE.',
        'Praise the Lord! In April 2013 the first Mission Resources Conference was held at MST together with ACTIVATE.',
      ],
    ],
    statementTitle: 'Statement of Faith',
    statement: [
      'We believe that the whole Bible, Old and New Testaments, is the revelation of God, fully revealing his plan of redemption for humanity, and is the supreme and sacred standard for faith and life.',
      'We believe in the one true and living God, eternally existing as Father, Son and Holy Spirit.',
      'We believe that the Son, Jesus Christ, is truly God and truly man, conceived by the Holy Spirit and born of the virgin Mary. He died on the cross, shedding his blood to atone for our sins. God raised him from the dead and he ascended into heaven, and according to his promise he will soon return in person.',
      'We believe in the Holy Spirit, the third person of the Triune God, of the same essence, authority and eternity as the Father and the Son. His work convicts people of sin and brings new birth; he dwells in the hearts of believers, enabling them to live holy lives, to serve God and to serve others.',
      'We believe that human beings were created in the image of God, fell into sin in Adam, and all need God’s salvation.',
      'We believe that repentant sinners are born again solely by the grace of God, and are justified through faith in Jesus Christ.',
      'We believe in the bodily resurrection of the righteous to eternal life, and the resurrection of the unrighteous to eternal punishment.',
      'We believe that Christ is the head of the Church. The Church is one body, made up of those born again by the Holy Spirit, and fulfils its purpose in worship, fellowship, evangelism and service.',
    ],
    partnersTitle: 'Partner Organisations',
  },
}

const dictionaries: Record<Locale, Dictionary> = { zh, en }

export function getDictionary(lang: Locale): Dictionary {
  return dictionaries[lang]
}
