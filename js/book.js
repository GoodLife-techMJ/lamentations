// 這一卷書的基本資料：書名、存檔名稱、封面經文
export const BOOK = {
  id: 'lamentations', // 和目錄 books.js、網址用同一個代號
  name: '耶利米哀歌',
  chapterCount: 5,
  saveKey: 'lamentations-journey',
  cover: { text: '每早晨，這都是新的；你的誠實極其廣大！', ref: '耶利米哀歌 3:23' }, // 信望愛站 FHL和合本
  closing: '耶利米哀歌五章，到這裡走完了',
};
// 只有五章，章節頁不用分段
export const SECTIONS = [{ name: '耶利米哀歌', first: 1, last: 5 }];
