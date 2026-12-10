/**
 * أقسام مدونة أصدقاء القراءة.
 * لإضافة قسم جديد، أضف عنصراً هنا وسيظهر تلقائياً في الواجهة.
 */
export const SECTIONS = [
  {
    id: "reviews",
    title: "مراجعات الكتب",
    description: "قراءات نقدية وانطباعات صادقة عن الكتب التي تستحق النقاش.",
    href: "/sections/reviews/",
  },
  {
    id: "summaries",
    title: "ملخصات مركزة",
    description: "أفكار الكتب ومحاورها الأساسية في قراءة موجزة.",
    href: "/sections/summaries/",
  },
  {
    id: "recommendations",
    title: "اقتراحات القراءة",
    description: "ترشيحات القراء لاكتشاف كتابك القادم.",
    href: "/sections/recommendations/",
  },
] as const;

export type SectionId = (typeof SECTIONS)[number]["id"];
