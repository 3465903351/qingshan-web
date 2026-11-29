import type { PrismaClient } from '@prisma/client';

/**
 * Writes the initial content once. The SiteConfig row is the marker: it can be
 * edited but never deleted in the admin, so content you remove stays removed.
 */
export async function seedContent(db: PrismaClient): Promise<boolean> {
  if (await db.siteConfig.findUnique({ where: { id: 1 } })) return false;

  await db.$transaction([
    db.siteConfig.create({
      data: {
        id: 1,
        siteName: '青山',
        heroEyebrow: '行銷企劃實習應徵',
        heroTitle: '青山｜蔡佳樺',
        heroSubtitle: 'AIGC × 數位行銷 × 數據分析',
        heroTagline: '用 AI 與數據把行銷創意做成可執行流程',
        ctaPrimaryText: '查看精選作品',
        ctaSecondaryText: '下載履歷',
        resumePdfUrl: '',
        whyCompany: '',
        seoDescription: '蔡佳樺（青山）的行銷企劃作品集：AIGC、數位行銷與數據分析的作品、能力與證照。',
        ogImageUrl: '',
        privacyNotice:
          '本網站的聯絡表單會蒐集您填寫的姓名、Email 與訊息內容，僅用於回覆您的來訊，不會出售或提供給第三方行銷使用。資料儲存於網站的資料庫（由雲端主機服務商代管）。如需查詢或刪除您的資料，請透過聯絡頁面的方式與我聯繫。\n\n本網站僅在管理員登入時使用必要的 Cookie，不使用廣告或追蹤 Cookie。',
      },
    }),
    db.about.create({
      data: {
        id: 1,
        bio: '國立聯合大學文化創意與行銷學系，主修行銷企劃，修讀人工智慧學程，具基礎程式設計能力與 AI 應用經驗；曾修習廣告攝影、剪輯與基礎設計，擅長將行銷企劃、內容製作與 AI 工具串接成可執行流程。',
        education: [
          {
            school: '國立聯合大學',
            department: '文化創意與行銷學系',
            degree: '學士',
            startDate: '2024',
            endDate: '至今',
            bullets: ['修習經濟學成本計算、活動企劃撰寫', '擔任系所辦公室教學助理，協助行政作業與時限協調'],
          },
          {
            school: '國立澎湖科技大學',
            department: '觀光休閒系',
            degree: '',
            startDate: '',
            endDate: '',
            bullets: ['修習顧客關係管理、遊程企劃與流程設計', '取得華語領隊人員證照'],
          },
        ],
        experience: [],
      },
    }),
    db.contactInfo.create({
      data: { id: 1, email: 'your-email@example.com', location: '（請至後台填寫所在地）' },
    }),
    db.work.createMany({
      data: [
        {
          title: 'AI 漫劇廣告素材',
          category: 'AI創意',
          summary: '從腳本到剪輯，建立可重複使用的短影音素材流程。',
          description: '腳本 → 分鏡 → ComfyUI／Stable Diffusion → 剪輯，產出可複用短影音素材流程。',
          featured: true,
          sortOrder: 0,
        },
        {
          title: '銷售網站與 Figma 設計',
          category: '網站設計',
          summary: '以 Figma 原型規劃響應式銷售頁、CTA 與基礎 SEO。',
          description: 'Figma 原型、響應式版面、CTA 與基礎 SEO 設定。',
          featured: true,
          sortOrder: 1,
        },
        {
          title: '爬蟲情感分析',
          category: '數據實驗',
          summary: '用 Python 蒐集文本、分析情感，整理成行銷洞察。',
          description: 'Python 爬蟲、文本情感分析、視覺化與行銷洞察。',
          featured: true,
          sortOrder: 2,
        },
        {
          title: 'AI 機率模擬實驗',
          category: '數據實驗',
          summary: '用 AI 輔助寫程式模擬遊戲機率，觀察期望值與使用者決策。',
          description: '用 AI 輔助寫程式模擬遊戲機率，觀察期望值與使用者決策。',
          featured: false,
          sortOrder: 3,
        },
      ],
    }),
    ...[
      { name: '設計與影音', skills: [['Adobe Illustrator'], ['Photoshop'], ['DaVinci Resolve']] },
      {
        name: 'AI 應用',
        skills: [
          ['Stable Diffusion', '作品：AI 漫劇廣告素材'],
          ['ComfyUI', '作品：AI 漫劇廣告素材'],
          ['AI 漫劇製作', '作品：AI 漫劇廣告素材'],
        ],
      },
      {
        name: '行銷與數據',
        skills: [['LINE 官方帳號與 LINE Bot 基礎'], ['Python 爬蟲與情感分析', '作品：爬蟲情感分析'], ['Excel／Sheets']],
      },
      { name: '網頁與其他', skills: [['HTML 基礎'], ['C# 基礎']] },
    ].map((category, index) =>
      db.skillCategory.create({
        data: {
          name: category.name,
          sortOrder: index,
          skills: {
            create: category.skills.map(([name, evidence = ''], sortOrder) => ({ name, evidence, sortOrder })),
          },
        },
      }),
    ),
    db.certification.createMany({
      data: [
        { name: 'Google 行銷證照', issuer: 'Google', type: '證照', note: '持有', sortOrder: 0 },
        { name: '華語領隊人員證照', type: '證照', sortOrder: 1 },
        { name: '會計事務技術士乙級', type: '其他', sortOrder: 2 },
        { name: 'ICDL 辦公軟體應用', type: '其他', sortOrder: 3 },
        {
          name: 'SEO 數位行銷證照輔導教學',
          type: '輔導經歷',
          note: '輔導朋友梳理考綱與實作並通過考試（本人未持有此證照）',
          sortOrder: 4,
        },
      ],
    }),
  ]);
  return true;
}
