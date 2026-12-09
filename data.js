/* 更新ページ(Supabase)に保存がないときの初期データ */
window.YUU_DATA = {
  notices: [],
  // day: 0=月 … 6=日 / time は 24時間表記
  schedule: [],
  outfits: [
    { name: "いまの衣装", img: "img/vbody.webp" }
  ],
  profile: {
    name: "一ノ瀬 悠(いちのせ ゆう)",
    activities: ["VTuber", "ゲーム配信", "歌枠", "歌ってみた"],
    games: ["VALORANT中心", "いろいろ"],
    tags: ["#見てみてゆーちゃん", "#yuuseum"]
  },
  links: [
    { ic: "🎮", title: "Twitch", sub: "基本の配信場所", url: "https://twitch.tv/yuu8084645" },
    { ic: "🎤", title: "YouTube", sub: "歌枠・歌ってみた", url: "https://youtube.com/channel/UCZNsAn_w4tMfQOZwmZXimYw" },
    { ic: "X", title: "X(旧Twitter)", sub: "@yuu8o8m", url: "https://twitter.com/yuu8o8m" },
    { ic: "🎵", title: "歌える曲リスト", sub: "歌えるレパートリー", url: "https://setlink.jp/public/69ee1f86-6203-4d6d-b2fd-93c95510e5d3" }
  ]
};
