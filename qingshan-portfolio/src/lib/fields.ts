// One field definition drives both the admin form and server validation.
import { CERT_TYPES, WORK_CATEGORIES } from './options';

export type FieldType = 'text' | 'textarea' | 'url' | 'email' | 'select' | 'boolean' | 'number' | 'category' | 'entries';

export type Field = {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  max?: number;
  options?: readonly string[];
  help?: string;
  /** For type "entries": the sub-fields of each array item. `lines` becomes string[]. */
  item?: { name: string; label: string; type: 'text' | 'lines'; required?: boolean }[];
};

export type ResourceName = 'works' | 'skill-categories' | 'skills' | 'certifications';
export type SingletonName = 'site-config' | 'about' | 'contact-info';

const sortOrder: Field = { name: 'sortOrder', label: '排序（數字小的在前）', type: 'number' };

export const RESOURCES: Record<ResourceName, { title: string; noun: string; fields: Field[] }> = {
  works: {
    title: '作品管理',
    noun: '作品',
    fields: [
      { name: 'title', label: '標題', type: 'text', required: true, max: 100 },
      { name: 'category', label: '分類', type: 'select', required: true, options: WORK_CATEGORIES },
      { name: 'summary', label: '一句描述（卡片顯示）', type: 'text', required: true, max: 200 },
      { name: 'description', label: '詳細說明', type: 'textarea', max: 3000 },
      { name: 'imageUrl', label: '圖片網址', type: 'url', help: '請貼上 https:// 開頭、可直接顯示圖片的網址。留空會顯示預設色塊。' },
      { name: 'externalUrl', label: '作品外部連結', type: 'url' },
      { name: 'featured', label: '顯示在首頁精選（首頁最多 3 件，依排序）', type: 'boolean' },
      sortOrder,
    ],
  },
  'skill-categories': {
    title: '能力分類',
    noun: '分類',
    fields: [{ name: 'name', label: '分類名稱', type: 'text', required: true, max: 50 }, sortOrder],
  },
  skills: {
    title: '能力項目',
    noun: '能力',
    fields: [
      { name: 'categoryId', label: '所屬分類', type: 'category', required: true },
      { name: 'name', label: '名稱', type: 'text', required: true, max: 100 },
      { name: 'level', label: '熟練程度（選填）', type: 'text', max: 50 },
      { name: 'evidence', label: '佐證（選填，例如作品或經歷）', type: 'text', max: 300 },
      sortOrder,
    ],
  },
  certifications: {
    title: '證照與經歷',
    noun: '項目',
    fields: [
      { name: 'name', label: '名稱', type: 'text', required: true, max: 100 },
      { name: 'type', label: '類型', type: 'select', required: true, options: CERT_TYPES, help: '「證照」與「其他」代表本人持有；未持有但教過他人，請選「輔導經歷」。' },
      { name: 'issuer', label: '發證單位（選填）', type: 'text', max: 100 },
      { name: 'year', label: '年份（選填）', type: 'text', max: 20 },
      { name: 'note', label: '備註（選填）', type: 'text', max: 300 },
      sortOrder,
    ],
  },
};

export const SINGLETONS: Record<SingletonName, { title: string; fields: Field[] }> = {
  'site-config': {
    title: '首頁與網站設定',
    fields: [
      { name: 'siteName', label: '網站名稱（導覽列 Logo）', type: 'text', required: true, max: 30 },
      { name: 'heroEyebrow', label: '首頁小標', type: 'text', required: true, max: 60 },
      { name: 'heroTitle', label: '首頁大標題', type: 'text', required: true, max: 60 },
      { name: 'heroSubtitle', label: '首頁副標', type: 'text', required: true, max: 120 },
      { name: 'heroTagline', label: '價值主張（一句話）', type: 'text', required: true, max: 200 },
      { name: 'ctaPrimaryText', label: '主要按鈕文字', type: 'text', required: true, max: 20 },
      { name: 'ctaSecondaryText', label: '履歷按鈕文字', type: 'text', required: true, max: 20 },
      { name: 'resumePdfUrl', label: '履歷 PDF 網址', type: 'url', help: '留空時網站不顯示下載履歷按鈕。' },
      { name: 'whyCompany', label: '為什麼是這家公司', type: 'textarea', max: 1500, help: '留空時首頁與關於頁不顯示此區塊。' },
      { name: 'seoDescription', label: '搜尋引擎描述', type: 'textarea', max: 300 },
      { name: 'ogImageUrl', label: '社群分享圖片網址（建議 1200×630）', type: 'url' },
      { name: 'privacyNotice', label: '隱私聲明', type: 'textarea', max: 5000 },
    ],
  },
  about: {
    title: '關於我',
    fields: [
      { name: 'bio', label: '自我介紹', type: 'textarea', required: true, max: 3000 },
      {
        name: 'education',
        label: '學歷',
        type: 'entries',
        item: [
          { name: 'school', label: '學校', type: 'text', required: true },
          { name: 'department', label: '科系', type: 'text' },
          { name: 'degree', label: '學位', type: 'text' },
          { name: 'startDate', label: '開始', type: 'text' },
          { name: 'endDate', label: '結束', type: 'text' },
          { name: 'bullets', label: '描述（每行一點）', type: 'lines' },
        ],
      },
      {
        name: 'experience',
        label: '經歷',
        type: 'entries',
        item: [
          { name: 'organization', label: '單位', type: 'text', required: true },
          { name: 'role', label: '職稱', type: 'text' },
          { name: 'startDate', label: '開始', type: 'text' },
          { name: 'endDate', label: '結束', type: 'text' },
          { name: 'bullets', label: '描述（每行一點）', type: 'lines' },
        ],
      },
    ],
  },
  'contact-info': {
    title: '聯絡資訊',
    fields: [
      { name: 'email', label: 'Email', type: 'email' },
      { name: 'phone', label: '電話', type: 'text', max: 40, help: '填寫後會公開顯示。' },
      { name: 'location', label: '所在地', type: 'text', max: 100 },
      { name: 'website', label: '個人網站', type: 'url' },
      { name: 'linkedin', label: 'LinkedIn 網址', type: 'url' },
      { name: 'github', label: 'GitHub 網址', type: 'url' },
    ],
  },
};

export const isResource = (value: string): value is ResourceName => Object.hasOwn(RESOURCES, value);
export const isSingleton = (value: string): value is SingletonName => Object.hasOwn(SINGLETONS, value);
