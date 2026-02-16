// Main component
export { default as Menu } from './Menu';

// Configuration exports
export {
  categories,
  categoryIcons,
  familyImages,
  familyIcons
} from './config/MenuCategories';

export {
  boissonsData,
  petitDejeunerBrunchData,
  gouterData,
  sucresData
} from './config/MenuData';

// Styles are imported within the Menu component itself
// But you can also access the CSS path if needed
export const menuStylePath = './styles/Menu.css';
