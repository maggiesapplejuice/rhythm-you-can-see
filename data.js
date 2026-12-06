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
