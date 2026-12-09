const base = import.meta.env.BASE_URL

export const image = name => base + 'images/nudake/' + name
export const video = name => base + 'video/' + name

export const ids = [
  'home',
  'about',
  'dessert',
  'teahouse',
  'space',
  'projects'
]

// Hero 영상
export const films = [
  'store-th-ds-8-peak-05',
  'store-hnds-ds-10-sainthonorenoir-02',
  'store-hnds-ds-8-nubulee-02'
]

// 디저트 이미지
export const desserts = [
  'dessert-01-peak',
  'dessert-02-pastry-object',
  'dessert-03-tomato',
  'dessert-04-playful-bite'
]

// 티하우스 이미지
export const teas = [
  'teahouse-01-scent',
  'teahouse-02-collection',
  'teahouse-03-lounge'
]

// 프로젝트 이미지
export const projects = [
  'project-01-hat-shop',
  'project-02-birth-cake',
  'project-03-newjeans',
  'project-04-jennie'
]

export const number = index =>
  String(index + 1).padStart(2, '0')