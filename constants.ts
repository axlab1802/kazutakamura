import { Product, Service, NavItem } from './types';

export const HERO_IMAGE = "https://lh3.googleusercontent.com/aida-public/AB6AXuArkNXJwUneTBF2fXgawyk1ApTGnaUeNCATLzOuiOv8jbEo0I3vv_W7kirSW7r16R2Ljz2gakb0GqrPbPWmzfa_8HjNX1t1y-idjg_KXs1sw0ehqnNGNorbEpsTR6XvoUxFLJE6JDavABYzyKRiVZMtaSE8IoFvvhWk5LsMeKQ7WnqMGmTqxJVZJjzShU5Ug0ikOZR_m98oOihuoMRZhQnP2dERbCk3kibXodFicxYZU6DW2bLcxUXVCaXkJ5Ss-fjFS9CiptuBW5aH";

export const DESIGNER_INFO = {
  name: "KAZUHIRO TAKAMURA",
  role: "高村 和広",
  qualification: "フラワーデザイナー１級",
  hobbies: ["カートレース", "天体観測", "ドラム"],
  description: "千葉県海上郡飯岡町飯岡中学卒業後は進学せずに自動車整備工場で働く。バンド活動で知り合った方と結婚し、女の子２人を育て上げる。嫁さんの勧めで高卒認定の資格を取り、現在はフラワーデザイナーの資格をとって奥様と花屋を営んでいます。ガソリンスタンドのバイト、大型トラックのドライバー、牛丼屋の深夜アルバイト、など、いろいろな仕事をしながら、立派に生きています。",
  image: "/assets/kazutakamura.png"
};

export const WORKS: Product[] = [
  { id: 'w1', name: '始まりの朝', price: 0, image: "/assets/1.JPG", comment: "夜明け前の静けさから、太陽が昇る瞬間の力強さを表現しました。" },
  { id: 'w2', name: '陽だまりの旋律', price: 0, image: "/assets/2.JPG", comment: "柔らかな光の中で、花たちが楽しげに歌っているようなリズムを感じてください。" },
  { id: 'w3', name: '風のささやき', price: 0, image: "/assets/3.JPG", comment: "草原を吹き抜ける風のように、爽やかで優しい気持ちになれるアレンジです。" },
  { id: 'w4', name: '静寂の森', price: 0, image: "/assets/4.JPG", comment: "深い森の奥で、ひっそりと息づく生命の神秘をイメージしました。" },
  { id: 'w5', name: '情熱の鼓動', price: 0, image: "/assets/5.JPG", comment: "内側から湧き上がる熱い想いを、鮮やかな赤で表現した自信作です。" },
  { id: 'w6', name: '純白の誓い', price: 0, image: "/assets/6.JPG", comment: "汚れのない純粋な心。大切な人への変わらぬ愛を込めて。" },
  { id: 'w7', name: '夕暮れの詩', price: 0, image: "/assets/7.JPG", comment: "一日の終わりに訪れる、切なくも美しい黄昏時を花に託して。" },
  { id: 'w8', name: '春の足音', price: 0, image: "/assets/8.JPG", comment: "厳しい冬を越えて、新しい命が芽吹く喜びを感じてほしい。" },
  { id: 'w9', name: '秋の彩り', price: 0, image: "/assets/9.JPG", comment: "深まる秋の豊かさと、落ち着いた大人の時間を演出します。" },
  { id: 'w10', name: '冬の夜想曲', price: 0, image: "/assets/10.JPG", comment: "澄み渡る冬の夜空の下、静かに想いを馳せる時間のために。" },
  { id: 'w11', name: '星空の記憶', price: 0, image: "/assets/11.JPG", comment: "趣味の天体観測で見た、あの美しい星々の煌めきを花束に。" },
  { id: 'w12', name: '光の舞踏', price: 0, image: "/assets/12.JPG", comment: "スポットライトを浴びて踊るように、華やかでドラマチックな空間を。" },
  { id: 'w13', name: '大地の恵み', price: 0, image: "/assets/13.JPG", comment: "土の匂い、自然の温もり。野にある花のような素朴な美しさを。" },
  { id: 'w14', name: '永遠の絆', price: 0, image: "/assets/14.JPG", comment: "固く結ばれた絆は、どんな時も解けることはありません。" },
  { id: 'w15', name: '未来への希望', price: 0, image: "/assets/15.JPG", comment: "前を向いて歩き出すあなたへ。明るい未来を照らす光となりますように。" }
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