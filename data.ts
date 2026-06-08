import { BangsCode } from './types';

export const BANGS_CODES: BangsCode[] = [
  {
    id: 1,
    name: "早八码",
    key: "morning_code",
    description: "你的刘海透露出一种刚起床但必须营业的悲壮气息。",
    statusText: "人到了，魂还在被窝里徘徊。",
    emoji: "🥱",
    badges: ["刚醒没洗", "狂野蓬松", "灵魂出窍"],
    gradient: "from-amber-300 via-orange-400 to-rose-400",
    textColor: "text-amber-950",
    ruleDescription: "刘海凌乱、偏厚、蓬松度较高"
  },
  {
    id: 2,
    name: "通勤码",
    key: "commute_code",
    description: "你的刘海看起来很努力，像是挤过早高峰之后还在坚持最后的体面。",
    statusText: "稳定上班，稳定想逃避世界。",
    emoji: "🏙️",
    badges: ["努力定型", "风吹不倒", "社畜之光"],
    gradient: "from-sky-400 via-blue-500 to-indigo-600",
    textColor: "text-sky-950",
    ruleDescription: "刘海整齐、长度适中、无油光"
  },
  {
    id: 3,
    name: "加班码",
    key: "overtime_code",
    description: "你的刘海已经提前下班并随风飘散，但你本人居然还没有。",
    statusText: "工位格外亮，眼神分外暗。",
    emoji: "🕯️",
    badges: ["油光可鉴", "中分警戒", "急需洗头"],
    gradient: "from-slate-700 via-indigo-900 to-slate-900",
    textColor: "text-slate-100",
    ruleDescription: "刘海稀疏（条状）、有油光、严重遮眼"
  },
  {
    id: 4,
    name: "约会码",
    key: "date_code",
    description: "你的刘海今天明显被精心编排过，连微风吹过都像跟着剧本在走。",
    statusText: "适合疯狂心动，也适合假装高冷。",
    emoji: "💖",
    badges: ["空气感MAX", "带资香气", "定型喷雾"],
    gradient: "from-pink-400 via-rose-400 to-red-450",
    textColor: "text-rose-950",
    ruleDescription: "刘海轻盈、带有微券、蓬松迷人"
  },
  {
    id: 5,
    name: "周末摆烂码",
    key: "weekend_code",
    description: "你的刘海呈现出一种无拘无束、自由落体般的究极松弛感。",
    statusText: "不想解释，不想整理，不想当个社会人。",
    emoji: "🛋️",
    badges: ["全员后背", "发箍封印", "自由放飞"],
    gradient: "from-emerald-300 via-teal-400 to-cyan-500",
    textColor: "text-emerald-950",
    ruleDescription: "刘海被发卡/发箍全部往后固定，或者彻底炸毛"
  },
  {
    id: 6,
    name: "答辩码",
    key: "defense_code",
    description: "你的刘海经历了一场来自学术、生活或老板的终极灵魂拷问。",
    statusText: "人在现场微笑，脑子正在404加载中。",
    emoji: "🎓",
    badges: ["汗流浃背", "战战兢兢", "额头冰凉"],
    gradient: "from-amber-500 via-amber-600 to-amber-800",
    textColor: "text-amber-50",
    ruleDescription: "刘海整体厚重、被冷汗打湿、凌乱而紧绷"
  }
];

export const MOCK_AVATARS = [
  {
    id: 'avatar1',
    name: '精致空气刘海',
    url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    characteristics: { neatness: 95, density: 40, grease: 10, bounce: 90 },
    matchedCode: 'date_code'
  },
  {
    id: 'avatar2',
    name: '狂野刚睡醒碎发',
    url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    characteristics: { neatness: 30, density: 75, grease: 20, bounce: 60 },
    matchedCode: 'morning_code'
  },
  {
    id: 'avatar3',
    name: '整齐商务偏分',
    url: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
    characteristics: { neatness: 90, density: 60, grease: 15, bounce: 20 },
    matchedCode: 'commute_code'
  },
  {
    id: 'avatar4',
    name: '条状加班油头',
    url: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=150&auto=format&fit=crop&q=80',
    characteristics: { neatness: 15, density: 25, grease: 90, bounce: 5 },
    matchedCode: 'overtime_code'
  },
  {
    id: 'avatar5',
    name: '超级大背头/发带',
    url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    characteristics: { neatness: 80, density: 5, grease: 50, bounce: 10 },
    matchedCode: 'weekend_code'
  },
  {
    id: 'avatar6',
    name: '汗湿学术厚刘海',
    url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    characteristics: { neatness: 45, density: 85, grease: 70, bounce: 15 },
    matchedCode: 'defense_code'
  }
];

/**
 * Maps a set of hair sliders to the closest code
 */
export function getMatchingCodeByCharacteristics(char: {
  neatness: number; // 0-100
  density: number;  // 0-100
  grease: number;   // 0-100
  bounce: number;   // 0-100
}): BangsCode {
  const { neatness, density, grease, bounce } = char;
  
  // 1. Overtime: grease is super high (70+), or neatness is low and grease is high
  if (grease >= 70) {
    return BANGS_CODES.find(c => c.key === 'overtime_code') || BANGS_CODES[2];
  }
  
  // 2. Weekend: neatness is low, density is very low (implied forehead fully shown), or bounce is very low and neatness is decent but grease is average
  // Or if neatness is high but density is extremely low, meaning hair is pulled back
  if (density <= 15) {
    return BANGS_CODES.find(c => c.key === 'weekend_code') || BANGS_CODES[4];
  }
  
  // 3. Date: neatness is high (75+), grease is low (<=25), and bounce is high (70+)
  if (neatness >= 75 && grease <= 25 && bounce >= 70) {
    return BANGS_CODES.find(c => c.key === 'date_code') || BANGS_CODES[3];
  }
  
  // 4. Commute: neatness is high (70+), bounce is low-medium, grease is low-medium
  if (neatness >= 70 && grease <= 40) {
    return BANGS_CODES.find(c => c.key === 'commute_code') || BANGS_CODES[1];
  }
  
  // 5. Defense: density is high (70+), neatness is medium-low, grease is moderate (40-70) due to sweat
  if (density >= 70 && grease >= 40) {
    return BANGS_CODES.find(c => c.key === 'defense_code') || BANGS_CODES[5];
  }
  
  // 6. Morning: neatness is low (<=45), grease is low-medium (<=50), high bounce (messy)
  return BANGS_CODES.find(c => c.key === 'morning_code') || BANGS_CODES[0];
}
