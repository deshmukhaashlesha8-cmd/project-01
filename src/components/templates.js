// price 0 = free. Prices are placeholders: change them any time.
const st = (content, x, y, rotation = 0, scale = 1) => ({ kind: 'sticker', content, x, y, rotation, scale })
const tx = (t, x, y, r = 0, s = 1) => st('txt:' + t, x, y, r, s)
const dd = (k, x, y, r = 0, s = 1) => st('doodle:' + k, x, y, r, s)
const nt = (content, color, x, y, rotation = 0, scale = 1) => ({ kind: 'note', content, color, x, y, rotation, scale })

export const TEMPLATES = [
  {
    id: 'birthday', name: 'Birthday wish', occasion: 'birthday', price: 0, theme: 'lavender',
    blurb: 'A bright little page to wish someone a happy birthday.',
    tagline: "it's your birthday ✦",
    about: 'Today is all about you. Here are a few of my favorite memories and a note from me, because you deserve the whole sky.',
    items: [tx('happy birthday', 24, 16, -5, 1.2), st('🎀', 58, 14, 8, 1.1), st('🕯️', 80, 26, -6), nt('you make everything better just by being there ♡', '#F2D5CE', 50, 52, -3), st('🍒', 18, 58, -10, 1.2), dd('arrow-curve', 31, 40, -20, 0.9), st('🪩', 82, 72, 10, 1.1), st('⭐', 62, 84, 0, 0.9), tx('main character', 26, 82, 4)],
  },
  {
    id: 'bestfriend', name: 'Best friend', occasion: 'friendship', price: 0, theme: 'cherry',
    blurb: 'Inside jokes, late nights and a thank you note.',
    tagline: 'my person ✦',
    about: 'Every good story has a best friend in it. This one is ours: the inside jokes, the late nights, and everything in between.',
    items: [tx('best friends', 25, 15, -4, 1.2), st('🧸', 60, 18, 6, 1.1), nt('thank you for always being on my side ♡', '#E8DCC6', 52, 50, 3), st('💌', 17, 56, -8), dd('squiggle', 48, 80), st('🦋', 82, 30, 10, 1.1), st('🎧', 80, 74, -6), tx('ride or die', 22, 80, -3)],
  },
  {
    id: 'anniversary', name: 'Anniversary', occasion: 'anniversary', price: 49, theme: 'cherry',
    blurb: 'Your story so far, with room for every memory.',
    tagline: 'us, so far ✦',
    about: 'A little corner for everything we have been through and everything still to come.',
    items: [tx('since day one', 24, 15, -4, 1.15), st('💌', 60, 16, 6, 1.2), st('🕯️', 84, 30, -6), nt('i would choose you again, every time ♡', '#EBC1B8', 50, 50, -3), dd('arrow-loop', 22, 40, 10, 0.9), st('🌙', 16, 68, -8, 1.2), st('🖤', 82, 70, 8, 1.1), tx('our story', 60, 84, 3), st('⭐', 36, 82, 0, 0.8)],
  },
  {
    id: 'partner', name: 'Love letter', occasion: 'boyfriend / girlfriend', price: 49, theme: 'lavender',
    blurb: 'Things you never say out loud, kept in one place.',
    tagline: 'for you, always ♡',
    about: 'Things I never say out loud, collected in one place for you.',
    items: [tx('my favorite person', 30, 14, -4, 1.1), st('💋', 62, 18, 8, 1.1), nt('your laugh, your hands, the way you notice small things', '#F2D5CE', 50, 50, -3), st('🖤', 16, 52, -8, 1.2), dd('arrow-down', 82, 50, 6), st('🪩', 82, 76, 8), tx('soft launch', 24, 84, -3), st('🧿', 60, 84, 0, 0.9)],
  },
  {
    id: 'wishes', name: 'Surprise wishes', occasion: 'birthday, friends & family', price: 79, theme: 'sage',
    blurb: 'A wall of notes: each friend writes a wish, you collect them.',
    tagline: 'a day full of wishes ✦',
    about: 'Friends and family wrote little wishes for you. Read them one by one.',
    items: [nt('write a wish here ✦', '#F2D5CE', 22, 26, -4), nt('write a wish here ✦', '#E8DCC6', 52, 20, 3), nt('write a wish here ✦', '#D9E4D0', 80, 30, -2), nt('write a wish here ✦', '#EBC1B8', 30, 64, 4), nt('write a wish here ✦', '#F2D5CE', 66, 66, -3), st('🌸', 12, 84, -6), st('⭐', 88, 84, 8), tx('make a wish', 50, 88, -2, 1.1)],
  },
]
