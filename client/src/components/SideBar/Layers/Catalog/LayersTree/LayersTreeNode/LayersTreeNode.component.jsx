import {
  LayersTreeNodeContainer,
  UpArrowIcon,
  DownArrowIcon,
  PlusIcon,
  MinusIcon,
} from "./LayersTreeNode.styles";

const LayersTreeNode = ({ item, level, toggleSubtheme, isOpen }) => {
  return (
    <LayersTreeNodeContainer
      $nodeLevel={level}
      onClick={toggleSubtheme}
      $isOpen={isOpen}
    >
      <span>{item.label}</span>
      {level === 0 && isOpen ? (
        <UpArrowIcon />
      ) : level === 0 && !isOpen ? (
        <DownArrowIcon />
      ) : level > 0 && isOpen ? (
        <MinusIcon />
      ) : (
        <PlusIcon />
      )}
    </LayersTreeNodeContainer>
  );
};

export default LayersTreeNode;
