export interface ListGroupItem {
  id: string;
  label: string;
  description?: string;
}

export interface ListGroupProps {
  items: ListGroupItem[];
  activeId?: string;
  onSelect?: (id: string) => void;
  className?: string;
}
