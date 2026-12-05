/* words.js - dữ liệu game "Hiệp sĩ diệt quái" – Khối A (pizza, kite, sea, rabbit...).
   words: w = từ, e = emoji, vi = nghĩa. fills: câu điền từ (chọn đáp án), pool = nhóm từ gây nhiễu.
   tfills: câu gõ từ. mist: câu có lỗi sai (i = vị trí từ sai, bắt đầu từ 0; fix = từ đúng). */
const DATA = {
  title: 'Hiệp sĩ diệt quái – Khối A',
  hint: 'Câu hỏi: pizza, kite, sea, rabbit...',
  scramble: true,
  words: [
    { w: 'pizza', e: '🍕', vi: 'bánh pizza' }, { w: 'pasta', e: '🍝', vi: 'mì Ý' }, { w: 'popcorn', e: '🍿', vi: 'bắp rang bơ' },
    { w: 'pie', e: '🥧', vi: 'bánh nướng' }, { w: 'pear', e: '🍐', vi: 'quả lê' }, { w: 'kite', e: '🪁', vi: 'con diều' },
    { w: 'bike', e: '🚲', vi: 'xe đạp' }, { w: 'kitten', e: '🐱', vi: 'mèo con' }, { w: 'key', e: '🔑', vi: 'chìa khóa' },
    { w: 'king', e: '🤴', vi: 'nhà vua' }, { w: 'sail', e: '⛵', vi: 'cánh buồm' }, { w: 'sea', e: '🌊', vi: 'biển' },
    { w: 'sand', e: '🏖️', vi: 'cát' }, { w: 'seal', e: '🦭', vi: 'hải cẩu' }, { w: 'socks', e: '🧦', vi: 'đôi tất' },
    { w: 'rainbow', e: '🌈', vi: 'cầu vồng' }, { w: 'river', e: '🏞️', vi: 'dòng sông' }, { w: 'road', e: '🛣️', vi: 'con đường' },
    { w: 'rabbit', e: '🐰', vi: 'con thỏ' }, { w: 'rose', e: '🌹', vi: 'hoa hồng' }, { w: 'robot', e: '🤖', vi: 'người máy' }, { w: 'ball', e: '⚽', vi: 'quả bóng' }
  ],
  pools: {
    food: ['pizza', 'pasta', 'popcorn', 'pie', 'pear'], nature: ['sea', 'sand', 'river', 'road', 'rainbow'],
    toys: ['kite', 'ball', 'bike', 'robot'], see: ['rainbow', 'rabbit', 'rose', 'robot', 'seal', 'kitten']
  },
  fills: [
    { s: 'The ___ is yummy.', a: 'pizza', p: 'food' }, { s: 'The ___ is yummy.', a: 'pasta', p: 'food' }, { s: 'The ___ is yummy.', a: 'popcorn', p: 'food' },
    { s: 'The ___ is yummy.', a: 'pie', p: 'food' }, { s: 'The ___ is yummy.', a: 'pear', p: 'food' },
    { s: 'Is he flying a ___?', a: 'kite', p: 'toys' }, { s: 'Is she kicking a ___?', a: 'ball', p: 'toys' }, { s: 'Is he riding a ___?', a: 'bike', p: 'toys' },
    { s: 'Let’s look at the ___!', a: 'sea', p: 'nature' }, { s: 'Let’s look at the ___!', a: 'river', p: 'nature' }, { s: 'Let’s look at the ___!', a: 'sand', p: 'nature' },
    { s: 'What can you see? – I can see a ___.', a: 'rainbow', p: 'see' }, { s: 'What can you see? – I can see a ___.', a: 'rabbit', p: 'see' },
    { s: 'What can you see? – I can see a ___.', a: 'robot', p: 'see' }
  ],
  tfills: [
    { s: 'The pizza is ___.', a: ['yummy'], h: '(ngon)' }, { s: 'Is he ___ a kite?', a: ['flying'], h: '(fly)' },
    { s: 'Is she ___ a ball?', a: ['kicking'], h: '(kick)' }, { s: 'Is he ___ a bike?', a: ['riding'], h: '(ride)' },
    { s: 'Let’s ___ at the sea!', a: ['look'], h: '(nhìn)' }, { s: 'What can you ___?', a: ['see'], h: '(nhìn thấy)' },
    { s: 'I can ___ a rainbow.', a: ['see'], h: '(nhìn thấy)' }, { s: 'Is he flying a kite? – Yes, he ___.', a: ['is'], h: '(Yes/No)' },
    { s: 'Is she riding a bike? – No, she ___.', a: ['isn\'t', 'is not'], h: '(Yes/No)' }
  ],
  mist: [
    { s: 'The popcorn are yummy.', i: 2, fix: 'is' }, { s: 'The pie are yummy.', i: 2, fix: 'is' },
    { s: 'Is he fly a kite?', i: 2, fix: 'flying' }, { s: 'Is she kick a ball?', i: 2, fix: 'kicking' }, { s: 'Is he ride a bike?', i: 2, fix: 'riding' },
    { s: 'Let’s looks at the sea!', i: 1, fix: 'look' }, { s: 'What can you sees?', i: 3, fix: 'see' },
    { s: 'I can sees a rainbow.', i: 2, fix: 'see' }, { s: 'I can see an rainbow.', i: 3, fix: 'a' }, { s: 'Is he flying an kite?', i: 3, fix: 'a' }
  ]
};
