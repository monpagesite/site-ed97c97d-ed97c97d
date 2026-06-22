export const siteContent = {
  meta: {
    title: "ジムトレーナー | プロによるパーソナルトレーニング",
    description: "経験豊富なパーソナルトレーナーが、一人ひとりの目標に合わせたマンツーマン指導で、確実な結果を出すフィットネスセッションを提供します。完全予約制・プロフェッショナルな指導。",
  },

  hero: {
    badge: "完全予約制・マンツーマン指導",
    headline: {
      line1: "自己流で迷わない。",
      line2: "プロの目で、",
      line3: "あなた専用の",
      line3Suffix: "トレーニングプラン。",
    },
    subtext: "経験豊富なパーソナルトレーナーが、一人ひとりの目標に合わせたマンツーマン指導で、確実な結果を出すフィットネスセッションを提供します。",
    cta: {
      primary: "体験セッションを予約",
      secondary: "詳しく見る →",
    },
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1200&q=80",
  },

  trainer: {
    overline: "About Your Trainer",
    heading: "なぜパーソナル指導なのか",
    paragraphs: [
      "ジムに通っても続かなかった。自己流でやっても結果が出ない。そんな経験はありませんか？",
      "パーソナルトレーニングは、あなた専用のプランを作り、正しいフォームを指導し、モチベーションを維持しながら確実に目標へ導きます。",
      "10年以上の指導経験と、NSCA-CPT（全米公認パーソナルトレーナー）資格を持つプロフェッショナルが、初心者から中級者まで一人ひとりに寄り添います。",
    ],
    credentials: [
      { icon: "award", text: "NSCA-CPT 認定パーソナルトレーナー" },
      { icon: "target", text: "指導実績500名以上" },
      { icon: "heart", text: "継続率92%（6ヶ月以上）" },
    ],
    image: "https://images.unsplash.com/photo-1567598508481-65985588e295?auto=format&fit=crop&w=1200&q=80",
  },

  sessions: {
    heading: "あなたに合ったセッションを選ぶ",
    subtext: "初回体験から継続プランまで、柔軟に対応します",
    offerings: [
      {
        id: 1,
        title: "初回体験セッション",
        description: "まずは体験から。カウンセリングとトレーニング体験で、あなたの目標と現状を確認します。",
        price: "¥5,000",
        duration: "60分",
        features: ["カウンセリング", "体力測定", "トレーニング体験", "プラン提案"],
        featured: true,
      },
      {
        id: 2,
        title: "単発セッション",
        description: "1回ごとの都度払い。スケジュールに合わせて柔軟に予約できます。",
        price: "¥8,000",
        duration: "60分",
        features: ["マンツーマン指導", "フォームチェック", "メニュー調整"],
        featured: false,
      },
      {
        id: 3,
        title: "月4回プラン",
        description: "週1回ペースで継続的にトレーニング。習慣化と確実な成果を目指します。",
        price: "¥28,000",
        duration: "月4回・各60分",
        features: ["専用プラン作成", "食事アドバイス", "進捗管理", "優先予約"],
        featured: false,
      },
      {
        id: 4,
        title: "月8回プラン",
        description: "週2回の集中トレーニング。最速で結果を出したい方に。",
        price: "¥52,000",
        duration: "月8回・各60分",
        features: ["専用プラン", "食事指導", "24時間サポート"],
        featured: false,
      },
      {
        id: 5,
        title: "オンライン指導",
        description: "自宅でも続けられる。ビデオ通話でのフォームチェックと指導。",
        price: "¥4,000",
        duration: "30分",
        features: ["ビデオ通話", "フォームチェック", "メニュー提供"],
        featured: false,
      },
    ],
  },

  pricing: {
    heading: "料金プラン比較",
    subtext: "あなたのライフスタイルに合わせて選べます",
    plans: [
      {
        name: "初回体験",
        price: "¥5,000",
        sessions: "1回",
        duration: "60分",
        features: ["カウンセリング", "体力測定", "トレーニング体験", "プラン提案"],
      },
      {
        name: "単発セッション",
        price: "¥8,000",
        sessions: "1回",
        duration: "60分",
        features: ["マンツーマン指導", "フォームチェック", "メニュー調整", "—"],
      },
      {
        name: "月4回プラン",
        price: "¥28,000",
        sessions: "月4回",
        duration: "各60分",
        features: ["専用プラン作成", "食事アドバイス", "進捗管理", "優先予約"],
        recommended: true,
      },
      {
        name: "月8回プラン",
        price: "¥52,000",
        sessions: "月8回",
        duration: "各60分",
        features: ["専用プラン作成", "食事指導", "進捗管理", "24時間サポート"],
      },
      {
        name: "オンライン指導",
        price: "¥4,000",
        sessions: "1回",
        duration: "30分",
        features: ["ビデオ通話", "フォームチェック", "メニュー提供", "—"],
      },
    ],
  },

  testimonials: {
    heading: "お客様の声",
    subtext: "実際に結果を出された方々の声をご紹介します",
    reviews: [
      {
        id: 1,
        name: "田中 健一さん（36歳・会社員）",
        result: "3ヶ月で-8kg達成",
        text: "自己流で何度も挫折していましたが、プロの指導で正しいフォームとペース配分を学び、無理なく続けられました。仕事のパフォーマンスも上がりました。",
        rating: 5,
      },
      {
        id: 2,
        name: "佐藤 美咲さん（28歳・デザイナー）",
        result: "姿勢改善・肩こり解消",
        text: "デスクワークでの慢性的な肩こりが悩みでしたが、パーソナルトレーニングで体幹を鍛えることで姿勢が改善し、肩こりもほとんどなくなりました。",
        rating: 5,
      },
      {
        id: 3,
        name: "鈴木 大輔さん（42歳・経営者）",
        result: "体力向上・健康診断改善",
        text: "40代になって健康診断の数値が気になり始めましたが、6ヶ月のトレーニングで体力がつき、数値も大幅に改善。継続率の高さに納得です。",
        rating: 5,
      },
      {
        id: 4,
        name: "山田 陽子さん（31歳・看護師）",
        result: "産後の体型回復",
        text: "産後の体型が気になっていましたが、無理のないペースで指導してもらい、半年で妊娠前の体重に戻りました。育児の合間でも続けられるメニューが助かりました。",
        rating: 5,
      },
      {
        id: 5,
        name: "中村 誠さん（25歳・営業職）",
        result: "筋力アップ・自信向上",
        text: "運動未経験でしたが、基礎から丁寧に教えてもらい、今では週2回のトレーニングが楽しみです。体が変わると自信もついてきました。",
        rating: 5,
      },
    ],
  },

  booking: {
    heading: "まずは体験から始めませんか？",
    subtext: "初回体験セッション（60分・¥5,000）で、あなたの目標と最適なプランを一緒に考えます。",
    formLabels: {
      name: "お名前",
      email: "メールアドレス",
      phone: "電話番号",
      preferredDate: "希望日時",
      message: "ご質問・ご要望（任意）",
      submit: "体験セッションを予約する",
    },
    formPlaceholders: {
      name: "山田 太郎",
      email: "example@email.com",
      phone: "090-1234-5678",
      preferredDate: "例：3月15日（月）18:00〜",
      message: "気になることやご質問があればお書きください",
    },
  },

  footer: {
    businessName: "パーソナルトレーニング ジムトレーナー",
    contactInfo: {
      address: "東京都渋谷区〇〇 1-2-3 〇〇ビル 4F",
      phone: "03-1234-5678",
      email: "info@gym-trainer.jp",
    },
    hours: {
      heading: "営業時間",
      weekday: "平日：10:00 - 22:00",
      weekend: "土日：09:00 - 20:00",
      closed: "定休日：祝日",
    },
    social: {
      instagram: "#",
      twitter: "#",
      line: "#",
    },
    copyright: "© 2024 ジムトレーナー. All rights reserved.",
  },
} as const;

export type SiteContent = typeof siteContent;
