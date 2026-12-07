// 看得见的锣鼓 · Rhythm You Can See — data for the web version.
// Same values as the TouchDesigner project (peking opera project.toe).
// Edit freely: times are in seconds of the full film file.

window.KANXI = {
  film: {
    src: '',                  // empty: each visitor chooses their own copy of the film
    start: 2780,              // 46:20
    end: 2920,                // 48:40, then loops back to start
  },
  images: 'cards',            // folder with hero.jpg and one card image per pose

  // outline appears OUTLINE_BEFORE s before the pose time and stays OUTLINE_AFTER s after it
  outlineBefore: 1.5,
  outlineAfter: 0.6,

  poses: [
    { time: 2807,    id: 'pose_01_arms_open',
      hint: { standing: '双臂展开：一手上扬，一手平伸', seated: '双臂展开：一手上扬，一手平伸' },
      hint_en: { standing: 'Arms open: one arm raised, one stretched out', seated: 'Arms open: one arm raised, one stretched out' } },
    { time: 2828.5,  id: 'pose_02_whip_out',
      hint: { standing: '执鞭手外伸，另一手护胸', seated: '执鞭手外伸，另一手护胸' },
      hint_en: { standing: 'Whip hand out, other hand guarding the chest', seated: 'Whip hand out, other hand guarding the chest' } },
    { time: 2851,    id: 'pose_03_rein_pull',
      hint: { standing: '勒马：双拳收回，身体后仰', seated: '勒马：双拳收到胸前，上身微微后仰' },
      hint_en: { standing: 'Rein pull: fists drawn in, lean back', seated: 'Rein pull: fists to the chest, lean back a little' } },
    { time: 2888.25, id: 'pose_04_high_kick',
      hint: { standing: '踢腿：侧踢，双臂展开', seated: '双臂向上向外展开（不用腿）' },
      hint_en: { standing: 'Side kick with arms spread', seated: 'Arms sweep up and out (no legs)' } },
    { time: 2906,    id: 'pose_05_liangxiang',
      hint: { standing: '亮相：弓步，一手高举，一手平伸，看镜头', seated: '亮相：一手高举，一手平伸，转头看镜头' },
      hint_en: { standing: 'Liangxiang: lunge, one hand high, one out, look at the camera', seated: 'Liangxiang: one hand high, one out, snap your head to the camera' } },
  ],

  // Sung lines, timed from the film's subtitle changes. Paste the words into zh / en.
  // A line with no words shows "♪ n" so the timing still reads.
  lyrics: [
    { start: 2781.0,  end: 2791.5,  zh: '', en: '' },
    { start: 2794.75, end: 2803.75, zh: '', en: '' },
    { start: 2827.5,  end: 2829.5,  zh: '', en: '' },
    { start: 2829.5,  end: 2831.0,  zh: '', en: '' },
    { start: 2831.0,  end: 2832.75, zh: '', en: '' },
    { start: 2832.75, end: 2836.75, zh: '', en: '' },
    { start: 2836.75, end: 2839.75, zh: '', en: '' },
    { start: 2839.75, end: 2842.75, zh: '', en: '' },
    { start: 2842.75, end: 2845.5,  zh: '', en: '' },
    { start: 2845.5,  end: 2848.0,  zh: '', en: '' },
    { start: 2849.25, end: 2855.5,  zh: '', en: '' },
  ],

  // Target body measurements per pose and mode (drafts from the stick figures).
  // l / r = the side on the LEFT / RIGHT of the (mirrored) camera image.
  // wrist_*_y: wrist height above the shoulder line, in shoulder widths (up = +)
  // elbow_*_angle: shoulder-elbow-wrist angle (180 = straight arm)
  // arm_*_raise: angle at the shoulder between the other shoulder and the elbow
  // head_turn: -30 looks image-left, +30 image-right
  // lean: shoulders' sideways offset from hips, in shoulder widths
  // knee/ankle values: full body only
  targets: {
    pose_01_arms_open: {
      standing: { wrist_l_y: -0.45, wrist_r_y: 1.11, elbow_l_angle: 175, elbow_r_angle: 167, arm_l_raise: 158, arm_r_raise: 139, head_turn: 30, lean: 0, knee_l_angle: 180, knee_r_angle: 180, ankle_spread: 0.67, ankle_lift: 0 },
      seated:   { wrist_l_y: -0.45, wrist_r_y: 1.11, elbow_l_angle: 175, elbow_r_angle: 167, arm_l_raise: 158, arm_r_raise: 139, head_turn: 30 } },
    pose_02_whip_out: {
      standing: { wrist_l_y: -1.44, wrist_r_y: -0.58, elbow_l_angle: 162, elbow_r_angle: 48, arm_l_raise: 117, arm_r_raise: 104, head_turn: 0, lean: 0, knee_l_angle: 180, knee_r_angle: 180, ankle_spread: 0.67, ankle_lift: 0 },
      seated:   { wrist_l_y: -1.44, wrist_r_y: -0.58, elbow_l_angle: 162, elbow_r_angle: 48, arm_l_raise: 117, arm_r_raise: 104, head_turn: 0 } },
    pose_03_rein_pull: {
      standing: { wrist_l_y: -1.42, wrist_r_y: -1.42, elbow_l_angle: 117, elbow_r_angle: 124, arm_l_raise: 111, arm_r_raise: 114, head_turn: -30, lean: -0.19, knee_l_angle: 176, knee_r_angle: 173, ankle_spread: 1.2, ankle_lift: 0 },
      seated:   { wrist_l_y: -1.42, wrist_r_y: -1.42, elbow_l_angle: 117, elbow_r_angle: 124, arm_l_raise: 111, arm_r_raise: 114, head_turn: -30 } },
    pose_04_high_kick: {
      standing: { wrist_l_y: 0.91, wrist_r_y: 0.44, elbow_l_angle: 167, elbow_r_angle: 174, arm_l_raise: 153, arm_r_raise: 165, head_turn: -30, lean: 0, knee_l_angle: 180, knee_r_angle: 175, ankle_spread: 2.57, ankle_lift: 3.33 },
      seated:   { wrist_l_y: 1.17, wrist_r_y: 1.17, elbow_l_angle: 165, elbow_r_angle: 165, arm_l_raise: 146, arm_r_raise: 146, head_turn: -30 } },
    pose_05_liangxiang: {
      standing: { wrist_l_y: 1.4, wrist_r_y: -0.06, elbow_l_angle: 162, elbow_r_angle: 152, arm_l_raise: 117, arm_r_raise: 162, head_turn: 0, lean: 0, knee_l_angle: 176, knee_r_angle: 148, ankle_spread: 2.97, ankle_lift: 0 },
      seated:   { wrist_l_y: 1.4, wrist_r_y: -0.06, elbow_l_angle: 162, elbow_r_angle: 152, arm_l_raise: 117, arm_r_raise: 162, head_turn: 0 } },
  },
};

// Original movement prompts timed within the excerpt.
window.KANXI.extraPoses = [
  {
    "id": "open_guard",
    "time": 2790,
    "mode": "seated",
    "name": {
      "en": "Open guard",
      "zh": "护胸开掌"
    },
    "hint_en": {
      "seated": "Hold one forearm across your chest and extend the other low."
    },
    "hint": {
      "seated": "一臂护胸，另一臂斜向下伸。"
    },
    "figure": "figures/open_guard_seated.svg",
    "target": {
      "wrist_l_y": -0.17,
      "wrist_r_y": -0.69,
      "arm_l_raise": 115.6,
      "arm_r_raise": 145.3,
      "elbow_l_angle": 31.2,
      "elbow_r_angle": 176.3,
      "head_turn": 0
    }
  },
  {
    "id": "lift_palms",
    "time": 2799,
    "mode": "seated",
    "name": {
      "en": "Raised guard",
      "zh": "双臂上举"
    },
    "hint_en": {
      "seated": "Lift both elbows to shoulder height and bend your forearms upward."
    },
    "hint": {
      "seated": "双肘抬到肩高，小臂向上。"
    },
    "figure": "figures/lift_palms_seated.svg",
    "target": {
      "wrist_l_y": 0.54,
      "wrist_r_y": 0.54,
      "arm_l_raise": 178.0,
      "arm_r_raise": 178.0,
      "elbow_l_angle": 88.0,
      "elbow_r_angle": 88.0,
      "head_turn": 0
    }
  },
  {
    "id": "side_reach",
    "time": 2817,
    "mode": "seated",
    "name": {
      "en": "Side reach",
      "zh": "平伸双臂"
    },
    "hint_en": {
      "seated": "Open both arms straight out to the sides."
    },
    "hint": {
      "seated": "双臂向两侧平伸。"
    },
    "figure": "figures/side_reach_seated.svg",
    "target": {
      "wrist_l_y": 0.0,
      "wrist_r_y": 0.0,
      "arm_l_raise": 180.0,
      "arm_r_raise": 180.0,
      "elbow_l_angle": 180.0,
      "elbow_r_angle": 180.0,
      "head_turn": 0
    }
  },
  {
    "id": "brow",
    "time": 2838,
    "mode": "seated",
    "name": {
      "en": "Lookout",
      "zh": "搭手远望"
    },
    "hint_en": {
      "seated": "Bring one hand above your brow and extend the other arm sideways."
    },
    "hint": {
      "seated": "一手抬到眉上，另一臂向侧面平伸。"
    },
    "figure": "figures/brow_seated.svg",
    "target": {
      "wrist_l_y": 0.0,
      "wrist_r_y": 0.56,
      "arm_l_raise": 180.0,
      "arm_r_raise": 135.0,
      "elbow_l_angle": 180.0,
      "elbow_r_angle": 91.5,
      "head_turn": 0
    }
  },
  {
    "id": "diagonal",
    "time": 2861,
    "mode": "seated",
    "name": {
      "en": "Diagonal reach",
      "zh": "斜展双臂"
    },
    "hint_en": {
      "seated": "Reach one hand diagonally up and the other diagonally down."
    },
    "hint": {
      "seated": "一手斜向上伸，另一手斜向下伸。"
    },
    "figure": "figures/diagonal_seated.svg",
    "target": {
      "wrist_l_y": 0.73,
      "wrist_r_y": -0.69,
      "arm_l_raise": 144.2,
      "arm_r_raise": 145.3,
      "elbow_l_angle": 178.1,
      "elbow_r_angle": 176.3,
      "head_turn": 0
    }
  },
  {
    "id": "gather",
    "time": 2873,
    "mode": "seated",
    "name": {
      "en": "Gather the reins",
      "zh": "双手收缰"
    },
    "hint_en": {
      "seated": "Bend both elbows and draw your hands toward your chest."
    },
    "hint": {
      "seated": "双肘弯曲，将双手收至胸前。"
    },
    "figure": "figures/gather_seated.svg",
    "target": {
      "wrist_l_y": -0.17,
      "wrist_r_y": -0.17,
      "arm_l_raise": 115.6,
      "arm_r_raise": 115.6,
      "elbow_l_angle": 31.2,
      "elbow_r_angle": 31.2,
      "head_turn": 0
    }
  },
  {
    "id": "sky",
    "time": 2897,
    "mode": "seated",
    "name": {
      "en": "Overhead reach",
      "zh": "双手托举"
    },
    "hint_en": {
      "seated": "Reach both arms upward, keeping your shoulders relaxed."
    },
    "hint": {
      "seated": "双臂向上伸展，双肩放松。"
    },
    "figure": "figures/sky_seated.svg",
    "target": {
      "wrist_l_y": 1.15,
      "wrist_r_y": 1.15,
      "arm_l_raise": 111.0,
      "arm_r_raise": 111.0,
      "elbow_l_angle": 168.7,
      "elbow_r_angle": 168.7,
      "head_turn": 0
    }
  },
  {
    "id": "closing",
    "time": 2914,
    "mode": "seated",
    "name": {
      "en": "Closing salute",
      "zh": "收势礼"
    },
    "hint_en": {
      "seated": "Bring one hand to your chest and extend the other arm sideways."
    },
    "hint": {
      "seated": "一手收至胸前，另一臂向侧面平伸。"
    },
    "figure": "figures/closing_seated.svg",
    "target": {
      "wrist_l_y": -0.17,
      "wrist_r_y": 0.0,
      "arm_l_raise": 115.6,
      "arm_r_raise": 180.0,
      "elbow_l_angle": 31.2,
      "elbow_r_angle": 180.0,
      "head_turn": 0
    }
  },
  {
    "id": "wide_guard",
    "time": 2817,
    "mode": "standing",
    "name": {
      "en": "Wide stance guard",
      "zh": "开步护胸"
    },
    "hint_en": {
      "standing": "Step wide, soften both knees and hold one hand at your chest."
    },
    "hint": {
      "standing": "双脚分开，双膝微屈，一手护胸。"
    },
    "figure": "figures/wide_guard_standing.svg",
    "target": {
      "wrist_l_y": -0.17,
      "wrist_r_y": 0.0,
      "arm_l_raise": 115.6,
      "arm_r_raise": 180.0,
      "elbow_l_angle": 31.2,
      "elbow_r_angle": 180.0,
      "head_turn": 0,
      "lean": 0,
      "knee_l_angle": 150.4,
      "knee_r_angle": 150.4,
      "ankle_spread": 2.58,
      "ankle_lift": 0.0
    }
  },
  {
    "id": "side_lunge",
    "time": 2873,
    "mode": "standing",
    "name": {
      "en": "Side lunge",
      "zh": "侧弓步"
    },
    "hint_en": {
      "standing": "Shift into a side lunge with one knee bent and reach diagonally."
    },
    "hint": {
      "standing": "向一侧移重心屈膝，手臂斜向上伸。"
    },
    "figure": "figures/side_lunge_standing.svg",
    "target": {
      "wrist_l_y": 0.73,
      "wrist_r_y": -0.69,
      "arm_l_raise": 144.2,
      "arm_r_raise": 145.3,
      "elbow_l_angle": 178.1,
      "elbow_r_angle": 176.3,
      "head_turn": 0,
      "lean": 0,
      "knee_l_angle": 112.7,
      "knee_r_angle": 177.2,
      "ankle_spread": 2.75,
      "ankle_lift": 0.04
    }
  },
  {
    "id": "knee_drive",
    "time": 2897,
    "mode": "standing",
    "name": {
      "en": "Knee lift",
      "zh": "提膝亮掌"
    },
    "hint_en": {
      "standing": "Lift one knee and open both arms to balance."
    },
    "hint": {
      "standing": "抬起一膝，双臂展开保持平衡。"
    },
    "figure": "figures/knee_drive_standing.svg",
    "target": {
      "wrist_l_y": 0.0,
      "wrist_r_y": 0.0,
      "arm_l_raise": 180.0,
      "arm_r_raise": 180.0,
      "elbow_l_angle": 180.0,
      "elbow_r_angle": 180.0,
      "head_turn": 0,
      "lean": 0,
      "knee_l_angle": 75.2,
      "knee_r_angle": 178.2,
      "ankle_spread": 1.46,
      "ankle_lift": 0.83
    }
  }
];

window.KANXI.extraPoses.push(...[
  {
    "id": "split_reach",
    "time": 0,
    "mode": "standing",
    "name": {
      "en": "Split reach",
      "zh": "分臂斜展"
    },
    "hint_en": {
      "standing": "Widen your stance and reach high and low."
    },
    "hint": {
      "standing": "双脚分开，一臂斜举，一臂斜伸。"
    },
    "figure": "figures/split_reach_standing.svg",
    "target": {
      "wrist_l_y": 0.73,
      "wrist_r_y": -0.69,
      "arm_l_raise": 144.2,
      "arm_r_raise": 145.3,
      "elbow_l_angle": 178.1,
      "elbow_r_angle": 176.3,
      "head_turn": 0,
      "lean": 0,
      "knee_l_angle": 150.4,
      "knee_r_angle": 150.4,
      "ankle_spread": 2.58,
      "ankle_lift": 0.0
    }
  },
  {
    "id": "high_guard",
    "time": 0,
    "mode": "standing",
    "name": {
      "en": "High guard",
      "zh": "高架掌"
    },
    "hint_en": {
      "standing": "Bend both arms upward and sink into a wide stance."
    },
    "hint": {
      "standing": "双臂屈肘上举，屈膝开步。"
    },
    "figure": "figures/high_guard_standing.svg",
    "target": {
      "wrist_l_y": 0.54,
      "wrist_r_y": 0.54,
      "arm_l_raise": 178.0,
      "arm_r_raise": 178.0,
      "elbow_l_angle": 88.0,
      "elbow_r_angle": 88.0,
      "head_turn": 0,
      "lean": 0,
      "knee_l_angle": 150.4,
      "knee_r_angle": 150.4,
      "ankle_spread": 2.58,
      "ankle_lift": 0.0
    }
  },
  {
    "id": "knee_salute",
    "time": 0,
    "mode": "standing",
    "name": {
      "en": "Knee salute",
      "zh": "提膝行礼"
    },
    "hint_en": {
      "standing": "Lift a knee and bring your hand to your brow."
    },
    "hint": {
      "standing": "提起一膝，一手抬到眉前。"
    },
    "figure": "figures/knee_salute_standing.svg",
    "target": {
      "wrist_l_y": -0.17,
      "wrist_r_y": 0.56,
      "arm_l_raise": 115.6,
      "arm_r_raise": 135.0,
      "elbow_l_angle": 31.2,
      "elbow_r_angle": 91.5,
      "head_turn": 0,
      "lean": 0,
      "knee_l_angle": 75.2,
      "knee_r_angle": 178.2,
      "ankle_spread": 1.46,
      "ankle_lift": 0.83
    }
  },
  {
    "id": "lunge_open",
    "time": 0,
    "mode": "standing",
    "name": {
      "en": "Open lunge",
      "zh": "弓步展臂"
    },
    "hint_en": {
      "standing": "Lunge sideways and open both arms."
    },
    "hint": {
      "standing": "向侧面弓步，两臂平展。"
    },
    "figure": "figures/lunge_open_standing.svg",
    "target": {
      "wrist_l_y": 0.0,
      "wrist_r_y": 0.0,
      "arm_l_raise": 180.0,
      "arm_r_raise": 180.0,
      "elbow_l_angle": 180.0,
      "elbow_r_angle": 180.0,
      "head_turn": 0,
      "lean": 0,
      "knee_l_angle": 112.7,
      "knee_r_angle": 177.2,
      "ankle_spread": 2.75,
      "ankle_lift": 0.04
    }
  },
  {
    "id": "low_guard",
    "time": 0,
    "mode": "standing",
    "name": {
      "en": "Low guard",
      "zh": "低位护势"
    },
    "hint_en": {
      "standing": "Bend both knees, one hand low and the other at your chest."
    },
    "hint": {
      "standing": "双膝弯曲，一手下伸，一手护胸。"
    },
    "figure": "figures/low_guard_standing.svg",
    "target": {
      "wrist_l_y": -1.12,
      "wrist_r_y": -0.17,
      "arm_l_raise": 115.7,
      "arm_r_raise": 115.6,
      "elbow_l_angle": 178.3,
      "elbow_r_angle": 31.2,
      "head_turn": 0,
      "lean": 0,
      "knee_l_angle": 150.4,
      "knee_r_angle": 150.4,
      "ankle_spread": 2.58,
      "ankle_lift": 0.0
    }
  },
  {
    "id": "sky_reach",
    "time": 0,
    "mode": "standing",
    "name": {
      "en": "Sky reach",
      "zh": "托天式"
    },
    "hint_en": {
      "standing": "Stand tall and lift both hands overhead."
    },
    "hint": {
      "standing": "站直，将双手举过头顶。"
    },
    "figure": "figures/sky_reach_standing.svg",
    "target": {
      "wrist_l_y": 1.15,
      "wrist_r_y": 1.15,
      "arm_l_raise": 111.0,
      "arm_r_raise": 111.0,
      "elbow_l_angle": 168.7,
      "elbow_r_angle": 168.7,
      "head_turn": 0,
      "lean": 0,
      "knee_l_angle": 180.0,
      "knee_r_angle": 180.0,
      "ankle_spread": 0.83,
      "ankle_lift": 0.0
    }
  },
  {
    "id": "side_block",
    "time": 0,
    "mode": "standing",
    "name": {
      "en": "Side block",
      "zh": "侧身格挡"
    },
    "hint_en": {
      "standing": "Lunge, bend one elbow upward and extend the other arm."
    },
    "hint": {
      "standing": "侧弓步，一侧屈肘向上，另一臂平伸。"
    },
    "figure": "figures/side_block_standing.svg",
    "target": {
      "wrist_l_y": 0.54,
      "wrist_r_y": 0.0,
      "arm_l_raise": 178.0,
      "arm_r_raise": 180.0,
      "elbow_l_angle": 88.0,
      "elbow_r_angle": 180.0,
      "head_turn": 0,
      "lean": 0,
      "knee_l_angle": 112.7,
      "knee_r_angle": 177.2,
      "ankle_spread": 2.75,
      "ankle_lift": 0.04
    }
  },
  {
    "id": "knee_arrow",
    "time": 0,
    "mode": "standing",
    "name": {
      "en": "Knee lift and reach",
      "zh": "提膝斜指"
    },
    "hint_en": {
      "standing": "Lift your knee and reach up at an angle."
    },
    "hint": {
      "standing": "提膝，一臂斜向上伸。"
    },
    "figure": "figures/knee_arrow_standing.svg",
    "target": {
      "wrist_l_y": 0.73,
      "wrist_r_y": -0.17,
      "arm_l_raise": 144.2,
      "arm_r_raise": 115.6,
      "elbow_l_angle": 178.1,
      "elbow_r_angle": 31.2,
      "head_turn": 0,
      "lean": 0,
      "knee_l_angle": 75.2,
      "knee_r_angle": 178.2,
      "ankle_spread": 1.46,
      "ankle_lift": 0.83
    }
  },
  {
    "id": "double_low",
    "time": 0,
    "mode": "standing",
    "name": {
      "en": "Low sweep",
      "zh": "低位双展"
    },
    "hint_en": {
      "standing": "Take a wide bent-knee stance with both hands low and out."
    },
    "hint": {
      "standing": "屈膝开步，双手向两侧斜下伸展。"
    },
    "figure": "figures/double_low_standing.svg",
    "target": {
      "wrist_l_y": -0.69,
      "wrist_r_y": -0.69,
      "arm_l_raise": 145.3,
      "arm_r_raise": 145.3,
      "elbow_l_angle": 176.3,
      "elbow_r_angle": 176.3,
      "head_turn": 0,
      "lean": 0,
      "knee_l_angle": 150.4,
      "knee_r_angle": 150.4,
      "ankle_spread": 2.58,
      "ankle_lift": 0.0
    }
  },
  {
    "id": "lunge_salute",
    "time": 0,
    "mode": "standing",
    "name": {
      "en": "Lunge salute",
      "zh": "弓步望远"
    },
    "hint_en": {
      "standing": "Lunge sideways, one hand at your brow and one arm extended."
    },
    "hint": {
      "standing": "侧弓步，一手搭眉，另一臂平伸。"
    },
    "figure": "figures/lunge_salute_standing.svg",
    "target": {
      "wrist_l_y": 0.0,
      "wrist_r_y": 0.56,
      "arm_l_raise": 180.0,
      "arm_r_raise": 135.0,
      "elbow_l_angle": 180.0,
      "elbow_r_angle": 91.5,
      "head_turn": 0,
      "lean": 0,
      "knee_l_angle": 112.7,
      "knee_r_angle": 177.2,
      "ankle_spread": 2.75,
      "ankle_lift": 0.04
    }
  },
  {
    "id": "rising_guard",
    "time": 0,
    "mode": "standing",
    "name": {
      "en": "Rising guard",
      "zh": "举掌护胸"
    },
    "hint_en": {
      "standing": "Stand tall with one hand overhead and the other at your chest."
    },
    "hint": {
      "standing": "站直，一手高举，一手护胸。"
    },
    "figure": "figures/rising_guard_standing.svg",
    "target": {
      "wrist_l_y": 1.15,
      "wrist_r_y": -0.17,
      "arm_l_raise": 111.0,
      "arm_r_raise": 115.6,
      "elbow_l_angle": 168.7,
      "elbow_r_angle": 31.2,
      "head_turn": 0,
      "lean": 0,
      "knee_l_angle": 180.0,
      "knee_r_angle": 180.0,
      "ankle_spread": 0.83,
      "ankle_lift": 0.0
    }
  },
  {
    "id": "closing_guard",
    "time": 0,
    "mode": "standing",
    "name": {
      "en": "Closing guard",
      "zh": "收势护胸"
    },
    "hint_en": {
      "standing": "Finish in a wide stance with elbows bent and hands drawn in."
    },
    "hint": {
      "standing": "双脚分开，屈肘收手护胸。"
    },
    "figure": "figures/closing_guard_standing.svg",
    "target": {
      "wrist_l_y": -0.17,
      "wrist_r_y": -0.17,
      "arm_l_raise": 115.6,
      "arm_r_raise": 115.6,
      "elbow_l_angle": 31.2,
      "elbow_r_angle": 31.2,
      "head_turn": 0,
      "lean": 0,
      "knee_l_angle": 150.4,
      "knee_r_angle": 150.4,
      "ankle_spread": 2.58,
      "ankle_lift": 0.0
    }
  }
]);
window.KANXI.standingOrder = ["pose_01_arms_open", "split_reach", "wide_guard", "high_guard", "pose_02_whip_out", "knee_salute", "lunge_open", "low_guard", "sky_reach", "pose_03_rein_pull", "side_block", "knee_arrow", "double_low", "side_lunge", "lunge_salute", "rising_guard", "knee_drive", "pose_04_high_kick", "closing_guard", "pose_05_liangxiang"];
