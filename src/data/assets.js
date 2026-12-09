// Figma export filenames
const base = import.meta.env.BASE_URL
export const image = name => base + 'images/nudake/' + name
export const video = name => base + 'videos/' + name
export const ids = ['home', 'about', 'dessert', 'teahouse', 'space', 'projects']
export const films = ['01-peak', '02-saint-honore-noir', '03-nu-brulee']
export const desserts = ['dessert-01-peak', 'dessert-02-pastry-object', 'dessert-03-tomato', 'dessert-04-playful-bite']
export const teas = ['teahouse-01-scent', 'teahouse-02-collection', 'teahouse-03-lounge']
export const projects = ['project-01-hat-shop', 'project-02-birth-cake', 'project-03-newjeans', 'project-04-jennie']
export const number = index => String(index + 1).padStart(2, '0')
