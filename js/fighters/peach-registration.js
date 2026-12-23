// Đào Thích Khách (Mật Đào Chiến Bảo / 蜜桃战宝 / Peach Surfer) — Uchiha Shisui (Susanoo) kit
// Fighter ID: 14 (giữ nguyên thứ tự ID 0..13)
const peachBase=sources.length
sources.push(
 'assets/peach_splash.webp',
 'assets/peach_sprite.webp',
 'assets/peach_eff.webp',
 'assets/peach_icons.webp',
 'assets/peach_avt.webp'
)
const pick15=new Image();pick15.src=sources[peachBase]
const spr15=new Image();spr15.src=sources[peachBase+1]
const fx15=new Image();fx15.src=sources[peachBase+2]
const icon15=new Image();icon15.src=sources[peachBase+3]
const avt15=new Image();avt15.src=sources[peachBase+4]
atlasIds.push([peachBase,peachBase+1,peachBase+2,peachBase+3,peachBase+4])
names.push('Đào Thích Khách')
skills.push([
 'Song Đao Thuấn Ảnh',
 'Susanoo Bán Thân',
 'Thuấn Thân Trảm',
 'Liên Hoàn Biến Thân',
 'Susanoo Toàn Thân / Biệt Thiên Thần'
])
pairs.push(...[13,12,11,10,9,8,7,6,5,4,3,2,1,0].flatMap(i=>[[14,i],[i,14]]))
