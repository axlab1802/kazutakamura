import { Product, Service, NavItem } from './types';

export const HERO_IMAGE = "https://lh3.googleusercontent.com/aida-public/AB6AXuArkNXJwUneTBF2fXgawyk1ApTGnaUeNCATLzOuiOv8jbEo0I3vv_W7kirSW7r16R2Ljz2gakb0GqrPbPWmzfa_8HjNX1t1y-idjg_KXs1sw0ehqnNGNorbEpsTR6XvoUxFLJE6JDavABYzyKRiVZMtaSE8IoFvvhWk5LsMeKQ7WnqMGmTqxJVZJjzShU5Ug0ikOZR_m98oOihuoMRZhQnP2dERbCk3kibXodFicxYZU6DW2bLcxUXVCaXkJ5Ss-fjFS9CiptuBW5aH";

export const DESIGNER_INFO = {
  name: "kazu☆Takamura",
  role: "Chief Designer",
  qualification: "フラワーデザイナー１級",
  hobbies: ["天体観測", "ドラム"],
  description: "自然の星の巡りと、リズムの鼓動。その両方からインスピレーションを受けた独自のアレンジメントで、あなたの想いを形にします。",
  // Placeholder image resembling a creative professional. Please replace with the specific attached image URL if hosted.
  image: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=1780&auto=format&fit=crop"
};

export const RECOMMENDED_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'ローズ・ソレス',
    price: 12800,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDU_pSsyXeUMAcVRJhvzlG41g9Dl1ViwN4wLw2VG-75PzfxJhJDtW9s3f3D9yh3h7BIrlUWevFi8DfD1j7Jf9KOncQ-3OWJMXiIMR6reV_FtzZ5VV0U476va-G_3AXJxVz52tCXCFU0ZC6WYDRa7JmKnOLTi3M_EMzs1eOfVvEaJLHHQcgNz5gnpprAmD-AvJexISzAnGAuD7lz9l8eOPoSF34_kQj2S7c0MdUikFXETCIxIIW0GbNbDxyoKgz6Fh23MWxiYF37LPWN"
  },
  {
    id: 'p2',
    name: 'ガーデン・セージ',
    price: 14300,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDwT-nAodnHcmMxot3O88CYU8IOW6xXneYrs7dFdbC2XFcT7E4Jn-Fyf7z1Q40pVchb8vARweOgc-7oQc03ZbEQGrlTq-5xAFynXaBVAEixf1-R-xFamPhuzWUh2gNhZu5JQtRgJ_xvRS8fQqas-_-kuXkzdZbR6nh3Tvbr5iknjOL1mqEMIdKPbr_p0YS8ea0iXL8KDODUGmKlU7hE1UxDwuBdug6QG0wgx5hnpsKOsE4rtA9eBsGXVvEcryHl1bVY3JnkhkfnHdkg"
  },
  {
    id: 'p3',
    name: 'クリーム・エレガンス',
    price: 18000,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBeSiep8uibwnb127KU38_Gj9bZeWiW8HaSFOL5gvwhSnnZCOhH1Xb0rOy0sPpJ4-NBfUCN9V9W0GxSilEnDkkVcydkf56-PDDGsN37onisb1LOUgVDD_7GMit_mWk43ziaXpQPGy3vziSTzTgIEL4VuAw5zRecAlpmZ8WFyEzfnTJxn5Xl3IsqWLW4Sc_dNeHaGWsCPHvp6FRaKn8pJVF3iTurYLQrVD0cEn6JFmnLLxk4RJpit__sI3QZ9WcJ5XtUXauwDTc_iMo6"
  }
];

export const SERVICES: Service[] = [
  {
    id: 's1',
    title: 'ウェディング',
    subtitle: 'Wedding Works',
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDAZc66Frp4iSaSCQyeZ7k8cxl97nyjrEsobCLbcDkIFUqfFWP62sHmTfo4iiHwdk6PtUUYzXsxjZSRYD7YKCpnnNvzzuDR6jD5k5-khOQcxvLUfLFJi9R1K4Rdae3rW5P1TOQcHta93tiLFQVBQ-Yu8ruUqb9Gp-Pzosf4swPUVu67_MtWVEcFBgj9nLJdV0w9jLE6KXotp8AetcczD1mo_2vqdv_i5aDmWV81zF9QVDfQCqWv95t61F22rk_7tBtrxRFJJI5tRT7E"
  },
  {
    id: 's2',
    title: 'お祝い',
    subtitle: 'Celebration',
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC-1jQNXPBOhZjltg0UMw_hbYaeUrwk_1XyZ--38bMuTZOo7IF2YtFgVpUyQx0LORQpEMNxhLB1cEnyWLl_ihXmImO0ZNa68VGnJMGppwZbWZ_deP1VOZ_R9SsY_r1v-iVgoPtj29xnwiibe8GUWovQIE1J1rhfu78KcXY1R7dF_F0QOJ5qTjXmyM432tmsnV6q8HJfqBGP97NxkHmVS1hY9Mv3K5T4-73nIcU0DTaFRX-QA-BN0-m4GhBn3n3dnvH4jSsi79_o9IoO"
  },
  {
    id: 's3',
    title: 'お悔やみ',
    subtitle: 'Sympathy',
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCUEw8INSrlhRhsu3zk1zOAFzvX9LGsmPfo2nRWoN0lr7KHQWTj89wxUaOVfikJwd7n8kGi8CJib6eiu9MeOvLUS3gGkBN12kPn0wmTRhwLc1_QFr0rQAYVrz7UZWaHxbi9EUf09fFQs_MwsQkjtuh_ehAb_7CPr_n6Rkf7Ij3-DfXi19n4QQnLenmupGaY17L3YXCuG8nCOpJhV7Rtw67_jylR7ca9t4B9Fp8qvWXOABSBhvnMi-43OzO1W69JfgxJ8SmXpnGaPeZ9"
  }
];

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'ホーム', icon: 'home' },
  { id: 'shop', label: 'ショップ', icon: 'grid_view' },
  { id: 'gallery', label: '事例集', icon: 'photo_library' },
  { id: 'designer', label: 'デザイナー', icon: 'person' },
  { id: 'contact', label: '連絡先', icon: 'mail' },
];