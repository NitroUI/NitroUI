export interface SegmentedItem {
  id: string;
  label: string;
}

export interface SegmentedControlProps {
  items: SegmentedItem[];
  value: string;
  onChange: (id: string) => void;
  label?: string;
  className?: string;
}
